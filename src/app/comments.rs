use anyhow::Result;
use crossterm::event;
use ratatui::{backend::CrosstermBackend, Terminal};
use std::collections::{HashMap, HashSet};
use std::io::Stdout;
use std::time::Duration;
use tokio::sync::mpsc;

use crate::cache::{load_local_review_comments, LocalCommentMeta, LocalReviewComment, PrCacheKey};
use crate::diff::{
    find_diff_line_index, linear_marker_rows, parse_diff_side, position_to_side_line,
    CommentAnchor, DiffSide, PatchLookup, SideLine,
};
use crate::github::comment::{CommentPublication, Review, ReviewComment};
use crate::github::{self, ChangedFile};
use crate::keybinding::{event_to_keybinding, SequenceMatch};
use crate::loader::{CommentSubmitResult, ReviewSubmitResult};
use crate::ui;

use super::types::*;
use super::{App, AppState, CommentTab, REVIEW_SUBMIT_TIMEOUT};

pub(crate) fn split_local_comments(
    entries: Vec<LocalReviewComment>,
) -> (Vec<ReviewComment>, HashMap<u64, LocalCommentMeta>) {
    let mut comments = Vec::with_capacity(entries.len());
    let mut meta = HashMap::with_capacity(entries.len());
    for entry in entries {
        let id = entry.comment.id;
        comments.push(entry.comment);
        if entry.meta.is_resolved || entry.meta.resolved_at.is_some() {
            meta.insert(id, entry.meta);
        }
    }
    (comments, meta)
}

/// Merges the three reads behind the diff's comments. The published comments
/// and the drafts are one list, so the diff marks both. A failed draft read is
/// reported as `Unknown` and does not fail the rest.
pub(crate) fn combine_review_fetch_results<EComments, EReviews, EDrafts>(
    review_comments_result: Result<Vec<ReviewComment>, EComments>,
    reviews_result: Result<Vec<Review>, EReviews>,
    drafts_result: Result<Vec<ReviewComment>, EDrafts>,
) -> Result<ReviewCommentsFetch, String>
where
    EComments: std::fmt::Display,
    EReviews: std::fmt::Display,
    EDrafts: std::fmt::Display,
{
    let mut all_comments = Vec::new();
    let comments_error = match review_comments_result {
        Ok(comments) => {
            all_comments.extend(comments);
            None
        }
        Err(error) => Some(error.to_string()),
    };
    let pending_drafts = match drafts_result {
        Ok(drafts) => {
            let count = drafts.len();
            merge_drafts(&mut all_comments, drafts);
            PendingDrafts::Known(count)
        }
        Err(error) => {
            tracing::warn!(error = %error, "Failed to read the pending review; drafts are not shown");
            PendingDrafts::Unknown
        }
    };
    let reviews_error = match reviews_result {
        Ok(reviews) => {
            for review in reviews {
                if let Some(body) = review.body {
                    if !body.trim().is_empty() {
                        all_comments.push(ReviewComment {
                            id: review.id,
                            path: "[PR Review]".to_string(),
                            line: None,
                            start_line: None,
                            body,
                            user: review.user,
                            created_at: review.submitted_at.unwrap_or_default(),
                            in_reply_to_id: None,
                            location: Default::default(),
                        });
                    }
                }
            }
            None
        }
        Err(error) => Some(error.to_string()),
    };

    all_comments.sort_by(|a, b| a.created_at.cmp(&b.created_at));

    let fetch = ReviewCommentsFetch {
        comments: all_comments,
        pending_drafts,
    };
    match (comments_error, reviews_error) {
        (Some(message), Some(_)) => Err(message),
        (Some(message), None) | (None, Some(message)) => {
            tracing::warn!(error = %message, "Failed to fetch part of the review comments");
            Ok(fetch)
        }
        (None, None) => Ok(fetch),
    }
}

/// Adds the drafts to the published comments. GitHub may list a draft in both
/// places, so a draft already present is flagged, not repeated.
fn merge_drafts(comments: &mut Vec<ReviewComment>, drafts: Vec<ReviewComment>) {
    for draft in drafts {
        match comments.iter_mut().find(|comment| comment.id == draft.id) {
            Some(existing) => existing.location.publication = CommentPublication::PendingDraft,
            None => comments.push(draft),
        }
    }
}

/// How many comments in the list are drafts in the viewer's pending review.
pub(crate) fn count_pending_drafts(comments: &[ReviewComment]) -> usize {
    comments.iter().filter(|c| c.is_pending_draft()).count()
}

/// Reads what the diff shows for a PR: published comments, review summary
/// bodies, and the viewer's pending drafts (issue #169). The drafts come from
/// the review list, so they are read after it. Immediate mode reads them too:
/// a pending review that already exists stays visible, because submitting the
/// review still publishes it.
async fn fetch_review_comments_for_view(
    repo: &str,
    pr_number: u32,
) -> Result<ReviewCommentsFetch, String> {
    let (review_comments_result, reviews_result) = tokio::join!(
        github::comment::fetch_review_comments(repo, pr_number),
        github::comment::fetch_reviews(repo, pr_number),
    );
    let drafts_result = match &reviews_result {
        Ok(reviews) => match github::pending_review_id(reviews) {
            Some(review_id) => github::fetch_draft_comments(repo, pr_number, review_id)
                .await
                .map_err(|e| e.to_string()),
            None => Ok(Vec::new()),
        },
        Err(error) => Err(error.to_string()),
    };
    combine_review_fetch_results(review_comments_result, reviews_result, drafts_result)
}

/// Maps a failed inline add to the result the user sees. A refusal wrote nothing,
/// so it can be retried as is. An unconfirmed add may already be on GitHub, so it
/// is unknown rather than failed. Anything else is a failure.
fn classify_add_error(error: anyhow::Error) -> CommentSubmitResult {
    if error.is::<github::DraftUnconfirmed>() {
        tracing::warn!(error = %error, "inline comment: not confirmed, outcome unknown");
        return CommentSubmitResult::Unknown;
    }
    match error.downcast::<github::DraftRefused>() {
        Ok(refused) => CommentSubmitResult::Refused(refused.to_string()),
        Err(error) => CommentSubmitResult::Error(error.to_string()),
    }
}

/// GitHub returns a pending draft with `line` null and only `position` set (issue
/// #169). The position names a row of the file's patch, so the line and side come
/// from that row. They are written back to the draft, so the thread list, the
/// detail panel, and the anchor all read the same line. A draft whose position is
/// not in the patch is left as it is.
///
/// A multi-line draft also comes back with `start_line` null. The start survives
/// as `original_start_line` (issue #264). When that line is above the end and is
/// still a row of this patch on the draft's side, it is written back too. A start
/// that has left the patch is not copied: copying it would make a left-hand draft
/// look outdated and drop the end row that can still be placed.
fn resolve_draft_position(draft: &mut ReviewComment, patch: &str, lookup: Option<&PatchLookup>) {
    if draft.line.is_none() {
        let Some(position) = draft.location.position else {
            return;
        };
        let Some(target) = position_line(patch, lookup, position) else {
            return;
        };
        draft.line = Some(target.line);
        draft.location.side = Some(target.side.as_github_side().to_string());
    }
    recover_draft_start_line(draft, patch, lookup);
}

fn recover_draft_start_line(draft: &mut ReviewComment, patch: &str, lookup: Option<&PatchLookup>) {
    if draft.start_line.is_some() {
        return;
    }
    let (Some(start), Some(end)) = (draft.location.original_start_line, draft.line) else {
        return;
    };
    if start >= end {
        return;
    }
    let side = parse_diff_side(draft.location.side.as_deref());
    if locate_line(patch, lookup, SideLine { side, line: start }).is_none() {
        return;
    }
    draft.start_line = Some(start);
    if draft.location.start_side.is_none() {
        draft.location.start_side = draft.location.side.clone();
    }
}

