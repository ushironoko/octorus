use lasso::{Rodeo, Spur};
use ratatui::style::Style;
use smallvec::SmallVec;
use std::collections::hash_map::DefaultHasher;
use std::hash::{Hash, Hasher};
use std::sync::atomic::AtomicBool;
use std::sync::Arc;
use tokio::sync::mpsc;

use crate::ai::orchestrator::RallyEvent;
use crate::ai::RallyState;
use crate::cache::SharedFiles;
use crate::diff::{DiffSide, LineType};
use crate::diff_store::{DiffCacheStore, DiffScrollState, ScrollMode, MAX_STORE_ENTRIES};
use crate::github::{
    CommitListPage, GhFailure, IssueComment, IssueDetail, IssueListPage, IssueStateFilter,
    IssueSummary, LinkedPr, PrCommit, PullRequest,
};
use crate::loader::SingleFileDiffResult;

pub(crate) use super::toast::{Toast, ToastKind};

/// Position of a comment within the diff.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CommentPosition {
    pub diff_line_index: usize,
    pub comment_index: usize,
}

/// A thread of review comments: one root comment and zero or more replies.
/// Indices refer into the flat `review_comments` vec in [`CommentState`].
///
/// Invariant: indices are invalidated if `review_comments` is replaced
/// without calling `build_review_threads()` — always go through
/// `apply_review_comments()` to keep them in sync.
#[derive(Debug, Clone)]
pub struct CommentThread {
    pub root: usize,
    pub replies: Vec<usize>,
}

/// Single entry in the jump history stack (Go to Definition / Jump Back).
#[derive(Debug, Clone)]
pub struct JumpLocation {
    pub file_index: usize,
    pub line_index: usize,
    pub scroll_offset: usize,
}

/// State for the symbol selection popup.
#[derive(Debug, Clone)]
pub struct SymbolPopupState {
    /// Candidate symbols: (name, start, end).
    pub symbols: Vec<(String, usize, usize)>,
    pub selected: usize,
}

/// Interned span: a 4-byte `Spur` reference + style, reducing allocations
/// for repeated tokens.
#[derive(Clone)]
pub struct InternedSpan {
    pub content: Spur,
    pub style: Style,
}

pub type SpanVec = SmallVec<[InternedSpan; 8]>;

/// Cached diff line with syntax-highlighted spans.
#[derive(Clone)]
pub struct CachedDiffLine {
    /// Base spans (without REVERSED modifier).
    pub spans: SpanVec,
    /// Used to determine background color.
    pub line_type: LineType,
    /// True for the `\ No newline at end of file` row. Its one span is the marker text alone: no
    /// diff prefix and no syntax color. The renderer draws it in the theme's muted style.
    pub no_newline_marker: bool,
}

/// Diff rendering cache.
pub struct DiffCache {
    pub file_index: usize,
    /// Hash of the patch content for change detection.
    pub patch_hash: u64,
    pub lines: Vec<CachedDiffLine>,
    /// String interner shared across this cache.
    pub interner: Rodeo,
    /// False for plain caches (diff coloring only).
    pub highlighted: bool,
    pub markdown_rich: bool,
}

impl DiffCache {
    /// Resolve a `Spur` to a string reference.
    ///
    /// Lifetime is tied to DiffCache, enabling zero-copy rendering.
    pub fn resolve(&self, spur: Spur) -> &str {
        self.interner.resolve(&spur)
    }
}

/// Compute a hash for the given string.
pub fn hash_string(s: &str) -> u64 {
    let mut hasher = DefaultHasher::new();
    s.hash(&mut hasher);
    hasher.finish()
}

/// Multiline selection state.
#[derive(Debug, Clone)]
pub struct MultilineSelection {
    /// Anchor line (diff index). Set on Shift+Enter.
    pub anchor_line: usize,
    /// Cursor line (diff index). Updated on cursor movement.
    pub cursor_line: usize,
}

impl MultilineSelection {
    /// First line of the selection (the smaller index).
    pub fn start(&self) -> usize {
        self.anchor_line.min(self.cursor_line)
    }

    /// Last line of the selection (the larger index).
    pub fn end(&self) -> usize {
        self.anchor_line.max(self.cursor_line)
    }
}

/// Line-based input context shared by comment and suggestion modes.
#[derive(Debug, Clone)]
pub struct LineInputContext {
    pub file_index: usize,
    /// File line of the comment, or of the last line of a range.
    /// Old-file number when `side` is [`DiffSide::Left`], new-file number otherwise.
    pub line_number: u32,
    /// 1-based position within the patch; maps to GitHub API `position`.
    pub diff_position: u32,
    /// First file line of a multiline selection, on `side`. `None` for one line.
    pub start_line_number: Option<u32>,
    /// GitHub side of this comment. A removed line is [`DiffSide::Left`].
    /// Added and context lines are [`DiffSide::Right`]. A range uses one side
    /// for both ends.
    pub side: DiffSide,
}

/// Unified input mode.
#[derive(Debug, Clone)]
pub enum InputMode {
    Comment(LineInputContext),
    Suggestion {
        context: LineInputContext,
        original_code: String,
    },
    Reply {
        comment_id: u64,
        reply_to_user: String,
        reply_to_body: String,
    },
    IssueComment {
        issue_number: u32,
    },
}

#[derive(Debug, Clone, Copy, PartialEq)]
pub enum AppState {
    PullRequestList,
    FileList,
    DiffView,
    TextInput,
    CommentList,
    Help,
    AiRally,
    SplitViewFileList,
    SplitViewDiff,
    PrDescription,
    ChecksList,
    IssueList,
    IssueDetail,
    IssueCommentList,
    GitOpsSplitTree,
    GitOpsSplitDiff,
    Cockpit,
    /// Repository Browser, file tree pane focused.
    RepoBrowseTree,
    /// Repository Browser, file content pane focused.
    RepoBrowseFile,
    /// Repository Browser, module graph pane focused.
    RepoBrowseGraph,
}

impl AppState {
    /// Whether this screen is independent of PR DataState.
    pub fn is_data_state_independent(self) -> bool {
        matches!(
            self,
            Self::PullRequestList
                | Self::Help
                | Self::PrDescription
                | Self::ChecksList
                | Self::IssueList
                | Self::IssueDetail
                | Self::IssueCommentList
                | Self::TextInput
                | Self::GitOpsSplitTree
                | Self::GitOpsSplitDiff
                | Self::Cockpit
                | Self::RepoBrowseTree
                | Self::RepoBrowseFile
                | Self::RepoBrowseGraph
        )
    }