fn position_line(patch: &str, lookup: Option<&PatchLookup>, position: u32) -> Option<SideLine> {
    match lookup {
        Some(lookup) if !lookup.is_fallback() => lookup.side_line_at_position(position),
        _ => position_to_side_line(patch, position),
    }
}

fn locate_line(patch: &str, lookup: Option<&PatchLookup>, target: SideLine) -> Option<usize> {
    match lookup {
        Some(lookup) if !lookup.is_fallback() => lookup.find_line(target),
        _ => find_diff_line_index(patch, target),
    }
}

fn comment_anchor_span(comment: &ReviewComment) -> Option<CommentAnchor> {
    Some(CommentAnchor {
        side: parse_diff_side(comment.location.side.as_deref()),
        line: comment.line?,
        start_line: comment.start_line,
        start_side: parse_diff_side(
            comment
                .location
                .start_side
                .as_deref()
                .or(comment.location.side.as_deref()),
        ),
    })
}

/// Diff rows that should carry this comment's `●`.
///
/// A single-line comment marks its one row. A range whose start and end are both
/// in the patch, and on the same side, marks every row of that side from the
/// start line through the end line (issue #264). A removed row inside a
/// right-hand range is not marked, and an added row inside a left-hand range is
/// not marked. A start that is not in the patch does not stretch the mark: the
/// right-hand comment stays on its end row, and a left-hand comment whose start
/// has left the patch is not placed. A range whose ends sit on different sides
/// marks those two rows only. The rules live in [`crate::diff::marker_rows`].
fn comment_marker_rows(comment: &ReviewComment, patch: &str) -> Vec<usize> {
    comment_marker_rows_with(comment, patch, None)
}

fn comment_marker_rows_with(
    comment: &ReviewComment,
    patch: &str,
    lookup: Option<&PatchLookup>,
) -> Vec<usize> {
    let Some(anchor) = comment_anchor_span(comment) else {
        return Vec::new();
    };
    match lookup {
        Some(lookup) if !lookup.is_fallback() => lookup.marker_rows(anchor),
        _ => linear_marker_rows(patch, anchor),
    }
}

/// Footer text when opening a review comment lands on row 0 because its line
/// is not in the diff.
pub(crate) const LINE_NO_LONGER_IN_DIFF: &str = "Line no longer in diff";

/// `path:L10-12` or `path:R11`. GitHub omits `side` on a new-file comment, so
/// only `LEFT` takes `L`. The number is left off when `show_line` is false:
/// the comment has no line, or the file's patch stayed missing after the load
/// settled.
pub(crate) fn format_review_location(comment: &ReviewComment, show_line: bool) -> String {
    if show_line {
        if let Some(span) = comment.line_span() {
            let mark = match parse_diff_side(comment.location.side.as_deref()) {
                DiffSide::Left => "L",
                DiffSide::Right => "R",
            };
            return format!("{}:{mark}{span}", comment.path);
        }
    }
    comment.path.clone()
}

/// A review summary (`[PR Review]`) is not a line comment. A null `line` is
/// outdated. A numbered comment is not outdated while the file list, or that
/// file's patch, is still loading. A missing file, a patch that stayed empty,
/// or a line the loaded patch does not contain is outdated.
pub(crate) fn review_comment_outdated(
    comment: &ReviewComment,
    files: &[ChangedFile],
    files_loaded: bool,
    patches_pending: bool,
) -> bool {
    if comment.path == "[PR Review]" {
        return false;
    }
    if comment.line.is_none() {
        return true;
    }
    if !files_loaded {
        return false;
    }
    let Some(file) = files.iter().find(|file| file.filename == comment.path) else {
        return true;
    };
    let Some(patch) = file.patch.as_deref() else {
        return !patches_pending;
    };
    comment_marker_rows(comment, patch).is_empty()
}

/// Whether the list should print the line number. A null line has nothing to
/// print. A file whose patch is still arriving keeps the number. A patch that
/// stayed missing (binary, or too large) drops it, because the number is not a
/// row in this diff.
pub(crate) fn review_comment_shows_line(
    comment: &ReviewComment,
    files: &[ChangedFile],
    files_loaded: bool,
    patches_pending: bool,
) -> bool {
    if comment.line.is_none() {
        return false;
    }
    if !files_loaded {
        return true;
    }
    !matches!(
        files.iter().find(|file| file.filename == comment.path),
        Some(file) if file.patch.is_none() && !patches_pending
    )
}

impl App {
    pub(crate) fn enter_comment_input(&mut self) {
        if !self.inline_comment_may_start() {
            return;
        }
        let Some(file) = self.files().get(self.selected_file) else {
            return;
        };
        if file.patch.is_none() {
            return;
        }
        let selected = self.diff_scroll.selected_line;

        // Get actual line number from diff
        let Some(line_info) = self.cached_line_info(selected) else {
            return;
        };

        // Added and context rows comment on the new file (RIGHT). A removed row
        // comments on the old file (LEFT). The no-newline marker is a context
        // row with no file line: say why `c` did nothing.
        let Some((side, line_number)) = line_info.review_comment_line() else {
            let row = self
                .files()
                .get(self.selected_file)
                .and_then(|file| file.patch.as_deref())
                .and_then(|patch| patch.lines().nth(selected));
            if row.is_some_and(crate::diff::is_no_newline_marker) {
                self.cmt.submission_result = Some(Toast::failure(
                    "Move to a code line to comment: this marker has no line".to_string(),
                ));
            }
            return;
        };

        let Some(diff_position) = line_info.diff_position else {
            return;
        };

        self.open_inline_composer(
            InputMode::Comment(LineInputContext {
                file_index: self.selected_file,
                line_number,
                diff_position,
                start_line_number: None,
                side,
            }),
            "",
        );
    }
    pub(crate) fn submit_review(
        &mut self,
        action: ReviewAction,
        terminal: &mut Terminal<CrosstermBackend<Stdout>>,
    ) -> Result<()> {
        if !self.review_submit_may_start() {
            return Ok(());
        }
        tracing::debug!(?action, "submit_review: start");
        ui::restore_terminal(terminal)?;

        let editor_result = crate::editor::open_review_editor(self.config.editor.as_deref());
        tracing::debug!(?editor_result, "submit_review: editor returned");

        // エディタの成否に関わらずターミナルを再セットアップ
        *terminal = ui::setup_terminal(self.mouse_capture_active)?;

        let body = match editor_result {
            Ok(body) => body,
            Err(e) => {
                tracing::debug!(%e, "submit_review: editor failed");
                self.cmt.submission_result = Some(Toast::failure(format!("Editor failed: {}", e)));
                return Ok(());
            }
        };

        let Some(body) = body else {
            tracing::debug!("submit_review: body is None");
            if action == ReviewAction::Approve {
                // Empty comment → show approve confirmation UI
                self.cmt.pending_approve_body = Some(String::new());
            } else {
                self.cmt.submission_result = Some(Toast::failure("Review cancelled".to_string()));
            }
            return Ok(());
        };

        self.start_review_submit(action, body);
        Ok(())
    }