    /// Whether this screen's footer shows the submission notice. A screen with
    /// its own footer or status line does not, so a notice held while it is up
    /// is not on screen there (#250). Exhaustive on purpose: a new screen must
    /// say which it is.
    pub(crate) fn draws_submission_toast(self) -> bool {
        match self {
            Self::PullRequestList
            | Self::FileList
            | Self::DiffView
            | Self::CommentList
            | Self::SplitViewFileList
            | Self::SplitViewDiff
            | Self::IssueList
            | Self::IssueDetail
            | Self::IssueCommentList
            | Self::GitOpsSplitTree
            | Self::GitOpsSplitDiff
            | Self::Cockpit => true,
            Self::TextInput
            | Self::Help
            | Self::AiRally
            | Self::PrDescription
            | Self::ChecksList
            | Self::RepoBrowseTree
            | Self::RepoBrowseFile
            | Self::RepoBrowseGraph => false,
        }
    }

    /// Whether this is a Repository Browser screen.
    pub fn is_repo_browse(self) -> bool {
        matches!(
            self,
            Self::RepoBrowseTree | Self::RepoBrowseFile | Self::RepoBrowseGraph
        )
    }

    /// Whether this is an Issue-related screen.
    pub fn is_issue(self) -> bool {
        matches!(
            self,
            Self::IssueList | Self::IssueDetail | Self::IssueCommentList
        )
    }

    /// Whether this screen is part of the pull request review flow.
    pub fn is_pr_review(self) -> bool {
        matches!(
            self,
            Self::FileList | Self::DiffView | Self::SplitViewFileList | Self::SplitViewDiff
        )
    }
}

/// Variant for diff view handling (fullscreen vs split pane)
#[derive(Debug, Clone, Copy, PartialEq)]
pub(super) enum DiffViewVariant {
    /// Fullscreen diff view
    Fullscreen,
    /// Split pane diff view (right pane)
    SplitPane,
}

/// Log event type for AI Rally
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum LogEventType {
    Info,
    Thinking,
    ToolUse,
    ToolResult,
    Text,
    Review,
    Fix,
    Error,
}

/// Structured log entry for AI Rally
#[derive(Debug, Clone)]
pub struct LogEntry {
    pub timestamp: String,
    pub event_type: LogEventType,
    pub message: String,
}

impl LogEntry {
    pub fn new(event_type: LogEventType, message: String) -> Self {
        Self {
            timestamp: crate::timefmt::local_log_timestamp(),
            event_type,
            message,
        }
    }
}

/// Permission request information for AI Rally
#[derive(Debug, Clone)]
pub struct PermissionInfo {
    pub action: String,
    pub reason: String,
}

/// Pause state for AI Rally (TUI-side tracking)
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum PauseState {
    /// Rally is running normally
    Running,
    /// Pause requested, waiting for checkpoint
    PauseRequested,
    /// Actually paused at checkpoint
    Paused,
}

/// Mutually-exclusive pending post confirmations. At most one post
/// confirmation can be in flight at a time, so encoding the three kinds
/// as enum variants guarantees this at the type level rather than relying
/// on three `Option` fields and manual clear logic.
#[derive(Debug, Clone, Default)]
pub enum PendingPostConfirmation {
    #[default]
    None,
    Review(crate::ai::orchestrator::ReviewPostInfo),
    Fix(crate::ai::orchestrator::FixPostInfo),
    Proposal(crate::ai::orchestrator::ProposalPostInfo),
}

impl PendingPostConfirmation {
    pub fn is_active(&self) -> bool {
        !matches!(self, Self::None)
    }
}

/// State for AI Rally view
#[derive(Debug, Clone)]
pub struct AiRallyState {
    pub iteration: u32,
    pub max_iterations: u32,
    /// Whether the rally was started in review-only (proposal iteration) mode.
    pub review_only: bool,
    pub state: RallyState,
    pub history: Vec<RallyEvent>,
    pub logs: Vec<LogEntry>,
    pub log_scroll_offset: usize,
    /// Selected log index for detail view
    pub selected_log_index: Option<usize>,
    /// Whether the log detail modal is visible
    pub showing_log_detail: bool,
    /// Pending clarification question from reviewee
    pub pending_question: Option<String>,
    /// Pending permission request from reviewee
    pub pending_permission: Option<PermissionInfo>,
    /// Pending post confirmation (review / fix / proposal). At most one
    /// kind is in flight at a time.
    pub pending_post_confirmation: PendingPostConfirmation,
    /// Last rendered visible log height (updated by UI render)
    pub last_visible_log_height: usize,
    /// Pending local config security warning (key, value) pairs.
    /// When Some, the orchestrator has NOT been started yet — the user must
    /// approve ('y') or reject ('n'/'q') the overrides before proceeding.
    pub pending_config_warning: Option<Vec<(String, String)>>,
    /// Current pause state
    pub pause_state: PauseState,
}

impl AiRallyState {
    /// Push a new log entry, auto-following to the bottom if the selection is at the tail.
    /// This keeps auto-scroll active when the user is watching the latest logs.
    pub fn push_log(&mut self, entry: LogEntry) {
        let was_at_tail = self.is_selection_at_tail();
        self.logs.push(entry);

        if was_at_tail {
            // Keep selection at the new tail and maintain auto-scroll
            self.selected_log_index = Some(self.logs.len().saturating_sub(1));
            self.log_scroll_offset = 0; // 0 means auto-scroll to bottom
        }
    }

    /// Check if the current selection is at the tail (last log) or unset
    fn is_selection_at_tail(&self) -> bool {
        match self.selected_log_index {
            None => true, // No selection = follow tail
            Some(idx) => {
                // At tail if selected index is the last log (or beyond)
                idx >= self.logs.len().saturating_sub(1)
            }
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq)]
pub enum ReviewAction {
    Approve,
    RequestChanges,
    Comment,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub(super) enum PendingApproveChoice {
    Ignore,
    Submit,
    Cancel,
}

#[derive(Debug, Clone, Copy, PartialEq, Default)]
pub enum HelpTab {
    #[default]
    Keybindings,
    Config,
}

#[derive(Debug, Clone, Copy, PartialEq, Default)]
pub enum CommentTab {
    #[default]
    Review,
    Discussion,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum CockpitMenuItem {
    PrList,
    IssueList,
    LocalDiff,
    GitOps,
    RepoBrowse,
}

impl CockpitMenuItem {
    pub const ALL: [Self; 5] = [
        Self::PrList,
        Self::IssueList,
        Self::LocalDiff,
        Self::GitOps,
        Self::RepoBrowse,
    ];

    pub fn index(self) -> usize {
        self as usize
    }

    pub fn from_index(i: usize) -> Self {
        Self::ALL[i.min(Self::ALL.len() - 1)]
    }

    pub fn next(self) -> Self {
        Self::from_index(self.index().saturating_add(1))
    }

    pub fn prev(self) -> Self {
        Self::from_index(self.index().saturating_sub(1))
    }

    pub fn label(self) -> &'static str {
        match self {
            Self::PrList => "PR List",
            Self::IssueList => "Issue List",
            Self::LocalDiff => "Local Diff",
            Self::GitOps => "Git Ops",
            Self::RepoBrowse => "Repo Browse",
        }
    }

    pub fn description(self) -> &'static str {
        match self {
            Self::PrList => "Browse pull requests",
            Self::IssueList => "Browse issues",
            Self::LocalDiff => "View local git diff",
            Self::GitOps => "Git operations (stage, commit, push)",
            Self::RepoBrowse => "Browse the repository and jump by symbol",
        }
    }

    /// Whether this item requires a GitHub repo to function.
    pub fn requires_repo(self) -> bool {
        matches!(self, Self::PrList | Self::IssueList)
    }
}

pub struct CockpitState {
    pub selected_item: CockpitMenuItem,
    pub mentioned_issues_count: LoadState<u32, GhFailure>,
    pub review_prs_count: LoadState<u32, GhFailure>,
    pub(crate) mentioned_receiver: Option<mpsc::Receiver<Result<u32, GhFailure>>>,
    pub(crate) review_receiver: Option<mpsc::Receiver<Result<u32, GhFailure>>>,
    pub repo_available: bool,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum RepositoryAvailability {
    Available,
    Unavailable,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum PrOpenSource {
    Standard,
    ConfirmedCommit { sha: String },
    InferredCommitSubject { sha: String },
}

impl RepositoryAvailability {
    pub fn is_available(self) -> bool {
        matches!(self, Self::Available)
    }
}

impl CockpitState {
    pub fn new(repo_available: bool) -> Self {
        Self {
            selected_item: CockpitMenuItem::PrList,
            mentioned_issues_count: if repo_available {
                LoadState::Loading
            } else {
                LoadState::NotLoaded
            },
            review_prs_count: if repo_available {
                LoadState::Loading
            } else {
                LoadState::NotLoaded
            },
            mentioned_receiver: None,
            review_receiver: None,
            repo_available,
        }
    }
}

/// Identity of a cached PR used to decide whether a reopen can skip the file list.
///
/// `updated_at` is the timestamp GitHub stores on the pull request. Head SHA and
/// base ref/SHA are compared as well: a diff change that did not move the
/// timestamp still has to refetch files. `base_tip_sha` is the base branch tip
/// from that same metadata read. GitHub's stored base SHA does not follow the
/// branch, so a moved or missing tip refetches the file list. `missing_patches`
/// is not stored here; a cache with a missing patch does not use this check and
/// refetches in full.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CachedPrCheck {
    pub updated_at: String,
    pub head_sha: String,
    pub base_ref: String,
    pub base_sha: String,
    pub base_tip_sha: Option<String>,
}

/// Retry request variants dispatched through the unified retry loop.
#[derive(Debug, Clone)]
pub enum RefreshRequest {
    /// Full PR refetch. Manual retry, a cache miss, and a cache whose patch or
    /// file list is incomplete use this.
    PrRefresh {
        pr_number: u32,
    },
    /// Cache-hit reopen of a complete payload. Compare [`CachedPrCheck`] before
    /// refetching files and patches.
    PrCheckUpdate {
        pr_number: u32,
        cached: CachedPrCheck,
    },
    LocalRefresh,
}

/// Result of a file viewed-state mutation.
#[derive(Debug, Clone)]
pub(super) enum MarkViewedResult {
    Completed {
        marked_paths: Vec<String>,
        total_targets: usize,
        error: Option<String>,
        set_viewed: bool,
    },
}

/// Handle for the file watcher thread.
///
/// The `active` flag gates callback processing.
/// The thread itself lives in `_thread` and survives until process exit.
pub struct WatcherHandle {
    pub(crate) active: Arc<AtomicBool>,
    pub(crate) _thread: std::thread::JoinHandle<()>,
}

/// PR data loading state.
///
/// `files` is a [`SharedFiles`] arc also held by `SessionCache`, so a refresh
/// does not deep-clone the file list.
#[derive(Debug, Clone)]
pub enum DataState {
    Loading,
    Loaded {
        pr: Box<PullRequest>,
        files: SharedFiles,
    },
    Error(GhFailure),
}

#[derive(Debug, Clone, Default)]
pub enum LoadState<T, E = String> {
    #[default]
    NotLoaded,
    Loading,
    LoadingMore(T),
    Loaded(T),
    Error(E),
}

impl<T, E> LoadState<T, E> {
    pub fn as_loaded(&self) -> Option<&T> {
        match self {
            Self::Loaded(t) | Self::LoadingMore(t) => Some(t),
            _ => None,
        }
    }

    pub fn as_loaded_mut(&mut self) -> Option<&mut T> {
        match self {
            Self::Loaded(t) | Self::LoadingMore(t) => Some(t),
            _ => None,
        }
    }

    pub fn is_loading(&self) -> bool {
        matches!(self, Self::Loading | Self::LoadingMore(_))
    }

    pub fn is_loaded(&self) -> bool {
        matches!(self, Self::Loaded(_))
    }

    pub fn into_loaded(self) -> Option<T> {
        match self {
            Self::Loaded(t) | Self::LoadingMore(t) => Some(t),
            _ => None,
        }
    }

    pub fn fail(&mut self, msg: E) -> Option<E> {
        let taken = std::mem::take(self);
        match taken {
            Self::LoadingMore(t) => {
                *self = Self::Loaded(t);
                Some(msg)
            }
            _ => {
                *self = Self::Error(msg);
                None
            }
        }
    }

    /// Load-more helper. `LoadingMore` and `Loaded` keep their rows.
    /// Every other phase becomes `Loaded(fallback)`.
    /// A failed first fetch must call [`Self::fail`].
    pub fn recover_or(&mut self, fallback: T) {
        let taken = std::mem::take(self);
        match taken {
            Self::LoadingMore(t) | Self::Loaded(t) => *self = Self::Loaded(t),
            _ => *self = Self::Loaded(fallback),
        }
    }
}

/// Git status file status.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum FileStatus {
    Unmodified,
    Modified,
    Added,
    Deleted,
    Renamed,
    Copied,
    Untracked,
    Ignored,
    Unmerged,
}

impl FileStatus {
    pub fn from_char(c: char) -> Self {
        match c {
            ' ' | '.' => Self::Unmodified,
            'M' => Self::Modified,
            'A' => Self::Added,
            'D' => Self::Deleted,
            'R' => Self::Renamed,
            'C' => Self::Copied,
            '?' => Self::Untracked,
            '!' => Self::Ignored,
            'U' => Self::Unmerged,
            _ => Self::Unmodified,
        }
    }