    /// Whether a review submit may start now. A comment still being added must
    /// reach the pending review before the review publishes it, or the comment
    /// would be left out. When a submit is refused, the reason goes to the toast.
    ///
    /// Immediate mode posts the comment on its own, so a review can be submitted
    /// while that post is in flight. That is the v0.7.4 order.
    pub(crate) fn review_submit_may_start(&mut self) -> bool {
        if self.is_submitting_review() {
            return false;
        }
        if self.inline_comments_post_immediately() {
            return true;
        }
        if self.cmt.comment_submitting {
            self.cmt.submission_result = Some(Toast::failure(
                "Wait for the comment to be added, then submit the review".to_string(),
            ));
            return false;
        }
        true
    }

    /// `true` when `[review] inline_comment_mode` is `immediate`.
    pub(crate) fn inline_comments_post_immediately(&self) -> bool {
        self.config.review.inline_comment_mode == crate::config::InlineCommentMode::Immediate
    }

    /// Whether a new inline comment or suggestion may start now. Refused while a
    /// review is publishing, so the new draft cannot race the publish. Also refused
    /// while another add is in flight: the composer would open but ignore keys
    /// until that add finishes.
    fn inline_comment_may_start(&mut self) -> bool {
        if self.is_submitting_review() {
            self.cmt.submission_result = Some(Toast::failure(
                "Wait for the review to finish submitting".to_string(),
            ));
            return false;
        }
        if self.cmt.comment_submitting {
            self.cmt.submission_result = Some(Toast::failure(
                "Wait for the comment to be added".to_string(),
            ));
            return false;
        }
        true
    }

    pub(crate) fn start_review_submit(&mut self, action: ReviewAction, body: String) {
        tracing::debug!(body_len = body.len(), "submit_review: calling GitHub API");
        let repo = self.repo.clone();
        let pr_number = self.pr_number();
        // Publishes the pending review (with its inline drafts) when there is one.
        self.spawn_review_submit(action, async move {
            github::submit_review_publishing_pending(&repo, pr_number, action, &body).await
        });
    }

    pub(crate) fn spawn_review_submit<F>(&mut self, action: ReviewAction, submit: F)
    where
        F: std::future::Future<Output = anyhow::Result<()>> + Send + 'static,
    {
        self.spawn_review_submit_with_timeout(action, REVIEW_SUBMIT_TIMEOUT, submit);
    }

    /// Runs `submit` off the event loop. A submit that is still running after
    /// `timeout` is dropped, which kills its `gh` child, and is reported as
    /// unknown rather than failed, because GitHub may already have the review.
    pub(crate) fn spawn_review_submit_with_timeout<F>(
        &mut self,
        action: ReviewAction,
        timeout: Duration,
        submit: F,
    ) where
        F: std::future::Future<Output = anyhow::Result<()>> + Send + 'static,
    {
        if self.is_submitting_review() {
            return;
        }
        let (tx, rx) = mpsc::channel(1);
        self.cmt.review_submit_receiver = Some((self.pr_number(), rx));
        self.cmt.pending_approve_body = None;
        tokio::spawn(async move {
            let result = match tokio::time::timeout(timeout, submit).await {
                Ok(Ok(())) => ReviewSubmitResult::Submitted(action),
                Ok(Err(e)) => ReviewSubmitResult::Failed(e.to_string()),
                Err(_elapsed) => {
                    tracing::warn!(?timeout, "submit_review: timed out, outcome unknown");
                    ReviewSubmitResult::Unknown
                }
            };
            let _ = tx.send(result).await;
        });
    }

    /// Adds one inline comment to the pending review off the event loop. An add
    /// still running after `timeout` is dropped, which kills its `gh` children, and
    /// is reported as unknown rather than failed, because GitHub may already hold
    /// the draft. A review submit is refused while an add is in flight, so this
    /// bound also limits how long that refusal can last.
    pub(crate) fn spawn_inline_comment_add<F>(&mut self, pr_number: u32, timeout: Duration, add: F)
    where
        F: std::future::Future<Output = anyhow::Result<()>> + Send + 'static,
    {
        let (tx, rx) = mpsc::channel(1);
        self.cmt.comment_submit_receiver = Some((pr_number, rx));
        self.cmt.comment_submitting = true;
        tokio::spawn(async move {
            let result = match tokio::time::timeout(timeout, add).await {
                Ok(Ok(())) => CommentSubmitResult::AddedToPendingReview,
                Ok(Err(e)) => classify_add_error(e),
                Err(_elapsed) => {
                    tracing::warn!(?timeout, "inline comment: timed out, outcome unknown");
                    CommentSubmitResult::Unknown
                }
            };
            let _ = tx.send(result).await;
        });
    }

    pub(crate) fn enter_suggestion_input(&mut self) {
        if !self.inline_comment_may_start() {
            return;
        }
        let Some(file) = self.files().get(self.selected_file) else {
            return;
        };
        if file.patch.is_none() {
            return;
        }

        // Check if this line can have a suggestion
        let Some(line_info) = self.cached_line_info(self.diff_scroll.selected_line) else {
            return;
        };

        // Only allow suggestions on Added or Context lines
        if !matches!(
            line_info.line_type,
            crate::diff::LineType::Added | crate::diff::LineType::Context
        ) {
            return;
        }

        let Some(line_number) = line_info.new_line_number else {
            return;
        };

        let Some(diff_position) = line_info.diff_position else {
            return;
        };

        let original_code = line_info.line_content.clone();

        // サジェスチョンは元コードを初期値として設定
        self.open_inline_composer(
            InputMode::Suggestion {
                context: LineInputContext {
                    file_index: self.selected_file,
                    line_number,
                    diff_position,
                    start_line_number: None,
                    side: DiffSide::Right,
                },
                original_code: original_code.clone(),
            },
            &original_code,
        );
        self.update_suggestion_highlight_cache();
    }
    /// 複数行選択モードを開始する（Shift+Enter）
    pub(crate) fn enter_multiline_selection(&mut self) {
        // 現在の行がコメント可能な行であることを確認
        let Some(file) = self.files().get(self.selected_file) else {
            return;
        };
        if file.patch.is_none() {
            return;
        }
        let Some(line_info) = self.cached_line_info(self.diff_scroll.selected_line) else {
            return;
        };
        // The anchor has to be a commentable file row. A removed row is allowed,
        // so a range of deleted lines can start. The no-newline marker is not.
        if line_info.review_comment_line().is_none() {
            return;
        }
        self.multiline_selection = Some(MultilineSelection {
            anchor_line: self.diff_scroll.selected_line,
            cursor_line: self.diff_scroll.selected_line,
        });
    }
    pub(crate) fn enter_multiline_comment_input(&mut self) {
        if !self.inline_comment_may_start() {
            return;
        }
        let Some(ref selection) = self.multiline_selection else {
            return;
        };
        let start = selection.start();
        let end = selection.end();

        let Some(file) = self.files().get(self.selected_file) else {
            return;
        };
        if file.patch.is_none() {
            return;
        }

        // One side only. A removed run is LEFT (old-file numbers). An added or
        // context run is RIGHT (new-file numbers). A mix, a hunk header, or the
        // no-newline marker does not open the composer, and the selection stays.
        let Some(span) = self.cached_review_span(start, end) else {
            return;
        };

        // バリデーション成功後にのみ選択状態をクリア
        self.multiline_selection = None;

        self.open_inline_composer(
            InputMode::Comment(LineInputContext {
                file_index: self.selected_file,
                line_number: span.line,
                diff_position: span.diff_position,
                start_line_number: span.start_line,
                side: span.side,
            }),
            "",
        );
    }
    pub(crate) fn enter_multiline_suggestion_input(&mut self) {
        if !self.inline_comment_may_start() {
            return;
        }
        let Some(ref selection) = self.multiline_selection else {
            return;
        };
        let start = selection.start();
        let end = selection.end();

        let Some(file) = self.files().get(self.selected_file) else {
            return;
        };
        if file.patch.is_none() {
            return;
        }

        // 範囲内の全行が同一ハンク内の new-side 行であることを検証
        let Some(suggestion) = self.cached_suggestion(start, end) else {
            return;
        };
        let end_line_number = suggestion.end_line;
        let start_line_number = suggestion.start_line;
        let diff_position = suggestion.diff_position;
        let original_code = suggestion.original_code;

        let start_line = if start_line_number < end_line_number {
            Some(start_line_number)
        } else {
            None
        };

        // バリデーション成功後にのみ選択状態をクリア
        self.multiline_selection = None;

        self.open_inline_composer(
            InputMode::Suggestion {
                context: LineInputContext {
                    file_index: self.selected_file,
                    line_number: end_line_number,
                    diff_position,
                    start_line_number: start_line,
                    side: DiffSide::Right,
                },
                original_code: original_code.clone(),
            },
            &original_code,
        );
        self.update_suggestion_highlight_cache();
    }
    pub(crate) fn open_comment_list(&mut self) {
        self.state = AppState::CommentList;
        if self.local_mode {
            self.cmt.comment_tab = CommentTab::Review;
        }
        self.cmt.discussion_comment_detail_mode = false;
        self.cmt.discussion_comment_detail_scroll = 0;
        self.cmt.discussion_comment_detail_max_scroll = None;

        // Load review comments
        self.load_review_comments();
        if self.local_mode {
            self.cmt.discussion_comments = Some(vec![]);
            self.cmt.discussion_comments_loading = false;
        } else {
            // Load discussion comments
            self.load_discussion_comments();
        }
    }
}