    pub fn as_char(self) -> char {
        match self {
            Self::Unmodified => ' ',
            Self::Modified => 'M',
            Self::Added => 'A',
            Self::Deleted => 'D',
            Self::Renamed => 'R',
            Self::Copied => 'C',
            Self::Untracked => '?',
            Self::Ignored => '!',
            Self::Unmerged => 'U',
        }
    }
}

/// Single entry from `git status --porcelain=v1`.
#[derive(Debug, Clone)]
pub struct GitStatusEntry {
    pub path: String,
    pub index_status: FileStatus,
    pub worktree_status: FileStatus,
    pub additions: u32,
    pub deletions: u32,
    pub staged_additions: u32,
    pub staged_deletions: u32,
    pub orig_path: Option<String>,
    pub unmerged: bool,
}

impl GitStatusEntry {
    /// Whether this file is staged (index is not Unmodified/Untracked/Ignored).
    pub fn is_staged(&self) -> bool {
        !matches!(
            self.index_status,
            FileStatus::Unmodified | FileStatus::Untracked | FileStatus::Ignored
        )
    }

    /// Whether the worktree has changes.
    pub fn has_worktree_changes(&self) -> bool {
        !matches!(
            self.worktree_status,
            FileStatus::Unmodified | FileStatus::Ignored
        )
    }

    /// Fixed-width 2-char change type label.
    ///
    /// Stable across stage/unstage: both index and worktree statuses are
    /// considered so that optimistic stage/unstage swaps produce the same label.
    pub fn change_type_label(&self) -> &'static str {
        // untracked and added are both "new file"
        if self.index_status == FileStatus::Untracked
            || self.worktree_status == FileStatus::Untracked
            || (self.index_status == FileStatus::Added
                && self.worktree_status == FileStatus::Unmodified)
        {
            return "??";
        }

        // Prefer index status when non-trivial (staged state).
        let kind = if self.index_status != FileStatus::Unmodified {
            self.index_status
        } else {
            self.worktree_status
        };

        match kind {
            FileStatus::Modified => "M ",
            FileStatus::Added => "A ",
            FileStatus::Deleted => "D ",
            FileStatus::Renamed => "R ",
            FileStatus::Copied => "C ",
            FileStatus::Unmerged => "U ",
            _ => "  ",
        }
    }
}

/// Index entry for `git update-index --cacheinfo`.
#[derive(Debug, Clone)]
pub struct IndexEntry {
    pub mode: String,
    pub hash: String,
    pub path: String,
}

/// Undo stack action.
pub enum UndoAction {
    /// Undo commit (git reset --soft HEAD~1).
    Commit,
    /// Undo stage (precise index restoration).
    ///
    /// Uses `git update-index --cacheinfo` instead of `git restore --staged`
    /// to safely restore partial staging of MM files.
    Stage {
        paths: Vec<String>,
        previous_index_entries: Vec<IndexEntry>,
    },
    /// Undo unstage (git add -- <paths>).
    Unstage { paths: Vec<String> },
    /// Undo stage-all (restore index tree).
    ///
    /// `tree_hash` holds the tree hash saved by `git write-tree`;
    /// undo restores it via `git read-tree`.
    StageAll { tree_hash: Option<String> },
}

impl UndoAction {
    pub fn describe_command(&self) -> String {
        match self {
            UndoAction::Commit => "git reset --soft HEAD~1".to_string(),
            UndoAction::Stage { paths, .. } => {
                format!("git update-index (restore {} file(s))", paths.len())
            }
            UndoAction::Unstage { paths } => {
                if paths.len() == 1 {
                    format!("git add -- {}", paths[0])
                } else {
                    format!("git add -- ({} files)", paths.len())
                }
            }
            UndoAction::StageAll { tree_hash } => {
                if let Some(hash) = tree_hash {
                    format!("git read-tree {}", &hash[..hash.len().min(7)])
                } else {
                    "git reset".to_string()
                }
            }
        }
    }

    pub fn to_destructive_op(&self) -> DestructiveOp {
        match self {
            UndoAction::Commit => DestructiveOp::UndoCommit,
            UndoAction::Stage { paths, .. } => DestructiveOp::UndoStage {
                paths: paths.clone(),
            },
            UndoAction::Unstage { paths } => DestructiveOp::UndoUnstage {
                paths: paths.clone(),
            },
            UndoAction::StageAll { tree_hash } => DestructiveOp::UndoStageAll {
                tree_hash: tree_hash.clone(),
            },
        }
    }
}

/// The git command a discard runs. Preview and execution both read this value.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum DiscardInvocation {
    /// `git clean -f -- <path>`. Deletes an untracked file.
    Clean { path: String },
    /// `git restore --staged --source=HEAD -- <path>`.
    RestoreStaged { path: String },
    /// `git restore -- <path>`.
    Restore { path: String },
}

impl DiscardInvocation {
    pub fn from_entry(entry: &GitStatusEntry) -> Self {
        let path = entry.path.clone();
        if entry.worktree_status == FileStatus::Untracked
            && entry.index_status == FileStatus::Untracked
        {
            Self::Clean { path }
        } else if entry.is_staged() && !entry.has_worktree_changes() {
            Self::RestoreStaged { path }
        } else {
            Self::Restore { path }
        }
    }

    pub fn path(&self) -> &str {
        match self {
            Self::Clean { path } | Self::RestoreStaged { path } | Self::Restore { path } => path,
        }
    }

    /// Argv for `git`, without the program name. One path is one argument.
    pub fn git_args(&self) -> Vec<String> {
        let path = self.path().to_string();
        match self {
            Self::Clean { .. } => vec!["clean".into(), "-f".into(), "--".into(), path],
            Self::RestoreStaged { .. } => vec![
                "restore".into(),
                "--staged".into(),
                "--source=HEAD".into(),
                "--".into(),
                path,
            ],
            Self::Restore { .. } => vec!["restore".into(), "--".into(), path],
        }
    }

    pub fn display_command(&self) -> String {
        let path = display_quote(self.path());
        match self {
            Self::Clean { .. } => format!("git clean -f -- {path}"),
            Self::RestoreStaged { .. } => {
                format!("git restore --staged --source=HEAD -- {path}")
            }
            Self::Restore { .. } => format!("git restore -- {path}"),
        }
    }

    /// gitfilm operation string. `None` when the vendored gitfilm cannot simulate it.
    pub fn gitfilm_op(&self) -> Option<String> {
        match self {
            Self::Restore { path } => gitfilm_quote(path).map(|quoted| format!("restore {quoted}")),
            Self::Clean { .. } | Self::RestoreStaged { .. } => None,
        }
    }
}