/// Group flat review comments into threads using `in_reply_to_id`.
pub(super) fn build_review_threads_for(comments: &[ReviewComment]) -> Vec<CommentThread> {
    use std::collections::HashMap;
    // Map comment id → index for lookup
    let id_to_idx: HashMap<u64, usize> = comments
        .iter()
        .enumerate()
        .map(|(i, c)| (c.id, i))
        .collect();

    // Group by root
    let n = comments.len();
    let mut threads = Vec::<CommentThread>::new();
    let mut root_to_thread: HashMap<usize, usize> = HashMap::new();
    for i in 0..n {
        // Walk in_reply_to_id chain to find the thread root.
        // Bounded by n to guard against cycles.
        let mut root_idx = i;
        for _ in 0..n {
            match comments[root_idx]
                .in_reply_to_id
                .and_then(|pid| id_to_idx.get(&pid))
            {
                Some(&parent) if parent != root_idx => root_idx = parent,
                _ => break,
            }
        }
        if let Some(&thread_idx) = root_to_thread.get(&root_idx) {
            if i != root_idx {
                threads[thread_idx].replies.push(i);
            }
        } else {
            let thread_idx = threads.len();
            root_to_thread.insert(root_idx, thread_idx);
            let mut thread = CommentThread {
                root: root_idx,
                replies: Vec::new(),
            };
            if i != root_idx {
                thread.replies.push(i);
            }
            threads.push(thread);
        }
    }

    // Sort replies within each thread by created_at
    for thread in &mut threads {
        thread
            .replies
            .sort_by(|&a, &b| comments[a].created_at.cmp(&comments[b].created_at));
    }

    // Sort threads by root comment's created_at
    threads.sort_by(|a, b| {
        comments[a.root]
            .created_at
            .cmp(&comments[b.root].created_at)
    });
    threads
}

impl App {
    pub(crate) fn build_review_threads(&mut self) {
        self.cmt.review_threads = self
            .cmt
            .review_comments
            .as_deref()
            .map(build_review_threads_for)
            .unwrap_or_default();
    }

    /// Apply a fetched (or cached) set of review comments to the UI state:
    /// file comment counts, thread grouping, and selection reset.
    ///
    /// Selection state is preserved when the set of thread roots is unchanged
    /// (i.e. a background poll returned the same threads, possibly with new
    /// replies). A structural change (new/removed threads) resets selection.
    pub(crate) fn apply_review_comments(&mut self, comments: Vec<ReviewComment>) {
        // Count all comments per file (including replies) so the badge
        // reflects total activity, not just thread count.
        self.cmt.file_comment_counts.clear();
        for c in &comments {
            if c.path != "[PR Review]" {
                *self
                    .cmt
                    .file_comment_counts
                    .entry(c.path.clone())
                    .or_insert(0) += 1;
            }
        }

        let old_root_ids: Vec<u64> = self
            .cmt
            .review_threads
            .iter()
            .filter_map(|t| {
                self.cmt
                    .review_comments
                    .as_ref()
                    .and_then(|cs| cs.get(t.root))
                    .map(|c| c.id)
            })
            .collect();

        self.cmt.review_comments = Some(comments);
        self.build_review_threads();

        let new_root_ids: Vec<u64> = self
            .cmt
            .review_threads
            .iter()
            .filter_map(|t| {
                self.cmt
                    .review_comments
                    .as_ref()
                    .and_then(|cs| cs.get(t.root))
                    .map(|c| c.id)
            })
            .collect();

        let threads_unchanged = old_root_ids == new_root_ids;
        if !threads_unchanged {
            self.cmt.selected_comment = 0;
            self.cmt.comment_list_scroll_offset = 0;
            self.cmt.selected_thread = 0;
            self.cmt.thread_scroll_offset = 0;
            self.cmt.expanded_thread = None;
            self.cmt.expanded_selected = 0;
            self.cmt.expanded_selected_comment_id = None;
            self.cmt.expanded_scroll_offset = 0;
        } else if let Some(expanded_idx) = self.cmt.expanded_thread {
            // Thread content may have changed (new replies). Restore
            // the positional index by comment ID so the user doesn't
            // get silently shifted to a different comment.
            if let Some(thread) = self.cmt.review_threads.get(expanded_idx) {
                if let Some(target_id) = self.cmt.expanded_selected_comment_id {
                    let indices: Vec<usize> = std::iter::once(thread.root)
                        .chain(thread.replies.iter().copied())
                        .collect();
                    let Some(comments) = self.cmt.review_comments.as_deref() else {
                        return;
                    };
                    match indices.iter().position(|&ci| comments[ci].id == target_id) {
                        Some(pos) => self.cmt.expanded_selected = pos,
                        None => {
                            self.cmt.expanded_thread = None;
                            self.cmt.expanded_selected = 0;
                            self.cmt.expanded_selected_comment_id = None;
                        }
                    }
                }
            } else {
                self.cmt.expanded_thread = None;
                self.cmt.expanded_selected = 0;
                self.cmt.expanded_selected_comment_id = None;
            }
        }

        self.cmt.comments_loading = false;
    }

    /// Whether a remote review-comment fetch should be kicked off: only for
    /// non-local PRs that have neither loaded comments nor an in-flight fetch.
    /// The receiver check prevents the eager load (on PR select) and the
    /// post-data-load fallback from both firing and double-fetching.
    pub(crate) fn needs_review_comment_load(&self) -> bool {
        !self.local_mode
            && self.cmt.review_comments.is_none()
            && self.cmt.comment_receiver.is_none()
    }

    /// Fetch review comments again. The error leaves the pane immediately, and a
    /// cached list is dropped so the retry actually reads GitHub.
    pub(crate) fn retry_review_comments(&mut self) {
        self.cmt.comment_error = None;
        if !self.local_mode {
            let cache_key = PrCacheKey {
                repo: self.repo.clone(),
                pr_number: self.pr_number(),
            };
            self.session_cache.remove_review_comments(&cache_key);
        }
        self.load_review_comments();
    }