/// Quote one token the way gitfilm's `tokenize` keeps it whole.
///
/// gitfilm splits an operation string on unquoted spaces and has no escapes.
/// `None` means the path contains both quote characters, so no wrapping is safe.
fn gitfilm_quote(token: &str) -> Option<String> {
    let needs_quotes = token.contains([' ', '\t', '\'', '"']);
    if !needs_quotes {
        return Some(token.to_string());
    }
    if !token.contains('\'') {
        Some(format!("'{token}'"))
    } else if !token.contains('"') {
        Some(format!("\"{token}\""))
    } else {
        None
    }
}

fn display_quote(token: &str) -> String {
    gitfilm_quote(token).unwrap_or_else(|| token.to_string())
}

/// Structured destructive operation.
#[derive(Debug, Clone)]
pub enum DestructiveOp {
    Discard { invocation: DiscardInvocation },
    UndoStage { paths: Vec<String> },
    UndoUnstage { paths: Vec<String> },
    UndoStageAll { tree_hash: Option<String> },
    UndoCommit,
    ResetSoft { sha: String, head_offset: usize },
    ForcePush { branch: String },
}

impl DestructiveOp {
    /// Generate operation strings for gitfilm (one per element).
    pub fn to_gitfilm_args(&self) -> Option<Vec<String>> {
        match self {
            Self::Discard { invocation } => invocation.gitfilm_op().map(|op| vec![op]),
            Self::UndoStage { paths } => join_gitfilm_paths(paths)
                .map(|joined| vec![format!("reset --mixed HEAD -- {joined}")]),
            Self::UndoUnstage { paths } => paths
                .iter()
                .map(|path| gitfilm_quote(path).map(|quoted| format!("add {quoted}")))
                .collect(),
            Self::UndoStageAll { tree_hash } => {
                if let Some(hash) = tree_hash {
                    Some(vec![format!("reset --mixed {}", hash)])
                } else {
                    Some(vec!["reset".into()])
                }
            }
            Self::UndoCommit => Some(vec!["reset --soft HEAD~1".into()]),
            Self::ResetSoft { head_offset, .. } => {
                Some(vec![format!("reset --soft HEAD~{}", head_offset)])
            }
            Self::ForcePush { .. } => None,
        }
    }

    /// Text rows for the simple confirm. Discard uses warning, file, and command.
    pub fn simple_confirm_lines(&self) -> Vec<String> {
        match self {
            Self::Discard { invocation } => {
                let warning = match invocation {
                    DiscardInvocation::Clean { .. } => "Delete untracked file (y/n)",
                    DiscardInvocation::Restore { .. } => "Discard changes (y/n)",
                    DiscardInvocation::RestoreStaged { .. } => "Unstage (y/n)",
                };
                vec![
                    warning.to_string(),
                    display_quote(invocation.path()),
                    invocation.display_command(),
                ]
            }
            _ => vec![format!("{} (y/n)", self.display_command())],
        }
    }

    /// First line of the simple confirm.
    pub fn confirmation_label(&self) -> String {
        self.simple_confirm_lines()
            .into_iter()
            .next()
            .unwrap_or_default()
    }

    /// Human-readable command string for display.
    pub fn display_command(&self) -> String {
        match self {
            Self::Discard { invocation } => invocation.display_command(),
            Self::UndoStage { paths } => format!("git reset -- {}", join_display_paths(paths)),
            Self::UndoUnstage { paths } => format!("git add {}", join_display_paths(paths)),
            Self::UndoStageAll { tree_hash } => {
                if let Some(hash) = tree_hash {
                    format!("git read-tree {}", &hash[..hash.len().min(7)])
                } else {
                    "git reset".to_string()
                }
            }
            Self::UndoCommit => "git reset --soft HEAD~1".to_string(),
            Self::ResetSoft { sha, .. } => format!("git reset --soft {}", &sha[..sha.len().min(7)]),
            Self::ForcePush { branch } => format!("git push --force-with-lease origin {}", branch),
        }
    }
}

fn join_gitfilm_paths(paths: &[String]) -> Option<String> {
    paths
        .iter()
        .map(|path| gitfilm_quote(path))
        .collect::<Option<Vec<_>>>()
        .map(|quoted| quoted.join(" "))
}

fn join_display_paths(paths: &[String]) -> String {
    paths
        .iter()
        .map(|path| display_quote(path))
        .collect::<Vec<_>>()
        .join(" ")
}

/// UI model for gitfilm simulation results.
#[derive(Debug, Clone)]
pub struct SimulationPreview {
    pub before: crate::gitfilm::GitfilmAreaSnapshot,
    pub after: crate::gitfilm::GitfilmAreaSnapshot,
}

/// Confirmation modal content.
#[derive(Debug, Clone)]
pub enum SimulationResult {
    Success(SimulationPreview),
    /// Message-only confirmation without simulation (e.g. force push).
    Message(String),
}

/// Pending confirmation state for GitOps destructive operations.
#[derive(Debug, Clone)]
pub enum PendingGitOpsConfirm {
    /// Fallback when gitfilm is unavailable (legacy-compatible).
    Simple { op: DestructiveOp },
    /// gitfilm simulation in progress.
    Simulating { op: DestructiveOp, abort_id: u64 },
    /// Displaying simulation results (modal).
    Previewing {
        op: DestructiveOp,
        result: SimulationResult,
        scroll_offset: usize,
    },
}

/// GitOps left pane sub-focus.
#[derive(Debug, Clone, Copy, PartialEq, Default)]
pub enum LeftPaneFocus {
    #[default]
    Tree,
    Commits,
}

/// Commit history state (sub-struct of GitOpsState).
pub struct CommitLogState {
    pub commits: Vec<PrCommit>,
    pub selected: usize,
    pub scroll_offset: usize,
    pub diff_store: DiffCacheStore<String>,
    pub diff_scroll: DiffScrollState,
    pub diff_loading: bool,
    pub loading: bool,
    pub has_more: bool,
    pub page: u32,
    pub error: Option<String>,
    pub diff_error: Option<String>,
    pub pending_diff_sha: Option<String>,
    pub(crate) list_receiver: Option<mpsc::Receiver<Result<CommitListPage, String>>>,
    pub(crate) diff_receiver: Option<mpsc::Receiver<Result<(String, String), String>>>,
    pub initialized: bool,
}

impl Default for CommitLogState {
    fn default() -> Self {
        Self::new()
    }
}

impl CommitLogState {
    pub fn new() -> Self {
        Self {
            commits: Vec::new(),
            selected: 0,
            scroll_offset: 0,
            diff_store: DiffCacheStore::new(MAX_STORE_ENTRIES),
            diff_scroll: DiffScrollState::new(ScrollMode::Edge),
            diff_loading: false,
            loading: false,
            has_more: false,
            page: 0,
            error: None,
            diff_error: None,
            pending_diff_sha: None,
            list_receiver: None,
            diff_receiver: None,
            initialized: false,
        }
    }
}

/// Full state for the GitOps screen.
pub struct GitOpsState {
    pub entries: Vec<GitStatusEntry>,
    /// Tree view state (delegated to FileTreeState).
    pub tree: crate::app::file_tree::FileTreeState,
    pub diff_store: DiffCacheStore<String>,
    pub diff_scroll: DiffScrollState,
    /// Caller's AppState to restore on close.
    pub return_state: AppState,
    pub(crate) status_receiver: Option<mpsc::Receiver<Result<Vec<GitStatusEntry>, String>>>,
    /// Per-file on-demand diff patch receiver.
    pub(crate) diff_patch_receiver: Option<mpsc::Receiver<SingleFileDiffResult>>,
    /// Git operation result receiver (stage/unstage/discard/commit undo etc.).
    pub(crate) op_receiver: Option<mpsc::Receiver<Result<String, String>>>,
    /// Result of the last git operation, shown in the tree pane's footer.
    pub op_message: Option<Toast>,
    pub undo_stack: Vec<UndoAction>,
    pub pending_confirm: Option<PendingGitOpsConfirm>,
    /// Status-updated flag used to trigger prefetch.
    pub(crate) status_updated: bool,
    pub pushing: bool,
    /// Number of local commits ahead of the remote.
    pub ahead_count: u32,
    pub(crate) ahead_receiver: Option<mpsc::Receiver<u32>>,
    pub left_focus: LeftPaneFocus,
    /// Left sub-pane to return to from diff.
    pub left_return_focus: LeftPaneFocus,
    pub commit_log: CommitLogState,
    /// Cached gitfilm binary path (resolved once at init).
    pub gitfilm_path: Option<std::path::PathBuf>,
    pub(crate) simulate_receiver: Option<(
        u64,
        mpsc::Receiver<Result<crate::gitfilm::GitfilmSimOutput, String>>,
    )>,
}

/// Single row in the tree view.
#[derive(Debug, Clone)]
pub enum TreeRow {
    /// Directory row.
    Dir {
        path: String,
        depth: usize,
        expanded: bool,
    },
    /// File row.
    File { index: usize, depth: usize },
}

impl GitOpsState {
    pub fn new(entries: Vec<GitStatusEntry>) -> Self {
        Self {
            entries,
            tree: crate::app::file_tree::FileTreeState::new(),
            diff_store: DiffCacheStore::new(MAX_STORE_ENTRIES),
            diff_scroll: DiffScrollState::new(ScrollMode::Margin),
            return_state: AppState::FileList,
            status_receiver: None,
            diff_patch_receiver: None,
            op_receiver: None,
            op_message: None,
            undo_stack: Vec::new(),
            pending_confirm: None,
            pushing: false,
            ahead_count: 0,
            ahead_receiver: None,
            status_updated: false,
            left_focus: LeftPaneFocus::Tree,
            left_return_focus: LeftPaneFocus::Tree,
            commit_log: CommitLogState::new(),
            gitfilm_path: crate::gitfilm::extract_gitfilm(),
            simulate_receiver: None,
        }
    }

    /// Whether any staged files exist.
    pub fn has_staged_files(&self) -> bool {
        self.entries.iter().any(|e| e.is_staged())
    }

    /// Whether any unmerged files exist.
    pub fn has_unmerged_files(&self) -> bool {
        self.entries.iter().any(|e| e.unmerged)
    }

    /// Return the path of the currently selected entry.
    pub fn selected_path(&self) -> Option<&str> {
        self.tree
            .selected_file_index()
            .and_then(|idx| self.entries.get(idx).map(|e| e.path.as_str()))
    }
}

/// Receiver with origin issue_number tracking (stale response prevention)
pub(crate) type IssueReceiver<T> = Option<(u32, mpsc::Receiver<Result<T, String>>)>;

/// Focus target in the issue detail screen.
#[derive(Debug, Clone, Copy, PartialEq, Default)]
pub enum IssueDetailFocus {
    #[default]
    Body,
    LinkedPrs,
}

/// Full state for the Issue screen.
///
/// Held as `App.issue_state: Option<IssueState>`;
/// set to `None` on screen close to discard everything.
pub struct IssueState {
    // List
    pub issues: LoadState<Vec<IssueSummary>, GhFailure>,
    pub selected_issue: usize,
    pub issue_list_scroll_offset: usize,
    pub issue_list_has_more: bool,
    pub issue_list_state_filter: IssueStateFilter,
    pub issue_list_filter: Option<crate::filter::ListFilter>,
    // Detail
    pub issue_detail: LoadState<IssueDetail>,
    pub issue_detail_scroll_offset: usize,
    pub issue_detail_cache: Option<DiffCache>,
    pub selected_linked_pr: usize,
    pub detail_focus: IssueDetailFocus,
    pub issue_comments: Option<Vec<IssueComment>>,
    pub selected_issue_comment: usize,
    pub issue_comment_list_scroll_offset: usize,
    pub issue_comment_detail_mode: bool,
    pub issue_comment_detail_scroll: usize,
    // Comment submission
    pub(crate) issue_comment_submit_receiver:
        Option<(u32, mpsc::Receiver<Result<IssueComment, String>>)>,
    pub(crate) issue_comment_submitting: bool,
    // Linked PRs (managed separately from IssueDetail)
    pub linked_prs: LoadState<Vec<LinkedPr>>,
    // Receivers (track origin issue_number to prevent stale updates)
    pub(crate) issue_list_receiver: Option<mpsc::Receiver<Result<IssueListPage, GhFailure>>>,
    pub(crate) issue_detail_receiver: IssueReceiver<IssueDetail>,
    pub(crate) linked_prs_receiver: IssueReceiver<Vec<LinkedPr>>,
}

impl Default for IssueState {
    fn default() -> Self {
        Self::new()
    }
}

impl IssueState {
    pub fn new() -> Self {
        Self {
            issues: LoadState::NotLoaded,
            selected_issue: 0,
            issue_list_scroll_offset: 0,
            issue_list_has_more: false,
            issue_list_state_filter: IssueStateFilter::default(),
            issue_list_filter: None,
            issue_detail: LoadState::NotLoaded,
            issue_detail_scroll_offset: 0,
            issue_detail_cache: None,
            issue_comments: None,
            selected_issue_comment: 0,
            issue_comment_list_scroll_offset: 0,
            issue_comment_detail_mode: false,
            issue_comment_detail_scroll: 0,
            issue_comment_submit_receiver: None,
            issue_comment_submitting: false,
            selected_linked_pr: 0,
            detail_focus: IssueDetailFocus::default(),
            linked_prs: LoadState::NotLoaded,
            issue_list_receiver: None,
            issue_detail_receiver: None,
            linked_prs_receiver: None,
        }
    }
}