    /// Fetch discussion comments again. Same rules as [`Self::retry_review_comments`].
    pub(crate) fn retry_discussion_comments(&mut self) {
        self.cmt.discussion_error = None;
        let cache_key = PrCacheKey {
            repo: self.repo.clone(),
            pr_number: self.pr_number(),
        };
        self.session_cache.remove_discussion_comments(&cache_key);
        self.load_discussion_comments();
    }

    /// The visible comment tab has a fetch failure. `r` retries it, including
    /// when rows from an earlier fetch are still on screen.
    fn active_tab_fetch_error(&self) -> bool {
        match self.cmt.comment_tab {
            CommentTab::Review => self.cmt.comment_error.is_some(),
            CommentTab::Discussion => self.cmt.discussion_error.is_some(),
        }
    }

    pub(crate) fn load_review_comments(&mut self) {
        let cache_key = PrCacheKey {
            repo: self.repo.clone(),
            pr_number: self.pr_number(),
        };

        // ローカルモードはディスクから毎回読み直す。session_cache は
        // ReviewComment しか保持できず LocalCommentMeta を捨ててしまうため、
        // CLI `update-local-comment` で resolved 状態が変わると TUI 表示が
        // 古いままになる。
        if self.local_mode {
            match load_local_review_comments(&self.repo, self.working_dir.as_deref()) {
                Ok(local_comments) => {
                    let (comments, meta) = split_local_comments(local_comments);
                    self.session_cache
                        .put_review_comments(cache_key, comments.clone());
                    self.cmt.local_comment_meta = meta;
                    self.apply_review_comments(comments);
                    if matches!(
                        self.state,
                        AppState::DiffView | AppState::SplitViewDiff | AppState::SplitViewFileList
                    ) {
                        self.update_file_comment_positions();
                        self.ensure_diff_cache();
                    }
                }
                Err(e) => {
                    self.cmt.review_comments = Some(vec![]);
                    self.cmt.local_comment_meta.clear();
                    self.cmt.comments_loading = false;
                    self.cmt.submission_result = Some(Toast::failure(format!(
                        "Failed to load local comments: {}",
                        e
                    )));
                }
            }
            return;
        }

        // Only a read that reached the pending review is cached, so a cached list
        // always carries the drafts it had.
        if let Some(comments) = self.session_cache.get_review_comments(&cache_key) {
            self.cmt.local_comment_meta.clear();
            self.cmt.pending_drafts = PendingDrafts::Known(count_pending_drafts(comments));
            self.apply_review_comments(comments.to_vec());
            return;
        }

        self.cmt.local_comment_meta.clear();
        self.cmt.comments_loading = true;
        let (tx, rx) = mpsc::channel(1);
        let pr_number = self.pr_number();
        self.cmt.comment_receiver = Some((pr_number, rx));

        let repo = self.repo.clone();
        tokio::spawn(async move {
            let combined = fetch_review_comments_for_view(&repo, pr_number).await;
            let _ = tx.send(combined).await;
        });
    }

    pub(crate) fn load_discussion_comments(&mut self) {
        let cache_key = PrCacheKey {
            repo: self.repo.clone(),
            pr_number: self.pr_number(),
        };

        if let Some(comments) = self.session_cache.get_discussion_comments(&cache_key) {
            self.cmt.discussion_comments = Some(comments.to_vec());
            self.cmt.selected_discussion_comment = 0;
            self.cmt.discussion_comments_loading = false;
            return;
        }

        self.cmt.discussion_comments_loading = true;
        let (tx, rx) = mpsc::channel(1);
        let pr_number = self.pr_number();
        self.cmt.discussion_comment_receiver = Some((pr_number, rx));

        let repo = self.repo.clone();

        tokio::spawn(async move {
            match github::comment::fetch_discussion_comments(&repo, pr_number).await {
                Ok(comments) => {
                    let _ = tx.send(Ok(comments)).await;
                }
                Err(e) => {
                    let _ = tx.send(Err(e.to_string())).await;
                }
            }
        });
    }
    pub(crate) async fn handle_comment_list_input(
        &mut self,
        key: event::KeyEvent,
        terminal: &mut Terminal<CrosstermBackend<Stdout>>,
    ) -> Result<()> {
        if self.local_mode {
            return self.handle_local_comment_list_input(key, terminal).await;
        }

        let visible_lines = super::viewport_size(terminal).height.saturating_sub(8) as usize;

        if self.cmt.discussion_comment_detail_mode {
            return self.handle_discussion_detail_input(key, visible_lines);
        }

        let kb = self.config.keybindings.clone();

        if self.matches_single_key(&key, &kb.help) {
            self.open_help(AppState::CommentList);
            return Ok(());
        }

        if self.matches_single_key(&key, &kb.retry) && self.active_tab_fetch_error() {
            match self.cmt.comment_tab {
                CommentTab::Review => self.retry_review_comments(),
                CommentTab::Discussion => self.retry_discussion_comments(),
            }
            return Ok(());
        }

        if self.matches_single_key(&key, &kb.quit) {
            // In expanded thread view, collapse first; otherwise go back
            if self.cmt.comment_tab == CommentTab::Review && self.cmt.expanded_thread.is_some() {
                self.cmt.expanded_thread = None;
                self.cmt.expanded_selected = 0;
                self.cmt.expanded_selected_comment_id = None;
            } else {
                self.state = self.previous_state;
            }
        } else if self.matches_single_key(&key, &kb.tab_prev)
            || self.matches_single_key(&key, &kb.tab_next)
        {
            self.cmt.comment_tab = match self.cmt.comment_tab {
                CommentTab::Review => CommentTab::Discussion,
                CommentTab::Discussion => CommentTab::Review,
            };
        } else if self.matches_single_key(&key, &kb.move_down) {
            match self.cmt.comment_tab {
                CommentTab::Review => self.review_nav_down(1),
                CommentTab::Discussion => self.discussion_move_down(),
            }
        } else if self.matches_single_key(&key, &kb.move_up) {
            match self.cmt.comment_tab {
                CommentTab::Review => self.review_nav_up(1),
                CommentTab::Discussion => self.discussion_move_up(),
            }
        } else if self.matches_single_key(&key, &kb.page_down)
            || Self::is_shift_char_shortcut(&key, 'j')
        {
            let step = visible_lines.max(1);
            let full_page = Self::is_shift_char_shortcut(&key, 'j');
            match self.cmt.comment_tab {
                CommentTab::Review => {
                    if !self.review_scroll_tall_item(true, full_page) {
                        self.review_nav_down(step);
                    }
                }
                CommentTab::Discussion => {
                    if let Some(ref comments) = self.cmt.discussion_comments {
                        if !comments.is_empty() {
                            self.cmt.selected_discussion_comment =
                                (self.cmt.selected_discussion_comment + step)
                                    .min(comments.len() - 1);
                        }
                    }
                }
            }
        } else if self.matches_single_key(&key, &kb.page_up)
            || Self::is_shift_char_shortcut(&key, 'k')
        {
            let step = visible_lines.max(1);
            let full_page = Self::is_shift_char_shortcut(&key, 'k');
            match self.cmt.comment_tab {
                CommentTab::Review => {
                    if !self.review_scroll_tall_item(false, full_page) {
                        self.review_nav_up(step);
                    }
                }
                CommentTab::Discussion => {
                    self.cmt.selected_discussion_comment =
                        self.cmt.selected_discussion_comment.saturating_sub(step);
                }
            }
        } else if self.matches_single_key(&key, &kb.open_panel) {
            match self.cmt.comment_tab {
                CommentTab::Review => self.review_tab_open_panel(),
                CommentTab::Discussion => self.open_selected_discussion_comment(),
            }
        }
        Ok(())
    }