/// How many drafts the viewer's pending review holds, as the TUI last read it
/// (issue #169). The count is shown in the PR header.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum PendingDrafts {
    /// Not read yet, or the last read failed.
    #[default]
    Unknown,
    /// Read from GitHub. Zero when there is no pending review.
    Known(usize),
}

/// The two inline composers whose text joins the pending review.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum DraftKind {
    Comment,
    Suggestion,
}

/// The line an inline draft is written to. A kept body is found by this key, so
/// it only comes back on the same PR, line, side, and kind of composer.
/// `side` keeps a deleted-line draft (old file) from opening on the new-file
/// line that happens to use the same number.
#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub struct DraftAnchor {
    pub pr_number: u32,
    pub path: String,
    pub line: u32,
    pub side: crate::diff::DiffSide,
    pub start_line: Option<u32>,
    pub kind: DraftKind,
}

/// An inline add in flight. Its text is held until the result arrives, so that a
/// failed add can give the text back.
#[derive(Debug)]
pub struct PendingAdd {
    pub anchor: DraftAnchor,
    /// The text as typed, not the `suggestion` fence GitHub receives.
    pub body: String,
}

/// What one review-comment fetch returned for the diff.
#[derive(Debug)]
pub struct ReviewCommentsFetch {
    /// Published comments, the pending drafts (flagged), and review summary bodies.
    pub comments: Vec<crate::github::comment::ReviewComment>,
    pub pending_drafts: PendingDrafts,
}

/// Row window into the selected comment when that comment is taller than the
/// list pane. The renderer records the geometry each frame; the page keys read
/// it to scroll inside the comment before they move the selection.
#[derive(Debug, Default, Clone, Copy, PartialEq, Eq)]
pub struct TallItemScroll {
    /// Index of the list item this window belongs to.
    pub item: usize,
    /// First visible row of that item.
    pub offset: usize,
    /// Largest `offset` that still fills the window; 0 when the item fits.
    pub max_offset: usize,
    /// Rows of the item shown at once.
    pub page: usize,
}

impl TallItemScroll {
    /// Scroll inside the selected item. Returns `false` when there is nothing
    /// left to scroll in that direction, so the caller keeps its old behavior
    /// (move the selection).
    pub(crate) fn scroll(&mut self, selected: usize, down: bool, full_page: bool) -> bool {
        if self.item != selected || self.page == 0 {
            return false;
        }
        let step = if full_page {
            self.page
        } else {
            (self.page / 2).max(1)
        };
        if down && self.offset < self.max_offset {
            self.offset = (self.offset + step).min(self.max_offset);
            true
        } else if !down && self.offset > 0 {
            self.offset = self.offset.saturating_sub(step);
            true
        } else {
            false
        }
    }
}

#[derive(Default)]
pub struct CommentState {
    pub review_comments: Option<Vec<crate::github::comment::ReviewComment>>,
    pub comment_error: Option<String>,
    /// Local-only metadata (resolved state) keyed by comment id. Populated from
    /// the on-disk [`crate::cache::LocalReviewComment`] records when in local
    /// mode; empty otherwise.
    pub local_comment_meta: std::collections::HashMap<u64, crate::cache::LocalCommentMeta>,
    pub review_threads: Vec<CommentThread>,
    pub selected_thread: usize,
    pub expanded_thread: Option<usize>,
    pub expanded_selected: usize,
    pub expanded_selected_comment_id: Option<u64>,
    pub expanded_scroll_offset: usize,
    pub thread_scroll_offset: usize,
    pub selected_comment: usize,
    pub comment_list_scroll_offset: usize,
    /// Row window of the selected thread in the collapsed review list.
    pub list_item_scroll: TallItemScroll,
    /// Row window of the selected comment in an expanded thread.
    pub expanded_item_scroll: TallItemScroll,
    pub comments_loading: bool,
    pub file_comment_positions: Vec<CommentPosition>,
    pub file_comment_lines: std::collections::HashSet<usize>,
    pub file_comment_counts: std::collections::HashMap<String, usize>,
    pub comment_panel_open: bool,
    pub comment_panel_scroll: u16,
    pub comment_tab: CommentTab,
    pub discussion_comments: Option<Vec<crate::github::comment::DiscussionComment>>,
    pub discussion_error: Option<String>,
    pub selected_discussion_comment: usize,
    pub discussion_comment_list_scroll_offset: usize,
    pub discussion_comments_loading: bool,
    pub discussion_comment_detail_mode: bool,
    pub discussion_comment_detail_scroll: usize,
    /// Largest scroll that still fills the detail pane, as of the last render.
    /// `None` until the opened comment has been drawn.
    pub discussion_comment_detail_max_scroll: Option<usize>,
    pub(crate) comment_receiver: super::PrReceiver<Result<ReviewCommentsFetch, String>>,
    pub(crate) discussion_comment_receiver:
        super::PrReceiver<Result<Vec<crate::github::comment::DiscussionComment>, String>>,
    pub(crate) comment_submit_receiver: super::PrReceiver<crate::loader::CommentSubmitResult>,
    pub comment_submitting: bool,
    pub(crate) review_submit_receiver: super::PrReceiver<crate::loader::ReviewSubmitResult>,
    /// Result of the last comment or review action, shown in the footer.
    pub submission_result: Option<Toast>,
    pub(crate) pending_approve_body: Option<String>,
    pub selected_inline_comment: usize,
    /// The viewer's pending review as last read (issue #169).
    pub pending_drafts: PendingDrafts,
    /// Text of comments and suggestions that were not sent, by line. Kept by Esc
    /// and by a failed add, and restored when that line is opened again.
    pub saved_drafts: std::collections::HashMap<DraftAnchor, String>,
    /// The inline add in flight, if any.
    pub pending_add: Option<PendingAdd>,
}

impl CommentState {
    pub(crate) fn reset_threads(&mut self) {
        self.review_threads.clear();
        self.selected_thread = 0;
        self.expanded_thread = None;
        self.expanded_selected = 0;
        self.expanded_selected_comment_id = None;
        self.expanded_scroll_offset = 0;
        self.thread_scroll_offset = 0;
    }
}

#[derive(Default)]
pub struct PrListState {
    pub pr_list: LoadState<Vec<crate::github::PullRequestSummary>, GhFailure>,
    pub selected_pr: usize,
    pub pr_list_scroll_offset: usize,
    pub pr_list_has_more: bool,
    /// Cursor returned with the last page. The next scroll reads after it.
    pub(crate) pr_list_end_cursor: Option<String>,
    pub pr_list_state_filter: crate::github::PrStateFilter,
    pub pr_list_filter: Option<crate::filter::ListFilter>,
    pub(crate) pr_list_receiver:
        Option<tokio::sync::mpsc::Receiver<Result<crate::github::PrListPage, GhFailure>>>,
}

pub struct ChecksState {
    pub checks: Option<Vec<crate::github::CheckItem>>,
    pub selected_check: usize,
    pub checks_scroll_offset: usize,
    pub checks_loading: bool,
    pub checks_target_pr: Option<u32>,
    pub checks_return_state: AppState,
    pub ci_status: Option<crate::github::CiStatus>,
    pub(crate) checks_receiver: super::PrReceiver<Result<Vec<crate::github::CheckItem>, String>>,
    pub(crate) ci_status_receiver: Option<tokio::sync::mpsc::Receiver<crate::github::CiStatus>>,
}

impl Default for ChecksState {
    fn default() -> Self {
        Self {
            checks: None,
            selected_check: 0,
            checks_scroll_offset: 0,
            checks_loading: false,
            checks_target_pr: None,
            checks_return_state: AppState::FileList,
            ci_status: None,
            checks_receiver: None,
            ci_status_receiver: None,
        }
    }
}

/// Repository-wide symbol search result.
#[derive(Debug, Clone)]
pub struct RepoSymbolSearchResult {
    pub file_path: String,
    pub line_number: usize,
    pub repo_root: String,
}

/// Async update for repository-wide symbol search.
pub enum SymbolSearchUpdate {
    Found(RepoSymbolSearchResult),
    NotFound,
    Failed(String),
}

/// Repository-wide symbol search state.
pub enum SymbolSearchState {
    Idle,
    Searching {
        receiver: mpsc::Receiver<SymbolSearchUpdate>,
        origin_file_index: usize,
    },
    Ready(RepoSymbolSearchResult, usize),
}

impl SymbolSearchState {
    /// Whether a search is in progress.
    pub fn is_searching(&self) -> bool {
        matches!(self, Self::Searching { .. })
    }

    /// Generate a timestamped result for display in submission_result.
    pub fn take_ready(&mut self) -> Option<RepoSymbolSearchResult> {
        if matches!(self, Self::Ready(..)) {
            let old = std::mem::replace(self, Self::Idle);
            if let Self::Ready(result, _) = old {
                return Some(result);
            }
        }
        None
    }
}

/// Operates as an overlay without changing AppState, so shell commands work in any screen.
#[derive(Debug, Clone)]
pub struct ShellState {
    pub input: String,
    pub cursor: usize,
    pub phase: ShellPhase,
    pub scroll_offset: usize,
}

#[derive(Debug, Clone)]
pub enum ShellPhase {
    Input,
    Running,
    Cancelling,
    Done(ShellCommandResult),
}

#[derive(Debug, Clone)]
pub struct ShellCommandResult {
    pub command: String,
    pub stdout: String,
    pub stderr: String,
    pub exit_code: Option<i32>,
    /// Pre-built at Done transition to avoid re-computing on every render.
    pub cached_lines: Vec<CachedShellLine>,
    pub total_lines: usize,
}

#[derive(Debug, Clone)]
pub struct CachedShellLine {
    pub text: String,
    pub is_stderr: bool,
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn cockpit_menu_item_next_clamps_at_last() {
        assert_eq!(CockpitMenuItem::PrList.next(), CockpitMenuItem::IssueList);
        assert_eq!(
            CockpitMenuItem::IssueList.next(),
            CockpitMenuItem::LocalDiff
        );
        assert_eq!(CockpitMenuItem::LocalDiff.next(), CockpitMenuItem::GitOps);
        assert_eq!(CockpitMenuItem::GitOps.next(), CockpitMenuItem::RepoBrowse);
        assert_eq!(
            CockpitMenuItem::RepoBrowse.next(),
            CockpitMenuItem::RepoBrowse
        );
    }

    #[test]
    fn cockpit_menu_item_prev_clamps_at_first() {
        assert_eq!(CockpitMenuItem::RepoBrowse.prev(), CockpitMenuItem::GitOps);
        assert_eq!(CockpitMenuItem::GitOps.prev(), CockpitMenuItem::LocalDiff);
        assert_eq!(
            CockpitMenuItem::LocalDiff.prev(),
            CockpitMenuItem::IssueList
        );
        assert_eq!(CockpitMenuItem::IssueList.prev(), CockpitMenuItem::PrList);
        assert_eq!(CockpitMenuItem::PrList.prev(), CockpitMenuItem::PrList);
    }

    #[test]
    fn cockpit_menu_item_from_index_clamps_overflow() {
        assert_eq!(CockpitMenuItem::from_index(0), CockpitMenuItem::PrList);
        assert_eq!(CockpitMenuItem::from_index(3), CockpitMenuItem::GitOps);
        assert_eq!(CockpitMenuItem::from_index(4), CockpitMenuItem::RepoBrowse);
        assert_eq!(
            CockpitMenuItem::from_index(100),
            CockpitMenuItem::RepoBrowse
        );
    }

    #[test]
    fn cockpit_menu_item_requires_repo() {
        assert!(CockpitMenuItem::PrList.requires_repo());
        assert!(CockpitMenuItem::IssueList.requires_repo());
        assert!(!CockpitMenuItem::LocalDiff.requires_repo());
        assert!(!CockpitMenuItem::GitOps.requires_repo());
        assert!(!CockpitMenuItem::RepoBrowse.requires_repo());
    }

    #[test]
    fn cockpit_state_new_repo_available() {
        let state = CockpitState::new(true);
        assert!(state.repo_available);
        assert!(state.mentioned_issues_count.is_loading());
        assert!(state.review_prs_count.is_loading());
    }

    #[test]
    fn cockpit_state_new_repo_unavailable() {
        let state = CockpitState::new(false);
        assert!(!state.repo_available);
        assert!(!state.mentioned_issues_count.is_loading());
        assert!(!state.review_prs_count.is_loading());
    }

    #[test]
    fn cockpit_is_data_state_independent() {
        assert!(AppState::Cockpit.is_data_state_independent());
    }

    #[test]
    fn undo_unstage_gitfilm_args_are_one_quoted_add_per_path() {
        let op = DestructiveOp::UndoUnstage {
            paths: vec!["a.rs".to_string(), "my file.rs".to_string()],
        };
        assert_eq!(
            op.to_gitfilm_args(),
            Some(vec!["add a.rs".to_string(), "add 'my file.rs'".to_string()])
        );
    }

    #[test]
    fn undo_stage_gitfilm_args_quote_paths_inside_one_reset() {
        let op = DestructiveOp::UndoStage {
            paths: vec!["a.rs".to_string(), "my file.rs".to_string()],
        };
        assert_eq!(
            op.to_gitfilm_args(),
            Some(vec!["reset --mixed HEAD -- a.rs 'my file.rs'".to_string()])
        );
    }
}