    pub(crate) fn discussion_move_down(&mut self) {
        if let Some(ref comments) = self.cmt.discussion_comments {
            if !comments.is_empty() {
                self.cmt.selected_discussion_comment = (self.cmt.selected_discussion_comment + 1)
                    .min(comments.len().saturating_sub(1));
            }
        }
    }

    pub(crate) fn discussion_move_up(&mut self) {
        self.cmt.selected_discussion_comment =
            self.cmt.selected_discussion_comment.saturating_sub(1);
    }

    pub(crate) fn open_selected_discussion_comment(&mut self) {
        if self
            .cmt
            .discussion_comments
            .as_ref()
            .map(|comments| !comments.is_empty())
            .unwrap_or(false)
        {
            self.cmt.discussion_comment_detail_mode = true;
            self.cmt.discussion_comment_detail_scroll = 0;
            self.cmt.discussion_comment_detail_max_scroll = None;
        }
    }

    pub(crate) fn comment_list_click_select(&mut self, row: usize) -> bool {
        match self.cmt.comment_tab {
            CommentTab::Review if self.cmt.expanded_thread.is_some() => {
                if self.cmt.expanded_selected == row {
                    true
                } else {
                    self.cmt.expanded_selected = row;
                    self.sync_expanded_comment_id();
                    false
                }
            }
            CommentTab::Review => {
                if self.cmt.selected_thread == row {
                    true
                } else {
                    self.cmt.selected_thread = row;
                    false
                }
            }
            CommentTab::Discussion => {
                if self.cmt.selected_discussion_comment == row {
                    true
                } else {
                    self.cmt.selected_discussion_comment = row;
                    false
                }
            }
        }
    }

    pub(crate) async fn handle_local_comment_list_input(
        &mut self,
        key: event::KeyEvent,
        terminal: &mut Terminal<CrosstermBackend<Stdout>>,
    ) -> Result<()> {
        let visible_lines = super::viewport_size(terminal).height.saturating_sub(8) as usize;
        self.handle_local_comment_list_key(key, visible_lines)
    }

    /// Terminal-free core of the local-mode comment list input. Local mode
    /// renders the same threaded review list as GitHub mode, so navigation
    /// drives `selected_thread` / expanded-thread state — not the flat
    /// `selected_comment` the renderer no longer reads.
    pub(crate) fn handle_local_comment_list_key(
        &mut self,
        key: event::KeyEvent,
        visible_lines: usize,
    ) -> Result<()> {
        let kb = self.config.keybindings.clone();

        if !self.pending_keys.is_empty() {
            if let Some(kb_event) = event_to_keybinding(&key) {
                self.push_pending_key(kb_event);

                if self.try_match_sequence(&kb.jump_to_first) == SequenceMatch::Full {
                    self.clear_pending_keys();
                    self.review_jump_to_first();
                    return Ok(());
                }

                self.clear_pending_keys();
            } else {
                self.clear_pending_keys();
            }
            return Ok(());
        }

        if self.key_could_match_sequence(&key, &kb.jump_to_first) {
            if let Some(kb_event) = event_to_keybinding(&key) {
                self.push_pending_key(kb_event);
            }
            return Ok(());
        }

        if self.matches_single_key(&key, &kb.quit) {
            // In expanded thread view, collapse first; otherwise go back.
            if self.cmt.expanded_thread.is_some() {
                self.cmt.expanded_thread = None;
                self.cmt.expanded_selected = 0;
                self.cmt.expanded_selected_comment_id = None;
            } else {
                self.state = self.previous_state;
            }
        } else if self.matches_single_key(&key, &kb.move_down) {
            self.review_nav_down(1);
        } else if self.matches_single_key(&key, &kb.move_up) {
            self.review_nav_up(1);
        } else if self.matches_single_key(&key, &kb.page_down)
            || Self::is_shift_char_shortcut(&key, 'j')
        {
            if !self.review_scroll_tall_item(true, Self::is_shift_char_shortcut(&key, 'j')) {
                self.review_nav_down(visible_lines.max(1));
            }
        } else if self.matches_single_key(&key, &kb.page_up)
            || Self::is_shift_char_shortcut(&key, 'k')
        {
            if !self.review_scroll_tall_item(false, Self::is_shift_char_shortcut(&key, 'k')) {
                self.review_nav_up(visible_lines.max(1));
            }
        } else if self.matches_single_key(&key, &kb.jump_to_last) {
            self.review_jump_to_last();
        } else if self.matches_single_key(&key, &kb.open_panel) {
            self.review_tab_open_panel();
        }

        Ok(())
    }

    /// Enter on the review list: jump within an expanded thread, expand a
    /// thread that has replies, or jump straight to a single-comment file.
    /// Shared by GitHub-mode and local-mode comment list handlers.
    pub(crate) fn review_tab_open_panel(&mut self) {
        if let Some(thread_idx) = self
            .cmt
            .expanded_thread
            .filter(|&i| i < self.cmt.review_threads.len())
        {
            // Jump to the selected comment within the expanded thread.
            let thread = &self.cmt.review_threads[thread_idx];
            let indices: Vec<usize> = std::iter::once(thread.root)
                .chain(thread.replies.iter().copied())
                .collect();
            if let Some(&ci) = indices.get(self.cmt.expanded_selected) {
                self.cmt.selected_comment = ci;
                self.jump_to_comment();
            }
        } else if !self.cmt.review_threads.is_empty() {
            let last = self.cmt.review_threads.len() - 1;
            self.cmt.selected_thread = self.cmt.selected_thread.min(last);
            let thread = &self.cmt.review_threads[self.cmt.selected_thread];
            if thread.replies.is_empty() {
                // Single comment, jump to file.
                self.cmt.selected_comment = thread.root;
                self.jump_to_comment();
            } else {
                // Expand thread.
                self.cmt.expanded_thread = Some(self.cmt.selected_thread);
                self.cmt.expanded_selected = 0;
                self.cmt.expanded_scroll_offset = 0;
                self.sync_expanded_comment_id();
            }
        }
    }

    fn review_jump_to_first(&mut self) {
        if self.cmt.expanded_thread.is_some() {
            self.cmt.expanded_selected = 0;
            self.sync_expanded_comment_id();
        } else {
            self.cmt.selected_thread = 0;
        }
    }

    fn review_jump_to_last(&mut self) {
        if let Some(thread_idx) = self
            .cmt
            .expanded_thread
            .filter(|&i| i < self.cmt.review_threads.len())
        {
            self.cmt.expanded_selected = self.cmt.review_threads[thread_idx].replies.len();
            self.sync_expanded_comment_id();
        } else {
            self.cmt.selected_thread = self.cmt.review_threads.len().saturating_sub(1);
        }
    }

    /// Page keys on a review item taller than the pane scroll inside it first.
    /// Once the item is at its end (or its top, going up) they fall back to
    /// moving the selection by a page, exactly as for an item that fits.
    pub(crate) fn review_scroll_tall_item(&mut self, down: bool, full_page: bool) -> bool {
        if self
            .cmt
            .expanded_thread
            .is_some_and(|i| i < self.cmt.review_threads.len())
        {
            let selected = self.cmt.expanded_selected;
            self.cmt
                .expanded_item_scroll
                .scroll(selected, down, full_page)
        } else {
            let selected = self.cmt.selected_thread;
            self.cmt.list_item_scroll.scroll(selected, down, full_page)
        }
    }

    pub(crate) fn review_nav_down(&mut self, step: usize) {
        if let Some(thread_idx) = self
            .cmt
            .expanded_thread
            .filter(|&i| i < self.cmt.review_threads.len())
        {
            let thread = &self.cmt.review_threads[thread_idx];
            let max = thread.replies.len(); // 0 = root, 1..=len = replies
            self.cmt.expanded_selected = (self.cmt.expanded_selected + step).min(max);
            self.sync_expanded_comment_id();
        } else {
            let max = self.cmt.review_threads.len().saturating_sub(1);
            self.cmt.selected_thread = (self.cmt.selected_thread + step).min(max);
        }
    }

    pub(crate) fn review_nav_up(&mut self, step: usize) {
        if self
            .cmt
            .expanded_thread
            .filter(|&i| i < self.cmt.review_threads.len())
            .is_some()
        {
            self.cmt.expanded_selected = self.cmt.expanded_selected.saturating_sub(step);
            self.sync_expanded_comment_id();
        } else {
            self.cmt.selected_thread = self.cmt.selected_thread.saturating_sub(step);
        }
    }

    /// Store the comment ID for the current `expanded_selected` position
    /// so it can be restored after a background poll rebuilds threads.
    fn sync_expanded_comment_id(&mut self) {
        let Some(thread_idx) = self.cmt.expanded_thread else {
            return;
        };
        let Some(thread) = self.cmt.review_threads.get(thread_idx) else {
            return;
        };
        let indices: Vec<usize> = std::iter::once(thread.root)
            .chain(thread.replies.iter().copied())
            .collect();
        self.cmt.expanded_selected_comment_id = indices
            .get(self.cmt.expanded_selected)
            .and_then(|&ci| self.cmt.review_comments.as_ref()?.get(ci))
            .map(|c| c.id);
    }

    pub(crate) fn handle_discussion_detail_input(
        &mut self,
        key: event::KeyEvent,
        visible_lines: usize,
    ) -> Result<()> {
        let kb = self.config.keybindings.clone();
        if self.matches_single_key(&key, &kb.quit) || self.matches_single_key(&key, &kb.open_panel)
        {
            self.cmt.discussion_comment_detail_mode = false;
            self.cmt.discussion_comment_detail_scroll = 0;
            self.cmt.discussion_comment_detail_max_scroll = None;
            return Ok(());
        }
        if self.matches_single_key(&key, &kb.move_down) {
            self.cmt.discussion_comment_detail_scroll =
                self.cmt.discussion_comment_detail_scroll.saturating_add(1);
        } else if self.matches_single_key(&key, &kb.move_up) {
            self.cmt.discussion_comment_detail_scroll =
                self.cmt.discussion_comment_detail_scroll.saturating_sub(1);
        } else if Self::is_shift_char_shortcut(&key, 'j') {
            self.cmt.discussion_comment_detail_scroll = self
                .cmt
                .discussion_comment_detail_scroll
                .saturating_add(visible_lines.max(1));
        } else if Self::is_shift_char_shortcut(&key, 'k') {
            self.cmt.discussion_comment_detail_scroll = self
                .cmt
                .discussion_comment_detail_scroll
                .saturating_sub(visible_lines.max(1));
        } else if self.matches_single_key(&key, &kb.page_down) {
            self.cmt.discussion_comment_detail_scroll = self
                .cmt
                .discussion_comment_detail_scroll
                .saturating_add(visible_lines / 2);
        } else if self.matches_single_key(&key, &kb.page_up) {
            self.cmt.discussion_comment_detail_scroll = self
                .cmt
                .discussion_comment_detail_scroll
                .saturating_sub(visible_lines / 2);
        }
        // The last draw knows how far the wrapped body goes; stop there so the
        // next scroll-up starts from the end instead of from empty space.
        if let Some(max) = self.cmt.discussion_comment_detail_max_scroll {
            self.cmt.discussion_comment_detail_scroll =
                self.cmt.discussion_comment_detail_scroll.min(max);
        }
        Ok(())
    }
    pub(crate) fn jump_to_comment(&mut self) {
        let Some(ref comments) = self.cmt.review_comments else {
            return;
        };
        let Some(comment) = comments.get(self.cmt.selected_comment) else {
            return;
        };

        let target_path = &comment.path;

        // Find file index by path
        let file_index = self.files().iter().position(|f| &f.filename == target_path);

        if let Some(idx) = file_index {
            self.selected_file = idx;
            self.diff_view_return_state = AppState::FileList;
            self.state = AppState::DiffView;
            self.diff_scroll.selected_line = 0;
            self.diff_scroll.scroll_offset = 0;
            self.update_diff_line_count();
            self.update_file_comment_positions();
            self.ensure_diff_cache();

            // Find diff line index from pre-computed positions
            let diff_line_index = self
                .cmt
                .file_comment_positions
                .iter()
                .find(|pos| pos.comment_index == self.cmt.selected_comment)
                .map(|pos| pos.diff_line_index);

            if let Some(line_idx) = diff_line_index {
                self.diff_scroll.selected_line = line_idx;
                self.diff_scroll.scroll_offset = line_idx;
                if self
                    .cmt
                    .submission_result
                    .as_ref()
                    .is_some_and(|toast| toast.message() == LINE_NO_LONGER_IN_DIFF)
                {
                    self.cmt.submission_result = None;
                }
            } else {
                self.cmt.submission_result =
                    Some(Toast::failure(LINE_NO_LONGER_IN_DIFF.to_string()));
            }
        }
    }

    /// Update file_comment_positions based on current file and review_comments.
    ///
    /// The patch is borrowed. Its line index is built once for this text and
    /// reused for every comment. A file with no comments does not build it, so
    /// opening a large diff still paints the plain text first.
    pub(crate) fn update_file_comment_positions(&mut self) {
        self.cmt.file_comment_positions.clear();
        self.cmt.file_comment_lines.clear();

        let Some(filename) = self
            .files()
            .get(self.selected_file)
            .filter(|file| file.patch.is_some())
            .map(|file| file.filename.clone())
        else {
            return;
        };
        let has_comment_here = self
            .cmt
            .review_comments
            .as_ref()
            .is_some_and(|comments| comments.iter().any(|comment| comment.path == filename));
        if !has_comment_here {
            return;
        }
        if !self.ensure_patch_lookup() {
            return;
        }

        let DataState::Loaded { files, .. } = &self.data_state else {
            return;
        };
        let Some(patch) = files
            .get(self.selected_file)
            .and_then(|file| file.patch.as_deref())
        else {
            return;
        };
        let lookup = self
            .cached_patch_lookup
            .as_ref()
            .map(|cached| &cached.lookup);
        let Some(comments) = self.cmt.review_comments.as_mut() else {
            return;
        };
        // The patch is first known here, so this is where a draft's position gets its line.
        for draft in comments
            .iter_mut()
            .filter(|comment| comment.path == filename && comment.is_pending_draft())
        {
            resolve_draft_position(draft, patch, lookup);
        }

        for (i, comment) in comments.iter().enumerate() {
            // Skip comments for other files
            if comment.path != filename {
                continue;
            }
            for diff_index in comment_marker_rows_with(comment, patch, lookup) {
                self.cmt.file_comment_positions.push(CommentPosition {
                    diff_line_index: diff_index,
                    comment_index: i,
                });
                self.cmt.file_comment_lines.insert(diff_index);
            }
        }
        self.cmt
            .file_comment_positions
            .sort_by_key(|pos| pos.diff_line_index);
    }

    fn files_are_loaded(&self) -> bool {
        matches!(self.data_state, DataState::Loaded { .. })
    }

    fn patches_pending(&self) -> bool {
        self.batch_diff_receiver.is_some() || self.lazy_diff_receiver.is_some()
    }

    /// Ids of outdated threads, and ids whose line number should be omitted.
    pub(crate) fn review_list_marks(&self) -> (HashSet<u64>, HashSet<u64>) {
        let Some(comments) = self.cmt.review_comments.as_deref() else {
            return (HashSet::new(), HashSet::new());
        };
        let mut outdated_ids = HashSet::new();
        let mut hidden_line_ids = HashSet::new();
        for comment in comments {
            if self.review_comment_is_outdated(comment) {
                outdated_ids.insert(comment.id);
            }
            if !self.review_location_shows_line(comment) {
                hidden_line_ids.insert(comment.id);
            }
        }
        (outdated_ids, hidden_line_ids)
    }

    fn review_location_shows_line(&self, comment: &ReviewComment) -> bool {
        review_comment_shows_line(
            comment,
            self.files(),
            self.files_are_loaded(),
            self.patches_pending(),
        )
    }

    pub(crate) fn review_comment_is_outdated(&self, comment: &ReviewComment) -> bool {
        review_comment_outdated(
            comment,
            self.files(),
            self.files_are_loaded(),
            self.patches_pending(),
        )
    }
    /// Get comment indices at the current selected line
    pub fn get_comment_indices_at_current_line(&self) -> Vec<usize> {
        self.cmt
            .file_comment_positions
            .iter()
            .filter(|pos| pos.diff_line_index == self.diff_scroll.selected_line)
            .map(|pos| pos.comment_index)
            .collect()
    }

    /// Check if current line has any comments
    pub fn has_comment_at_current_line(&self) -> bool {
        self.cmt
            .file_comment_positions
            .iter()
            .any(|pos| pos.diff_line_index == self.diff_scroll.selected_line)
    }

    /// テキスト行がパネル幅内で折り返される表示行数を計算
    pub(crate) fn wrapped_line_count(text: &str, panel_width: usize) -> usize {
        if panel_width == 0 {
            return 1;
        }
        let char_count = text.chars().count();
        if char_count == 0 {
            return 1;
        }
        char_count.div_ceil(panel_width)
    }

    /// Rows one comment's header takes in the panel. A published header is one row.
    /// A draft's header also carries the pending-review tag, which can wrap it onto
    /// a second row in a narrow panel (issue #169).
    fn comment_header_rows(comment: &ReviewComment, panel_width: usize) -> usize {
        if !comment.is_pending_draft() {
            return 1;
        }
        let header = format!(
            "@{} (line {}){}",
            comment.user.login,
            comment.line_label(),
            ui::common::PENDING_COMMENT_TAG
        );
        Self::wrapped_line_count(&header, panel_width)
    }

    /// コメント本文の折り返しを考慮した表示行数を計算
    pub(crate) fn comment_body_wrapped_lines(body: &str, panel_width: usize) -> usize {
        body.lines()
            .map(|line| Self::wrapped_line_count(line, panel_width))
            .sum::<usize>()
            .max(1) // 空の本文でも最低1行
    }

    /// コメントパネルのコンテンツ行数を計算（スクロール上限算出用）
    pub(crate) fn comment_panel_content_lines(&self, panel_inner_width: usize) -> usize {
        let indices = self.get_comment_indices_at_current_line();
        if indices.is_empty() {
            // A failed fetch leaves the body empty. A successful empty line is
            // the title plus the hint.
            if self.cmt.comment_error.is_some() {
                return 0;
            }
            return 2;
        }
        let Some(ref comments) = self.cmt.review_comments else {
            return 0;
        };
        let mut count = 0usize;
        for (i, &idx) in indices.iter().enumerate() {
            let Some(comment) = comments.get(idx) else {
                continue;
            };
            if i > 0 {
                count += 1; // separator
            }
            count += Self::comment_header_rows(comment, panel_inner_width);
            count += Self::comment_body_wrapped_lines(&comment.body, panel_inner_width);
            count += 1; // spacing
        }
        count
    }

    /// 指定インラインコメントのパネル内行オフセットを計算（スクロール追従用）
    pub(crate) fn comment_panel_offset_for(&self, target: usize, panel_inner_width: usize) -> u16 {
        let indices = self.get_comment_indices_at_current_line();
        let Some(ref comments) = self.cmt.review_comments else {
            return 0;
        };
        let mut offset = 0usize;
        for (i, &idx) in indices.iter().enumerate() {
            if i == target {
                break;
            }
            let Some(comment) = comments.get(idx) else {
                continue;
            };
            if i > 0 {
                offset += 1; // separator
            }
            offset += Self::comment_header_rows(comment, panel_inner_width);
            offset += Self::comment_body_wrapped_lines(&comment.body, panel_inner_width);
            offset += 1; // spacing
        }
        if target > 0 {
            offset += 1; // separator before target
        }
        offset as u16
    }

    /// コメントパネルの内側幅を計算（borders分の2を差し引く）
    pub(crate) fn comment_panel_inner_width(&self, terminal_width: usize) -> usize {
        let panel_width = match self.state {
            AppState::SplitViewDiff => terminal_width * 65 / 100,
            _ => terminal_width,
        };
        panel_width.saturating_sub(2) // borders
    }

    /// コメントパネルのスクロール上限を計算
    pub(crate) fn max_comment_panel_scroll(
        &self,
        terminal_height: usize,
        terminal_width: usize,
    ) -> u16 {
        let panel_inner_width = self.comment_panel_inner_width(terminal_width);
        let content_lines = self.comment_panel_content_lines(panel_inner_width);
        let panel_inner_height = (terminal_height.saturating_sub(8) * 40 / 100).max(1);
        content_lines.saturating_sub(panel_inner_height) as u16
    }
    pub(crate) fn jump_to_next_comment(&mut self) {
        let next = self
            .cmt
            .file_comment_positions
            .iter()
            .find(|pos| pos.diff_line_index > self.diff_scroll.selected_line);

        if let Some(pos) = next {
            self.diff_scroll.selected_line = pos.diff_line_index;
            self.diff_scroll.scroll_offset = self.diff_scroll.selected_line;
        }
    }

    /// Jump to previous comment in the diff (no wrap-around, scroll to top)
    pub(crate) fn jump_to_prev_comment(&mut self) {
        let prev = self
            .cmt
            .file_comment_positions
            .iter()
            .rev()
            .find(|pos| pos.diff_line_index < self.diff_scroll.selected_line);

        if let Some(pos) = prev {
            self.diff_scroll.selected_line = pos.diff_line_index;
            self.diff_scroll.scroll_offset = self.diff_scroll.selected_line;
        }
    }
    pub(crate) fn enter_reply_input(&mut self) {
        let indices = self.get_comment_indices_at_current_line();
        if indices.is_empty() {
            return;
        }

        let local_idx = self
            .cmt
            .selected_inline_comment
            .min(indices.len().saturating_sub(1));
        let comment_idx = indices[local_idx];

        let Some(ref comments) = self.cmt.review_comments else {
            return;
        };
        let Some(comment) = comments.get(comment_idx) else {
            return;
        };
        // A reply posts at once and is not part of the pending review, so a draft
        // is refused until the review is submitted.
        if comment.is_pending_draft() {
            self.cmt.submission_result = Some(Toast::failure(
                "Submit the pending review before replying to a draft".to_string(),
            ));
            return;
        }

        self.input_mode = Some(InputMode::Reply {
            comment_id: comment.id,
            reply_to_user: comment.user.login.clone(),
            reply_to_body: comment.body.clone(),
        });
        self.input_text_area.clear();
        self.preview_return_state = self.state;
        self.state = AppState::TextInput;
    }
}
