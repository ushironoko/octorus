use super::chrome::{pane_block, PaneTitle};
use super::common::{pending_comment_tag, render_rally_status_bar, wrap_text};
use super::theme::{Attention, Theme, SELECTION_MARKER_WIDTH};
use crate::app::{App, CommentTab, TallItemScroll};
use crate::github::comment::ReviewComment;
use crate::ui::hit::{HitMap, HitTarget, ListKind, PaneKind, TabGroup};
use ratatui::{
    layout::{Constraint, Direction, Layout, Margin, Rect},
    style::Style,
    text::{Line, Span},
    widgets::{
        Block, Borders, List, ListItem, ListState, Paragraph, Scrollbar, ScrollbarOrientation,
        ScrollbarState, Wrap,
    },
    Frame,
};
use std::collections::HashSet;

/// `path:R12`, `path:L10-12`, or `path` when the line is hidden. A missing
/// `side` is the new file, matching GitHub.
fn review_location(comment: &ReviewComment, show_line: bool) -> String {
    crate::app::format_review_location(comment, show_line)
}

/// Fit one list item into the pane.
///
/// ratatui's `List` draws nothing at all when the selected item is taller than
/// the pane, so a long review body used to leave the pane blank. An item that
/// does not fit is cut to the pane height instead. Its last row says what is
/// hidden. The selected item shows the window recorded in `window`, so the page
/// keys can scroll through it; any other tall item shows its top rows.
fn fit_item_to_pane<'a>(
    mut lines: Vec<Line<'a>>,
    viewport_rows: usize,
    item: usize,
    window: Option<&mut TallItemScroll>,
    theme: Theme,
) -> Vec<Line<'a>> {
    let total = lines.len();
    if total <= viewport_rows {
        if let Some(window) = window {
            *window = TallItemScroll {
                item,
                ..TallItemScroll::default()
            };
        }
        return lines;
    }
    if viewport_rows < 2 {
        lines.truncate(viewport_rows);
        return lines;
    }

    let page = viewport_rows - 1;
    let max_offset = total - page;
    match window {
        Some(window) => {
            let offset = if window.item == item {
                window.offset.min(max_offset)
            } else {
                0
            };
            *window = TallItemScroll {
                item,
                offset,
                max_offset,
                page,
            };
            let mut shown: Vec<Line<'a>> = lines.drain(offset..offset + page).collect();
            shown.push(Line::from(Span::styled(
                format!("  ↕ rows {}-{} of {}", offset + 1, offset + page, total),
                theme.muted.style(),
            )));
            shown
        }
        None => {
            lines.truncate(page);
            lines.push(Line::from(Span::styled(
                format!("  … {} more rows", total - page),
                theme.muted.style(),
            )));
            lines
        }
    }
}

fn register_comment_list_hits(
    hit_map: &mut HitMap,
    area: Rect,
    item_heights: &[usize],
    offset: usize,
) {
    let inner = Block::default().borders(Borders::ALL).inner(area);
    hit_map.push(
        inner,
        HitTarget::Pane {
            pane: PaneKind::List(ListKind::CommentList),
        },
    );

    let bottom = inner.y.saturating_add(inner.height);
    let mut y = inner.y;
    for (row, &item_height) in item_heights.iter().enumerate().skip(offset) {
        if y >= bottom {
            break;
        }

        let remaining_height = usize::from(bottom - y);
        if item_height > remaining_height {
            break;
        }
        let height = item_height as u16;
        hit_map.push(
            Rect {
                x: inner.x,
                y,
                width: inner.width,
                height,
            },
            HitTarget::ListRow {
                list: ListKind::CommentList,
                row,
                index: row,
            },
        );
        y = y.saturating_add(height);
    }
}

pub fn render(frame: &mut Frame, app: &mut App) {
    if app.is_local_mode() {
        render_local_comment_list(frame, app);
        return;
    }

    if app.cmt.discussion_comment_detail_mode {
        render_discussion_detail(frame, app);
        return;
    }

    let has_rally = app.has_background_rally();
    let constraints = if has_rally {
        vec![
            Constraint::Length(3),
            Constraint::Min(0),
            Constraint::Length(1),
            Constraint::Length(3),
        ]
    } else {
        vec![
            Constraint::Length(3),
            Constraint::Min(0),
            Constraint::Length(3),
        ]
    };

    let chunks = Layout::default()
        .direction(Direction::Vertical)
        .constraints(constraints)
        .split(frame.area());

    render_tab_header(frame, app, chunks[0]);
    register_comment_tab_hits(app, chunks[0]);

    match app.cmt.comment_tab {
        CommentTab::Review => render_review_comments(frame, app, chunks[1]),
        CommentTab::Discussion => render_discussion_comments(frame, app, chunks[1]),
    }

    if has_rally {
        render_rally_status_bar(frame, chunks[2], app);
    }

    let footer_chunk_idx = if has_rally { 3 } else { 2 };
    let help_text = super::footer::footer_hint_back(&app.config.keybindings);
    let footer_area = chunks[footer_chunk_idx];
    let width = footer_area.width.saturating_sub(2) as usize;
    let footer_line = super::footer::build_footer_line_fitted(app, &help_text, width);
    let footer = Paragraph::new(footer_line).block(Block::default().borders(Borders::ALL));
    frame.render_widget(footer, footer_area);
}

fn render_local_comment_list(frame: &mut Frame, app: &mut App) {
    let has_rally = app.has_background_rally();
    let constraints = if has_rally {
        vec![
            Constraint::Length(3),
            Constraint::Min(0),
            Constraint::Length(1),
            Constraint::Length(3),
        ]
    } else {
        vec![
            Constraint::Length(3),
            Constraint::Min(0),
            Constraint::Length(3),
        ]
    };

    let chunks = Layout::default()
        .direction(Direction::Vertical)
        .constraints(constraints)
        .split(frame.area());

    let count = app
        .cmt
        .review_comments
        .as_ref()
        .map(|c| c.len())
        .unwrap_or(0);
    let loading = if app.cmt.comments_loading {
        format!(" {}", app.spinner_char())
    } else {
        String::new()
    };
    let header = Paragraph::new(Line::from(vec![
        Span::raw(" "),
        Span::styled(
            format!("[Local Comments ({})]{}", count, loading),
            app.theme.warning.bold(),
        ),
    ]))
    .block(Block::default().borders(Borders::ALL).title("octorus"));
    frame.render_widget(header, chunks[0]);

    render_review_comments(frame, app, chunks[1]);

    if has_rally {
        render_rally_status_bar(frame, chunks[2], app);
    }

    let footer_chunk_idx = if has_rally { 3 } else { 2 };
    let help_text = super::footer::footer_hint_back(&app.config.keybindings);
    let footer_area = chunks[footer_chunk_idx];
    let width = footer_area.width.saturating_sub(2) as usize;
    let footer_line = super::footer::build_footer_line_fitted(app, &help_text, width);
    let footer = Paragraph::new(footer_line).block(super::footer::build_footer_block(app));
    frame.render_widget(footer, footer_area);
}

/// Generic comment list renderer.
///
/// Renders a list of comments with a loading/empty state, scrollbar, and stateful selection.
///
/// - `comments`: The list of comments to render (if loaded).
/// - `loading`: Whether comments are currently loading.
/// - `selected_index`: The index of the selected comment.
/// - `scroll_offset`: Mutable reference to the scroll offset (updated after render).
/// - `label`: Label for the comment type (e.g., "review comments", "discussion comments").
/// - `format_item`: Closure to format each comment into a `ListItem`.
#[allow(clippy::too_many_arguments)]
fn render_comment_list_generic<T, F>(
    frame: &mut Frame,
    area: Rect,
    comments: Option<&[T]>,
    loading: bool,
    selected_index: usize,
    scroll_offset: &mut usize,
    hit_map: &mut HitMap,
    label: &str,
    theme: Theme,
    attention: Attention,
    format_item: F,
) where
    F: Fn(&T, usize, bool, usize) -> ListItem<'static>,
{
    if loading && comments.is_none() {
        let loading_msg = Paragraph::new(format!("Loading {}...", label))
            .style(theme.warning.style())
            .block(Block::default().borders(Borders::ALL));
        frame.render_widget(loading_msg, area);
        register_comment_list_hits(hit_map, area, &[], 0);
        return;
    }

    let Some(items_data) = comments else {
        let empty = Paragraph::new(format!("No {}", label))
            .style(theme.muted.style())
            .block(Block::default().borders(Borders::ALL));
        frame.render_widget(empty, area);
        register_comment_list_hits(hit_map, area, &[], 0);
        return;
    };

    if items_data.is_empty() {
        let empty = Paragraph::new(format!("No {} found", label))
            .style(theme.muted.style())
            .block(Block::default().borders(Borders::ALL));
        frame.render_widget(empty, area);
        register_comment_list_hits(hit_map, area, &[], 0);
        return;
    }

    let available_width = area.width.saturating_sub(2 + SELECTION_MARKER_WIDTH as u16) as usize;
    let body_width = available_width.saturating_sub(4);

    let items: Vec<ListItem> = items_data
        .iter()
        .enumerate()
        .map(|(i, item)| {
            let is_selected = i == selected_index;
            format_item(item, i, is_selected, body_width)
        })
        .collect();
    let item_heights: Vec<usize> = items.iter().map(ListItem::height).collect();

    let mut list_state = ListState::default()
        .with_offset(*scroll_offset)
        .with_selected(Some(selected_index));

    let block = attention.frame(theme);
    let total_items = items_data.len();
    let viewport_rows = block.inner(area).height as usize;

    let list = attention.rows(theme).apply(List::new(items).block(block));
    frame.render_stateful_widget(list, area, &mut list_state);

    *scroll_offset = list_state.offset();
    register_comment_list_hits(hit_map, area, &item_heights, *scroll_offset);

    if item_heights.iter().sum::<usize>() > viewport_rows {
        let scrollbar = Scrollbar::new(ScrollbarOrientation::VerticalRight)
            .begin_symbol(Some("▲"))
            .end_symbol(Some("▼"));

        let mut scrollbar_state =
            ScrollbarState::new(total_items.saturating_sub(1)).position(selected_index);

        frame.render_stateful_widget(
            scrollbar,
            area.inner(Margin {
                vertical: 1,
                horizontal: 0,
            }),
            &mut scrollbar_state,
        );
    }
}

/// タブ見出しのクリック領域。ヘッダ行のラベル描画と同じ幅計算で位置を出す。
fn register_comment_tab_hits(app: &mut App, area: ratatui::layout::Rect) {
    use unicode_width::UnicodeWidthStr;
    let inner = Block::default().borders(Borders::ALL).inner(area);
    let review_count = app.cmt.review_threads.len();
    let discussion_count = app
        .cmt
        .discussion_comments
        .as_ref()
        .map(|c| c.len())
        .unwrap_or(0);
    let review_label = format!("[Review Threads ({})]", review_count);
    let discussion_label = format!("[Discussion ({})]", discussion_count);
    let review_width = review_label.width() as u16;
    let regions = [
        (inner.x.saturating_add(1), review_width, 0u16),
        (
            inner.x.saturating_add(1 + review_width + 2),
            discussion_label.width() as u16,
            1,
        ),
    ];
    for (x, width, index) in regions {
        app.hit_map.push(
            ratatui::layout::Rect {
                x,
                y: inner.y,
                width,
                height: 1,
            },
            HitTarget::Tab {
                group: TabGroup::CommentTabs,
                index: usize::from(index),
            },
        );
    }
}

fn render_tab_header(frame: &mut Frame, app: &App, area: ratatui::layout::Rect) {
    let review_count = app.cmt.review_threads.len();
    let discussion_count = app
        .cmt
        .discussion_comments
        .as_ref()
        .map(|c| c.len())
        .unwrap_or(0);

    let review_style = if app.cmt.comment_tab == CommentTab::Review {
        app.theme.warning.bold()
    } else {
        app.theme.muted.style()
    };

    let discussion_style = if app.cmt.comment_tab == CommentTab::Discussion {
        app.theme.warning.bold()
    } else {
        app.theme.muted.style()
    };

    let loading_indicator = |loading: bool| -> String {
        if loading {
            format!(" {}", app.spinner_char())
        } else {
            String::new()
        }
    };

    let header_line = Line::from(vec![
        Span::raw(" "),
        Span::styled(
            format!(
                "[Review Threads ({})]{}",
                review_count,
                loading_indicator(app.cmt.comments_loading)
            ),
            review_style,
        ),
        Span::raw("  "),
        Span::styled(
            format!(
                "[Discussion ({})]{}",
                discussion_count,
                loading_indicator(app.cmt.discussion_comments_loading)
            ),
            discussion_style,
        ),
    ]);

    let header =
        Paragraph::new(header_line).block(Block::default().borders(Borders::ALL).title("octorus"));
    frame.render_widget(header, area);
}

fn render_review_comments(frame: &mut Frame, app: &mut App, area: ratatui::layout::Rect) {
    let (outdated_ids, hidden_line_ids) = app.review_list_marks();
    if app.cmt.expanded_thread.is_some() {
        render_expanded_thread(frame, app, area, &outdated_ids, &hidden_line_ids);
        return;
    }

    use std::collections::HashSet;

    // Resolved-state badges only apply in local mode; ignore any stale meta
    // that might persist from a prior mode switch.
    let resolved_ids: HashSet<u64> = if app.is_local_mode() {
        app.cmt
            .local_comment_meta
            .iter()
            .filter(|(_, meta)| meta.is_resolved)
            .map(|(id, _)| *id)
            .collect()
    } else {
        HashSet::new()
    };

    let threads = &app.cmt.review_threads;
    let comments = app.cmt.review_comments.as_deref();

    if app.cmt.comments_loading && comments.is_none() {
        let loading_msg = Paragraph::new("Loading review comments...")
            .style(app.theme.warning.style())
            .block(Block::default().borders(Borders::ALL));
        frame.render_widget(loading_msg, area);
        return;
    }

    if threads.is_empty() {
        if app.cmt.comment_error.is_some() {
            let block = Block::default().borders(Borders::ALL);
            frame.render_widget(block, area);
            register_comment_list_hits(&mut app.hit_map, area, &[], 0);
            return;
        }
        let empty = Paragraph::new("No review comments found")
            .style(app.theme.muted.style())
            .block(Block::default().borders(Borders::ALL));
        frame.render_widget(empty, area);
        return;
    }

    let Some(ref all_comments) = app.cmt.review_comments else {
        return;
    };

    let theme = app.theme;
    let attention = app.sole_attention();
    render_review_thread_list_data_with_hits(
        frame,
        area,
        ReviewThreadListData {
            comments: all_comments,
            threads,
            visible_threads: None,
            selected: app.cmt.selected_thread,
            resolved_ids: &resolved_ids,
            outdated_ids: &outdated_ids,
            hidden_line_ids: &hidden_line_ids,
        },
        &mut app.cmt.thread_scroll_offset,
        Some(&mut app.hit_map),
        Some(&mut app.cmt.list_item_scroll),
        theme,
        attention,
    );
}

pub(crate) struct ReviewThreadListData<'a> {
    pub comments: &'a [crate::github::comment::ReviewComment],
    pub threads: &'a [crate::app::CommentThread],
    pub visible_threads: Option<&'a [usize]>,
    pub selected: usize,
    pub resolved_ids: &'a std::collections::HashSet<u64>,
    pub outdated_ids: &'a HashSet<u64>,
    pub hidden_line_ids: &'a HashSet<u64>,
}

pub(crate) fn render_review_thread_list_data(
    frame: &mut Frame,
    area: Rect,
    data: ReviewThreadListData<'_>,
    scroll_offset: &mut usize,
    theme: Theme,
    attention: Attention,
) {
    render_review_thread_list_data_with_hits(
        frame,
        area,
        data,
        scroll_offset,
        None,
        None,
        theme,
        attention,
    );
}

#[allow(clippy::too_many_arguments)]
fn render_review_thread_list_data_with_hits(
    frame: &mut Frame,
    area: Rect,
    data: ReviewThreadListData<'_>,
    scroll_offset: &mut usize,
    hit_map: Option<&mut HitMap>,
    mut item_scroll: Option<&mut TallItemScroll>,
    theme: Theme,
    attention: Attention,
) {
    let viewport_rows = Block::default().borders(Borders::ALL).inner(area).height as usize;
    let available_width = area.width.saturating_sub(2 + SELECTION_MARKER_WIDTH as u16) as usize;
    let body_width = available_width.saturating_sub(4);
    let total_items = data
        .visible_threads
        .map_or(data.threads.len(), <[usize]>::len);

    let items: Vec<ListItem> = (0..total_items)
        .filter_map(|i| {
            let thread_index = data.visible_threads.map_or(i, |indices| indices[i]);
            let thread = data.threads.get(thread_index)?;
            let comment = &data.comments[thread.root];
            let location = review_location(comment, !data.hidden_line_ids.contains(&comment.id));
            let resolved = data.resolved_ids.contains(&comment.id);

            let reply_count = thread.replies.len();
            let reply_info = if reply_count > 0 {
                format!(
                    "  ({} {})",
                    reply_count,
                    if reply_count == 1 { "reply" } else { "replies" }
                )
            } else {
                String::new()
            };

            let header_line = Line::from(vec![
                Span::styled(format!("@{}", comment.user.login), theme.info.style()),
                if resolved {
                    Span::raw(" ")
                } else {
                    Span::raw("")
                },
                if resolved {
                    Span::styled("[resolved]", theme.muted.style())
                } else {
                    Span::raw("")
                },
                pending_comment_tag(comment, theme),
                Span::raw(" on "),
                Span::styled(location, theme.success.style()),
                if data.outdated_ids.contains(&comment.id) {
                    Span::styled(" outdated", theme.muted.style())
                } else {
                    Span::raw("")
                },
                Span::styled(reply_info, theme.muted.style()),
            ]);

            let mut lines = vec![header_line];
            for body_line in comment.body.lines() {
                let wrapped = wrap_text(body_line, body_width);
                for wrapped_line in wrapped {
                    lines.push(Line::from(vec![Span::raw("  "), Span::raw(wrapped_line)]));
                }
            }
            lines.push(Line::from(""));

            let window = if i == data.selected {
                item_scroll.as_deref_mut()
            } else {
                None
            };
            Some(ListItem::new(fit_item_to_pane(
                lines,
                viewport_rows,
                i,
                window,
                theme,
            )))
        })
        .collect();
    let item_heights: Vec<usize> = items.iter().map(ListItem::height).collect();

    let mut list_state = ListState::default()
        .with_offset(*scroll_offset)
        .with_selected(Some(data.selected));

    let block = attention.frame(theme);
    let list = attention.rows(theme).apply(List::new(items).block(block));
    frame.render_stateful_widget(list, area, &mut list_state);

    *scroll_offset = list_state.offset();
    if let Some(hit_map) = hit_map {
        register_comment_list_hits(hit_map, area, &item_heights, *scroll_offset);
    }

    if item_heights.iter().sum::<usize>() > viewport_rows {
        let scrollbar = Scrollbar::new(ScrollbarOrientation::VerticalRight)
            .begin_symbol(Some("▲"))
            .end_symbol(Some("▼"));

        let mut scrollbar_state =
            ScrollbarState::new(total_items.saturating_sub(1)).position(data.selected);

        frame.render_stateful_widget(
            scrollbar,
            area.inner(Margin {
                vertical: 1,
                horizontal: 0,
            }),
            &mut scrollbar_state,
        );
    }
}

fn render_expanded_thread(
    frame: &mut Frame,
    app: &mut App,
    area: ratatui::layout::Rect,
    outdated_ids: &HashSet<u64>,
    hidden_line_ids: &HashSet<u64>,
) {
    use std::collections::HashSet;

    let theme = app.theme;
    let attention = app.sole_attention();

    let Some(thread_idx) = app.cmt.expanded_thread else {
        return;
    };
    let Some(thread) = app.cmt.review_threads.get(thread_idx) else {
        return;
    };
    let Some(ref all_comments) = app.cmt.review_comments else {
        return;
    };

    // Mirror the collapsed view: only display resolved-state badges in
    // local mode, and key them on each comment's id (so a resolved reply
    // is also flagged in the expanded conversation).
    let resolved_ids: HashSet<u64> = if app.is_local_mode() {
        app.cmt
            .local_comment_meta
            .iter()
            .filter(|(_, meta)| meta.is_resolved)
            .map(|(id, _)| *id)
            .collect()
    } else {
        HashSet::new()
    };

    render_review_thread_data_with_hits(
        frame,
        area,
        all_comments,
        thread,
        app.cmt.expanded_selected,
        &mut app.cmt.expanded_scroll_offset,
        &resolved_ids,
        outdated_ids,
        hidden_line_ids,
        Some(&mut app.hit_map),
        Some(&mut app.cmt.expanded_item_scroll),
        theme,
        attention,
    );
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn render_review_thread_data(
    frame: &mut Frame,
    area: Rect,
    all_comments: &[crate::github::comment::ReviewComment],
    thread: &crate::app::CommentThread,
    selected: usize,
    scroll_offset: &mut usize,
    resolved_ids: &std::collections::HashSet<u64>,
    outdated_ids: &HashSet<u64>,
    hidden_line_ids: &HashSet<u64>,
    theme: Theme,
    attention: Attention,
) {
    render_review_thread_data_with_hits(
        frame,
        area,
        all_comments,
        thread,
        selected,
        scroll_offset,
        resolved_ids,
        outdated_ids,
        hidden_line_ids,
        None,
        None,
        theme,
        attention,
    );
}

#[allow(clippy::too_many_arguments)]
fn render_review_thread_data_with_hits(
    frame: &mut Frame,
    area: Rect,
    all_comments: &[crate::github::comment::ReviewComment],
    thread: &crate::app::CommentThread,
    selected: usize,
    scroll_offset: &mut usize,
    resolved_ids: &std::collections::HashSet<u64>,
    outdated_ids: &HashSet<u64>,
    hidden_line_ids: &HashSet<u64>,
    hit_map: Option<&mut HitMap>,
    mut item_scroll: Option<&mut TallItemScroll>,
    theme: Theme,
    attention: Attention,
) {
    let viewport_rows = Block::default().borders(Borders::ALL).inner(area).height as usize;
    let available_width = area.width.saturating_sub(2 + SELECTION_MARKER_WIDTH as u16) as usize;
    let body_width = available_width.saturating_sub(6);

    // Build flat list: index 0 = root, 1..=N = replies
    let comment_indices: Vec<usize> = std::iter::once(thread.root)
        .chain(thread.replies.iter().copied())
        .collect();

    let items: Vec<ListItem> = comment_indices
        .iter()
        .enumerate()
        .map(|(i, &ci)| {
            let comment = &all_comments[ci];
            let is_root = i == 0;
            let resolved = resolved_ids.contains(&comment.id);
            let resolved_badge = if resolved {
                Span::styled(" [resolved]", theme.muted.style())
            } else {
                Span::raw("")
            };

            let header_line = if is_root {
                let location = review_location(comment, !hidden_line_ids.contains(&comment.id));
                Line::from(vec![
                    Span::styled(format!("@{}", comment.user.login), theme.info.style()),
                    resolved_badge,
                    pending_comment_tag(comment, theme),
                    Span::raw(" on "),
                    Span::styled(location, theme.success.style()),
                    if outdated_ids.contains(&comment.id) {
                        Span::styled(" outdated", theme.muted.style())
                    } else {
                        Span::raw("")
                    },
                ])
            } else {
                let date = comment
                    .created_at
                    .split('T')
                    .next()
                    .unwrap_or(&comment.created_at);
                Line::from(vec![
                    Span::styled("  ", Style::default()),
                    Span::styled(format!("@{}", comment.user.login), theme.info.style()),
                    resolved_badge,
                    pending_comment_tag(comment, theme),
                    Span::raw("  "),
                    Span::styled(date.to_string(), theme.muted.style()),
                ])
            };

            let indent = if is_root { "  " } else { "    " };
            let mut lines = vec![header_line];
            for body_line in comment.body.lines() {
                let wrapped = wrap_text(body_line, body_width);
                for wrapped_line in wrapped {
                    lines.push(Line::from(vec![Span::raw(indent), Span::raw(wrapped_line)]));
                }
            }
            lines.push(Line::from(""));

            let window = if i == selected {
                item_scroll.as_deref_mut()
            } else {
                None
            };
            ListItem::new(fit_item_to_pane(lines, viewport_rows, i, window, theme))
        })
        .collect();
    let item_heights: Vec<usize> = items.iter().map(ListItem::height).collect();

    let total_items = comment_indices.len();
    let root_comment = &all_comments[thread.root];
    let location = review_location(root_comment, !hidden_line_ids.contains(&root_comment.id));
    let title = format!(" {location} ({total_items} comments)");

    let mut list_state = ListState::default()
        .with_offset(*scroll_offset)
        .with_selected(Some(selected));

    let block = pane_block(
        theme,
        PaneTitle::Labeled {
            label: "Thread",
            detail: &title,
        },
        attention,
    );
    let list = attention.rows(theme).apply(List::new(items).block(block));
    frame.render_stateful_widget(list, area, &mut list_state);

    *scroll_offset = list_state.offset();
    if let Some(hit_map) = hit_map {
        register_comment_list_hits(hit_map, area, &item_heights, *scroll_offset);
    }

    if item_heights.iter().sum::<usize>() > viewport_rows {
        let scrollbar = Scrollbar::new(ScrollbarOrientation::VerticalRight)
            .begin_symbol(Some("▲"))
            .end_symbol(Some("▼"));

        let mut scrollbar_state =
            ScrollbarState::new(total_items.saturating_sub(1)).position(selected);

        frame.render_stateful_widget(
            scrollbar,
            area.inner(Margin {
                vertical: 1,
                horizontal: 0,
            }),
            &mut scrollbar_state,
        );
    }
}

fn render_discussion_comments(frame: &mut Frame, app: &mut App, area: ratatui::layout::Rect) {
    use crate::github::comment::DiscussionComment;

    let empty = app
        .cmt
        .discussion_comments
        .as_ref()
        .map(|comments| comments.is_empty())
        .unwrap_or(true);
    if empty && !app.cmt.discussion_comments_loading && app.cmt.discussion_error.is_some() {
        let block = Block::default().borders(Borders::ALL);
        frame.render_widget(block, area);
        return;
    }

    let theme = app.theme;
    let attention = app.sole_attention();
    render_comment_list_generic(
        frame,
        area,
        app.cmt.discussion_comments.as_deref(),
        app.cmt.discussion_comments_loading,
        app.cmt.selected_discussion_comment,
        &mut app.cmt.discussion_comment_list_scroll_offset,
        &mut app.hit_map,
        "discussion comments",
        theme,
        attention,
        |comment: &DiscussionComment, _i: usize, _is_selected: bool, body_width: usize| {
            let date = comment
                .created_at
                .split('T')
                .next()
                .unwrap_or(&comment.created_at);

            let header_line = Line::from(vec![
                Span::styled(format!("@{}", comment.user.login), theme.info.style()),
                Span::raw("  "),
                Span::styled(date.to_string(), theme.muted.style()),
            ]);

            let mut lines = vec![header_line];
            let mut line_count = 0;
            let max_preview_lines = 3;
            'outer: for body_line in comment.body.lines() {
                let wrapped = wrap_text(body_line, body_width);
                for wrapped_line in wrapped {
                    if line_count >= max_preview_lines {
                        lines.push(Line::from(vec![
                            Span::raw("  "),
                            Span::styled("...", theme.muted.style()),
                        ]));
                        break 'outer;
                    }
                    lines.push(Line::from(vec![Span::raw("  "), Span::raw(wrapped_line)]));
                    line_count += 1;
                }
            }
            lines.push(Line::from(""));

            ListItem::new(lines)
        },
    );
}

fn render_discussion_detail(frame: &mut Frame, app: &mut App) {
    let Some(ref comments) = app.cmt.discussion_comments else {
        return;
    };
    let Some(comment) = comments.get(app.cmt.selected_discussion_comment) else {
        return;
    };

    let has_rally = app.has_background_rally();
    let constraints = if has_rally {
        vec![
            Constraint::Length(3),
            Constraint::Min(0),
            Constraint::Length(1),
            Constraint::Length(3),
        ]
    } else {
        vec![
            Constraint::Length(3),
            Constraint::Min(0),
            Constraint::Length(3),
        ]
    };

    let chunks = Layout::default()
        .direction(Direction::Vertical)
        .constraints(constraints)
        .split(frame.area());

    let date = comment
        .created_at
        .split('T')
        .next()
        .unwrap_or(&comment.created_at);
    let header = Paragraph::new(Line::from(vec![
        Span::styled(format!("@{}", comment.user.login), app.theme.info.style()),
        Span::raw("  "),
        Span::styled(date.to_string(), app.theme.muted.style()),
    ]))
    .block(
        Block::default()
            .borders(Borders::ALL)
            .title("Comment Detail"),
    );
    frame.render_widget(header, chunks[0]);

    // Scroll by wrapped row: the position is a row of the wrapped body, and it
    // stops at the last row that still fills the pane.
    let content_height = chunks[1].height.saturating_sub(2) as usize;
    let content_width = chunks[1].width.saturating_sub(2);
    let body_lines: Vec<Line> = comment
        .body
        .lines()
        .map(|line| Line::from(line.to_string()))
        .collect();
    let body = Paragraph::new(body_lines).wrap(Wrap { trim: false });
    let total_rows = body.line_count(content_width.max(1));
    let max_scroll = total_rows.saturating_sub(content_height);
    let scroll = app.cmt.discussion_comment_detail_scroll.min(max_scroll);
    app.cmt.discussion_comment_detail_scroll = scroll;
    app.cmt.discussion_comment_detail_max_scroll = Some(max_scroll);

    let scroll_info = if total_rows > content_height {
        format!(" ({}/{})", scroll + 1, max_scroll + 1)
    } else {
        String::new()
    };

    let content = body
        .scroll((u16::try_from(scroll).unwrap_or(u16::MAX), 0))
        .block(
            Block::default()
                .borders(Borders::ALL)
                .title(format!("Content{}", scroll_info)),
        )
        .wrap(Wrap { trim: false });
    frame.render_widget(content, chunks[1]);

    if has_rally {
        render_rally_status_bar(frame, chunks[2], app);
    }

    let footer_chunk_idx = if has_rally { 3 } else { 2 };
    let footer = Paragraph::new("j/k/↑↓: scroll | Ctrl+d/u: page | Enter/Esc: back to list")
        .block(Block::default().borders(Borders::ALL));
    frame.render_widget(footer, chunks[footer_chunk_idx]);
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::app::App;
    use crate::config::ThemeColors;
    use crate::github::comment::{
        CommentPublication, DiscussionComment, ReviewComment, ReviewCommentLocation,
    };
    use crate::github::User;
    use crate::ui::test_buffer::{
        cells_of, no_color_theme, theme_with, CUSTOM_INFO, CUSTOM_MUTED, CUSTOM_SUCCESS,
        CUSTOM_WARNING,
    };
    use insta::assert_snapshot;
    use ratatui::backend::TestBackend;
    use ratatui::style::{Color, Modifier};
    use ratatui::Terminal;

    fn render_full(app: &mut App) -> String {
        let backend = TestBackend::new(100, 24);
        let mut terminal = Terminal::new(backend).unwrap();
        terminal
            .draw(|frame| {
                render(frame, app);
            })
            .unwrap();
        let buf = terminal.backend().buffer();
        let mut lines = Vec::new();
        for y in 0..24u16 {
            let mut line = String::new();
            for x in 0..100u16 {
                let cell = &buf[(x, y)];
                line.push_str(cell.symbol());
            }
            lines.push(line.trim_end().to_string());
        }
        lines.join("\n")
    }

    #[test]
    fn test_no_review_comments() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = None;

        assert_snapshot!(render_full(&mut app), @"
        ┌octorus───────────────────────────────────────────────────────────────────────────────────────────┐
        │ [Review Threads (0)]  [Discussion (0)]                                                           │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │No review comments found                                                                          │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │? Help | ! Shell | q/Esc Back                                                                     │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ");
    }

    #[test]
    fn a_failed_comment_fetch_leaves_the_pane_blank() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(vec![]);
        app.cmt.comment_error = Some("comments failed".to_string());
        let text = render_full(&mut app);
        assert!(!text.contains("No review comments found"), "{text}");
        assert!(text.contains("✕ Couldn't load comments"), "{text}");
        assert!(text.contains("comments failed"), "{text}");
        assert!(text.contains("r: retry"), "{text}");
        assert!(text.contains("Back"), "{text}");
    }

    #[test]
    fn test_empty_review_comments() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(vec![]);

        assert_snapshot!(render_full(&mut app), @"
        ┌octorus───────────────────────────────────────────────────────────────────────────────────────────┐
        │ [Review Threads (0)]  [Discussion (0)]                                                           │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │No review comments found                                                                          │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │? Help | ! Shell | q/Esc Back                                                                     │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ");
    }

    fn review_thread_app() -> App {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(vec![ReviewComment {
            id: 1,
            path: "src/main.rs".to_string(),
            line: Some(10),
            start_line: None,
            body: "This looks good.".to_string(),
            user: User {
                login: "reviewer1".to_string(),
            },
            created_at: "2025-01-01T00:00:00Z".to_string(),
            in_reply_to_id: None,
            location: Default::default(),
        }]);
        app.build_review_threads();
        app
    }

    fn render_buf(app: &mut App) -> ratatui::buffer::Buffer {
        let backend = TestBackend::new(100, 24);
        let mut terminal = Terminal::new(backend).unwrap();
        terminal
            .draw(|frame| {
                render(frame, app);
            })
            .unwrap();
        terminal.backend().buffer().clone()
    }

    #[test]
    fn comment_list_author_location_and_tabs_take_theme_colors() {
        let mut app = review_thread_app();
        app.theme = theme_with(ThemeColors {
            warning: Some(CUSTOM_WARNING),
            info: Some(CUSTOM_INFO),
            success: Some(CUSTOM_SUCCESS),
            muted: Some(CUSTOM_MUTED),
            ..ThemeColors::default()
        });
        let buf = render_buf(&mut app);
        let tab = cells_of(&buf, "[Review Threads (1)]").expect("selected tab");
        assert!(
            tab.iter()
                .all(|cell| cell.fg == CUSTOM_WARNING && cell.modifier.contains(Modifier::BOLD)),
            "{tab:?}"
        );
        let idle = cells_of(&buf, "[Discussion (0)]").expect("idle tab");
        assert!(idle.iter().all(|cell| cell.fg == CUSTOM_MUTED), "{idle:?}");
        let author = cells_of(&buf, "@reviewer1").expect("author");
        assert!(
            author.iter().all(|cell| cell.fg == CUSTOM_INFO),
            "{author:?}"
        );
        let location = cells_of(&buf, "src/main.rs:R10").expect("location");
        assert!(
            location.iter().all(|cell| cell.fg == CUSTOM_SUCCESS),
            "{location:?}"
        );
    }

    #[test]
    fn comment_list_colors_drop_under_no_color_and_keep_the_text() {
        let mut app = review_thread_app();
        app.theme = no_color_theme();
        let buf = render_buf(&mut app);
        let tab = cells_of(&buf, "[Review Threads (1)]").expect("selected tab");
        assert!(
            tab.iter()
                .all(|cell| cell.fg == Color::Reset && cell.modifier.contains(Modifier::BOLD)),
            "{tab:?}"
        );
        let author = cells_of(&buf, "@reviewer1").expect("author");
        assert!(
            author.iter().all(|cell| cell.fg == Color::Reset),
            "{author:?}"
        );
        let location = cells_of(&buf, "src/main.rs:R10").expect("location");
        assert!(
            location
                .iter()
                .all(|cell| cell.fg == Color::Reset && cell.symbol() != " "),
            "{location:?}"
        );
    }

    #[test]
    fn test_with_review_comments() {
        let mut app = review_thread_app();
        assert_snapshot!(render_full(&mut app), @"
        ┌octorus───────────────────────────────────────────────────────────────────────────────────────────┐
        │ [Review Threads (1)]  [Discussion (0)]                                                           │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
        ┃▌ @reviewer1 on src/main.rs:R10                                                                   ┃
        ┃    This looks good.                                                                              ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │? Help | ! Shell | q/Esc Back                                                                     │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ");
    }

    #[test]
    fn test_no_discussion_comments() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Discussion;
        app.cmt.discussion_comments = None;

        assert_snapshot!(render_full(&mut app), @"
        ┌octorus───────────────────────────────────────────────────────────────────────────────────────────┐
        │ [Review Threads (0)]  [Discussion (0)]                                                           │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │No discussion comments                                                                            │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │? Help | ! Shell | q/Esc Back                                                                     │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ");
    }

    #[test]
    fn test_with_discussion_comments() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Discussion;
        app.cmt.discussion_comments = Some(vec![DiscussionComment {
            id: 100,
            body: "Thanks for the fix!".to_string(),
            user: User {
                login: "commenter".to_string(),
            },
            created_at: "2025-03-01T12:00:00Z".to_string(),
        }]);

        assert_snapshot!(render_full(&mut app), @"
        ┌octorus───────────────────────────────────────────────────────────────────────────────────────────┐
        │ [Review Threads (0)]  [Discussion (1)]                                                           │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
        ┃▌ @commenter  2025-03-01                                                                          ┃
        ┃    Thanks for the fix!                                                                           ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │? Help | ! Shell | q/Esc Back                                                                     │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ");
    }

    #[test]
    fn test_local_comment_list_rendering() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.set_local_mode(true);
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(vec![
            ReviewComment {
                id: 1,
                path: "src/main.rs".to_string(),
                line: Some(10),
                start_line: None,
                body: "Fix this variable naming".to_string(),
                user: User {
                    login: "dacuna".to_string(),
                },
                created_at: "2026-03-25T02:00:00+00:00".to_string(),
                in_reply_to_id: None,
                location: Default::default(),
            },
            ReviewComment {
                id: 2,
                path: "src/lib.rs".to_string(),
                line: Some(42),
                start_line: None,
                body: "Consider error handling".to_string(),
                user: User {
                    login: "dacuna".to_string(),
                },
                created_at: "2026-03-25T03:00:00+00:00".to_string(),
                in_reply_to_id: None,
                location: Default::default(),
            },
        ]);
        app.cmt.local_comment_meta.insert(
            2,
            crate::cache::LocalCommentMeta {
                is_resolved: true,
                resolved_at: Some("2026-03-25T04:00:00+00:00".to_string()),
            },
        );
        app.build_review_threads();

        assert_snapshot!(render_full(&mut app), @"
        ┌octorus───────────────────────────────────────────────────────────────────────────────────────────┐
        │ [Local Comments (2)]                                                                             │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
        ┃▌ @dacuna on src/main.rs:R10                                                                      ┃
        ┃    Fix this variable naming                                                                      ┃
        ┃                                                                                                  ┃
        ┃  @dacuna [resolved] on src/lib.rs:R42                                                            ┃
        ┃    Consider error handling                                                                       ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │? Help | ! Shell | q/Esc Back                                                                     │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ");
    }

    #[test]
    fn test_local_comment_list_empty() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.set_local_mode(true);
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(vec![]);
        app.build_review_threads();

        assert_snapshot!(render_full(&mut app), @"
        ┌octorus───────────────────────────────────────────────────────────────────────────────────────────┐
        │ [Local Comments (0)]                                                                             │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │No review comments found                                                                          │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        │                                                                                                  │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │? Help | ! Shell | q/Esc Back                                                                     │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ");
    }

    #[test]
    fn test_build_review_threads_groups_replies() {
        let mut app = App::new_for_test();
        app.cmt.review_comments = Some(vec![
            ReviewComment {
                id: 100,
                path: "src/main.rs".to_string(),
                line: Some(10),
                start_line: None,
                body: "Root comment".to_string(),
                user: User {
                    login: "alice".to_string(),
                },
                created_at: "2025-01-01T00:00:00Z".to_string(),
                in_reply_to_id: None,
                location: Default::default(),
            },
            ReviewComment {
                id: 101,
                path: "src/main.rs".to_string(),
                line: Some(10),
                start_line: None,
                body: "First reply".to_string(),
                user: User {
                    login: "bob".to_string(),
                },
                created_at: "2025-01-01T01:00:00Z".to_string(),
                in_reply_to_id: Some(100),
                location: Default::default(),
            },
            ReviewComment {
                id: 102,
                path: "src/main.rs".to_string(),
                line: Some(10),
                start_line: None,
                body: "Second reply".to_string(),
                user: User {
                    login: "carol".to_string(),
                },
                created_at: "2025-01-01T02:00:00Z".to_string(),
                in_reply_to_id: Some(100),
                location: Default::default(),
            },
            ReviewComment {
                id: 200,
                path: "src/lib.rs".to_string(),
                line: Some(5),
                start_line: None,
                body: "Independent thread".to_string(),
                user: User {
                    login: "dave".to_string(),
                },
                created_at: "2025-01-01T03:00:00Z".to_string(),
                in_reply_to_id: None,
                location: Default::default(),
            },
        ]);
        app.build_review_threads();

        assert_eq!(app.cmt.review_threads.len(), 2);

        let t0 = &app.cmt.review_threads[0];
        assert_eq!(t0.root, 0);
        assert_eq!(t0.replies, vec![1, 2]);

        let t1 = &app.cmt.review_threads[1];
        assert_eq!(t1.root, 3);
        assert!(t1.replies.is_empty());
    }

    #[test]
    fn test_threaded_review_comments_rendering() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(vec![
            ReviewComment {
                id: 100,
                path: "src/main.rs".to_string(),
                line: Some(10),
                start_line: None,
                body: "Needs refactoring".to_string(),
                user: User {
                    login: "alice".to_string(),
                },
                created_at: "2025-01-01T00:00:00Z".to_string(),
                in_reply_to_id: None,
                location: Default::default(),
            },
            ReviewComment {
                id: 101,
                path: "src/main.rs".to_string(),
                line: Some(10),
                start_line: None,
                body: "Agreed".to_string(),
                user: User {
                    login: "bob".to_string(),
                },
                created_at: "2025-01-01T01:00:00Z".to_string(),
                in_reply_to_id: Some(100),
                location: Default::default(),
            },
        ]);
        app.build_review_threads();

        assert_snapshot!(render_full(&mut app), @"
        ┌octorus───────────────────────────────────────────────────────────────────────────────────────────┐
        │ [Review Threads (1)]  [Discussion (0)]                                                           │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
        ┃▌ @alice on src/main.rs:R10  (1 reply)                                                            ┃
        ┃    Needs refactoring                                                                             ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │? Help | ! Shell | q/Esc Back                                                                     │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ");
    }

    #[test]
    fn test_expanded_thread_rendering() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(vec![
            ReviewComment {
                id: 100,
                path: "src/main.rs".to_string(),
                line: Some(10),
                start_line: None,
                body: "Needs refactoring".to_string(),
                user: User {
                    login: "alice".to_string(),
                },
                created_at: "2025-01-01T00:00:00Z".to_string(),
                in_reply_to_id: None,
                location: Default::default(),
            },
            ReviewComment {
                id: 101,
                path: "src/main.rs".to_string(),
                line: Some(10),
                start_line: None,
                body: "Agreed, will fix".to_string(),
                user: User {
                    login: "bob".to_string(),
                },
                created_at: "2025-01-02T00:00:00Z".to_string(),
                in_reply_to_id: Some(100),
                location: Default::default(),
            },
            ReviewComment {
                id: 102,
                path: "src/main.rs".to_string(),
                line: Some(10),
                start_line: None,
                body: "Done in latest push".to_string(),
                user: User {
                    login: "alice".to_string(),
                },
                created_at: "2025-01-03T00:00:00Z".to_string(),
                in_reply_to_id: Some(100),
                location: Default::default(),
            },
        ]);
        app.build_review_threads();
        app.cmt.expanded_thread = Some(0);
        app.cmt.expanded_selected = 0;

        assert_snapshot!(render_full(&mut app), @"
        ┌octorus───────────────────────────────────────────────────────────────────────────────────────────┐
        │ [Review Threads (1)]  [Discussion (0)]                                                           │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ┏▶ THREAD  src/main.rs:R10 (3 comments)━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
        ┃▌ @alice on src/main.rs:R10                                                                       ┃
        ┃    Needs refactoring                                                                             ┃
        ┃                                                                                                  ┃
        ┃    @bob  2025-01-02                                                                              ┃
        ┃      Agreed, will fix                                                                            ┃
        ┃                                                                                                  ┃
        ┃    @alice  2025-01-03                                                                            ┃
        ┃      Done in latest push                                                                         ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┃                                                                                                  ┃
        ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
        ┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
        │? Help | ! Shell | q/Esc Back                                                                     │
        └──────────────────────────────────────────────────────────────────────────────────────────────────┘
        ");
    }

    /// In local mode, the expanded conversation view must surface the
    /// `[resolved]` badge on each comment whose meta is resolved — both
    /// roots and replies. The collapsed view only shows the root, so
    /// without this the user has no way to see that an individual reply
    /// has been resolved.
    #[test]
    fn test_expanded_thread_renders_resolved_on_root_and_reply() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.set_local_mode(true);
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(vec![
            ReviewComment {
                id: 400,
                path: "src/main.rs".to_string(),
                line: Some(40),
                start_line: None,
                body: "root".to_string(),
                user: User {
                    login: "alice".to_string(),
                },
                created_at: "2025-01-01T00:00:00Z".to_string(),
                in_reply_to_id: None,
                location: Default::default(),
            },
            ReviewComment {
                id: 401,
                path: "src/main.rs".to_string(),
                line: Some(40),
                start_line: None,
                body: "reply-resolved".to_string(),
                user: User {
                    login: "bob".to_string(),
                },
                created_at: "2025-01-01T01:00:00Z".to_string(),
                in_reply_to_id: Some(400),
                location: Default::default(),
            },
            ReviewComment {
                id: 402,
                path: "src/main.rs".to_string(),
                line: Some(40),
                start_line: None,
                body: "reply-open".to_string(),
                user: User {
                    login: "carol".to_string(),
                },
                created_at: "2025-01-01T02:00:00Z".to_string(),
                in_reply_to_id: Some(400),
                location: Default::default(),
            },
        ]);
        // Root resolved, first reply resolved, second reply open.
        for id in [400, 401] {
            app.cmt.local_comment_meta.insert(
                id,
                crate::cache::LocalCommentMeta {
                    is_resolved: true,
                    resolved_at: Some("2025-01-02T00:00:00Z".to_string()),
                },
            );
        }
        app.build_review_threads();
        app.cmt.expanded_thread = Some(0);
        app.cmt.expanded_selected = 0;

        let rendered = render_full(&mut app);
        assert!(
            rendered.contains("@alice [resolved] on src/main.rs:R40"),
            "expanded root must show [resolved]:\n{rendered}"
        );
        assert!(
            rendered.contains("@bob [resolved]"),
            "expanded resolved reply must show [resolved]:\n{rendered}"
        );
        assert!(
            !rendered.contains("@carol [resolved]"),
            "open reply must not show [resolved]:\n{rendered}"
        );
    }

    /// A thread whose root is resolved should show `[resolved]` in the
    /// collapsed view; a thread whose only resolved comment is a *reply*
    /// must not — the badge is keyed on the root's id, not any reply's.
    #[test]
    fn test_threaded_review_resolved_keyed_on_root() {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.set_local_mode(true);
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(vec![
            ReviewComment {
                id: 200,
                path: "src/main.rs".to_string(),
                line: Some(20),
                start_line: None,
                body: "Root resolved".to_string(),
                user: User {
                    login: "alice".to_string(),
                },
                created_at: "2025-01-01T00:00:00Z".to_string(),
                in_reply_to_id: None,
                location: Default::default(),
            },
            ReviewComment {
                id: 300,
                path: "src/main.rs".to_string(),
                line: Some(30),
                start_line: None,
                body: "Root unresolved".to_string(),
                user: User {
                    login: "alice".to_string(),
                },
                created_at: "2025-01-01T01:00:00Z".to_string(),
                in_reply_to_id: None,
                location: Default::default(),
            },
            ReviewComment {
                id: 301,
                path: "src/main.rs".to_string(),
                line: Some(30),
                start_line: None,
                body: "Reply resolved".to_string(),
                user: User {
                    login: "bob".to_string(),
                },
                created_at: "2025-01-01T02:00:00Z".to_string(),
                in_reply_to_id: Some(300),
                location: Default::default(),
            },
        ]);
        // Root of thread 1 is resolved; only the reply of thread 2 is resolved.
        app.cmt.local_comment_meta.insert(
            200,
            crate::cache::LocalCommentMeta {
                is_resolved: true,
                resolved_at: Some("2025-01-02T00:00:00Z".to_string()),
            },
        );
        app.cmt.local_comment_meta.insert(
            301,
            crate::cache::LocalCommentMeta {
                is_resolved: true,
                resolved_at: Some("2025-01-02T00:00:00Z".to_string()),
            },
        );
        app.build_review_threads();

        let rendered = render_full(&mut app);
        assert!(
            rendered.contains("@alice [resolved] on src/main.rs:R20"),
            "thread with resolved root should display [resolved] badge:\n{rendered}"
        );
        assert!(
            !rendered.contains("@alice [resolved] on src/main.rs:R30"),
            "thread whose only resolved comment is a reply must not display [resolved] on the root:\n{rendered}"
        );
    }

    /// A review comment on `src/main.rs` line 10, published or a draft.
    fn thread_comment(
        id: u64,
        login: &str,
        created_at: &str,
        in_reply_to_id: Option<u64>,
        publication: CommentPublication,
    ) -> ReviewComment {
        ReviewComment {
            id,
            path: "src/main.rs".to_string(),
            line: Some(10),
            start_line: None,
            body: format!("comment {id}"),
            user: User {
                login: login.to_string(),
            },
            created_at: created_at.to_string(),
            in_reply_to_id,
            location: ReviewCommentLocation {
                publication,
                ..Default::default()
            },
        }
    }

    /// The Comments tab, with `comments` grouped into review threads.
    fn review_threads_app(comments: Vec<ReviewComment>) -> App {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Review;
        app.cmt.review_comments = Some(comments);
        app.build_review_threads();
        app
    }

    /// A thread whose body runs to `lines` rows, so its item is tall.
    fn tall_thread(id: u64, lines: usize) -> ReviewComment {
        let mut comment = thread_comment(
            id,
            "alice",
            "2026-11-10T00:00:00Z",
            None,
            CommentPublication::Published,
        );
        comment.body = (1..=lines)
            .map(|line| format!("line {line}"))
            .collect::<Vec<_>>()
            .join("\n");
        comment
    }

    /// Items here take several rows each, so the scrollbar follows the rows
    /// the threads take, not the thread count. Two short threads fit the
    /// pane, so the scrollbar stays off even though there is more than one.
    #[test]
    fn a_comment_list_whose_threads_fit_draws_no_scrollbar() {
        let mut app = review_threads_app(vec![tall_thread(100, 2), tall_thread(101, 2)]);

        let text = render_full(&mut app);

        assert!(!text.contains('▲'), "{text}");
    }

    #[test]
    fn a_comment_list_whose_tall_threads_overflow_keeps_its_scrollbar() {
        let mut app = review_threads_app((100..104).map(|id| tall_thread(id, 6)).collect());

        let text = render_full(&mut app);

        assert!(text.contains('▲'), "{text}");
    }

    #[test]
    fn a_draft_thread_header_carries_the_pending_review_tag() {
        let mut app = review_threads_app(vec![thread_comment(
            100,
            "alice",
            "2026-11-10T00:00:00Z",
            None,
            CommentPublication::PendingDraft,
        )]);

        let text = render_full(&mut app);

        assert!(
            text.contains("@alice · pending review on src/main.rs:R10"),
            "{text}"
        );
    }

    #[test]
    fn a_published_thread_header_has_no_tag() {
        let mut app = review_threads_app(vec![thread_comment(
            100,
            "alice",
            "2025-01-01T00:00:00Z",
            None,
            CommentPublication::Published,
        )]);

        let text = render_full(&mut app);

        assert!(text.contains("@alice on src/main.rs:R10"), "{text}");
        assert!(!text.contains("pending review"), "{text}");
    }

    /// The expanded thread gives each comment its own header. A draft reply is
    /// tagged too: GitHub can hold a reply in the pending review.
    #[test]
    fn expanded_thread_tags_each_draft_header_and_no_published_one() {
        let mut app = review_threads_app(vec![
            thread_comment(
                100,
                "alice",
                "2025-01-01T00:00:00Z",
                None,
                CommentPublication::PendingDraft,
            ),
            thread_comment(
                101,
                "bob",
                "2025-01-02T00:00:00Z",
                Some(100),
                CommentPublication::Published,
            ),
            thread_comment(
                102,
                "carol",
                "2025-01-03T00:00:00Z",
                Some(100),
                CommentPublication::PendingDraft,
            ),
        ]);
        app.cmt.expanded_thread = Some(0);
        app.cmt.expanded_selected = 0;

        let text = render_full(&mut app);

        assert!(
            text.contains("@alice · pending review on src/main.rs:R10"),
            "{text}"
        );
        assert!(text.contains("@bob  2025-01-02"), "{text}");
        assert!(
            text.contains("@carol · pending review  2025-01-03"),
            "{text}"
        );
        assert_eq!(text.matches("pending review").count(), 2, "{text}");
    }

    fn text_of(app: &mut App) -> String {
        render_full(app)
    }

    fn ctrl(c: char) -> crossterm::event::KeyEvent {
        crossterm::event::KeyEvent::new(
            crossterm::event::KeyCode::Char(c),
            crossterm::event::KeyModifiers::CONTROL,
        )
    }

    fn plain(c: char) -> crossterm::event::KeyEvent {
        crossterm::event::KeyEvent::new(
            crossterm::event::KeyCode::Char(c),
            crossterm::event::KeyModifiers::NONE,
        )
    }

    /// The Copilot overview case (#295): the selected review body is taller
    /// than the pane. The pane used to be blank; now it shows the top of the
    /// body and says how much more there is.
    #[test]
    fn a_review_body_taller_than_the_pane_shows_its_top_rows() {
        let mut app = review_threads_app(vec![tall_thread(100, 60)]);

        let text = text_of(&mut app);

        assert!(text.contains("@alice"), "{text}");
        assert!(text.contains("line 1"), "{text}");
        assert!(text.contains("line 14"), "{text}");
        assert!(!text.contains("line 15"), "{text}");
        assert!(text.contains("↕ rows 1-15 of 62"), "{text}");
    }

    #[test]
    fn the_page_keys_scroll_a_tall_review_body_to_its_last_row() {
        let mut app = review_threads_app(vec![tall_thread(100, 60)]);
        text_of(&mut app);

        // Half a page (7 rows) per press; the last window starts at row 48.
        let mut seen = Vec::new();
        while app.review_scroll_tall_item(true, false) {
            seen.push(app.cmt.list_item_scroll.offset);
            let text = text_of(&mut app);
            assert!(!text.is_empty());
        }
        assert_eq!(seen, vec![7, 14, 21, 28, 35, 42, 47]);

        let text = text_of(&mut app);
        assert!(text.contains("line 60"), "{text}");
        assert!(text.contains("↕ rows 48-62 of 62"), "{text}");

        // And back up to the top.
        while app.review_scroll_tall_item(false, true) {
            text_of(&mut app);
        }
        let text = text_of(&mut app);
        assert!(text.contains("↕ rows 1-15 of 62"), "{text}");
        assert!(text.contains("line 1"), "{text}");
    }

    /// Reaching the end of the tall item hands the page keys back to the list:
    /// the next press moves the selection by a page, as it always did.
    #[test]
    fn at_the_end_of_a_tall_body_the_page_keys_move_the_selection_as_before() {
        let mut app = review_threads_app(vec![tall_thread(100, 60), tall_thread(101, 2)]);
        app.set_local_mode(true);
        text_of(&mut app);

        for _ in 0..7 {
            app.handle_local_comment_list_key(ctrl('d'), 16).unwrap();
            text_of(&mut app);
        }
        assert_eq!(app.cmt.selected_thread, 0);
        assert!(text_of(&mut app).contains("line 60"));

        app.handle_local_comment_list_key(ctrl('d'), 16).unwrap();
        assert_eq!(app.cmt.selected_thread, 1);
        let text = text_of(&mut app);
        assert!(text.contains("line 2"), "{text}");
        assert!(!text.contains("↕"), "{text}");

        // Ctrl+u at the top of the short item moves back, then the tall item
        // opens at its top again.
        app.handle_local_comment_list_key(ctrl('u'), 16).unwrap();
        assert_eq!(app.cmt.selected_thread, 0);
        assert!(text_of(&mut app).contains("↕ rows 1-15 of 62"));
    }

    /// j/k keep moving item to item, also over a tall one: nothing that moved
    /// the selection before stops moving it.
    #[test]
    fn j_and_k_still_step_over_a_tall_review_body() {
        let mut app = review_threads_app(vec![
            tall_thread(100, 2),
            tall_thread(101, 60),
            tall_thread(102, 2),
        ]);
        app.set_local_mode(true);
        text_of(&mut app);

        app.handle_local_comment_list_key(plain('j'), 16).unwrap();
        assert_eq!(app.cmt.selected_thread, 1);
        text_of(&mut app);
        app.handle_local_comment_list_key(plain('j'), 16).unwrap();
        assert_eq!(app.cmt.selected_thread, 2);
        app.handle_local_comment_list_key(plain('k'), 16).unwrap();
        app.handle_local_comment_list_key(plain('k'), 16).unwrap();
        assert_eq!(app.cmt.selected_thread, 0);
    }

    /// Items that fit draw exactly as before: no window marker, no cut.
    #[test]
    fn items_that_fit_the_pane_draw_without_a_window_marker() {
        // Header + 14 body rows + the blank row = 16 = the pane height.
        let mut app = review_threads_app(vec![tall_thread(100, 14)]);

        let text = text_of(&mut app);

        assert!(text.contains("line 14"), "{text}");
        assert!(!text.contains("↕"), "{text}");
        assert!(!text.contains("more rows"), "{text}");
        assert!(!app.review_scroll_tall_item(true, false));
        assert_eq!(app.cmt.list_item_scroll.max_offset, 0);
    }

    #[test]
    fn a_tall_item_that_is_not_selected_is_cut_to_the_pane_with_a_marker() {
        let lines = vec![
            Line::from("header"),
            Line::from("a"),
            Line::from("b"),
            Line::from("c"),
            Line::from("d"),
            Line::from("e"),
        ];
        let theme = crate::ui::test_buffer::no_color_theme();

        let fitted = fit_item_to_pane(lines.clone(), 4, 1, None, theme);
        let text: Vec<String> = fitted.iter().map(ToString::to_string).collect();
        assert_eq!(text, vec!["header", "a", "b", "  … 3 more rows"]);

        let fits = fit_item_to_pane(lines.clone(), 6, 1, None, theme);
        assert_eq!(fits, lines);

        let mut window = TallItemScroll::default();
        let selected = fit_item_to_pane(lines, 4, 1, Some(&mut window), theme);
        assert_eq!(selected.len(), 4);
        assert_eq!(
            window,
            TallItemScroll {
                item: 1,
                offset: 0,
                max_offset: 3,
                page: 3
            }
        );
    }

    #[test]
    fn a_tall_comment_inside_an_expanded_thread_scrolls_and_the_reply_stays_reachable() {
        let mut root = tall_thread(100, 60);
        root.body = (1..=60)
            .map(|line| format!("root {line}"))
            .collect::<Vec<_>>()
            .join("\n");
        let mut reply = thread_comment(
            101,
            "bob",
            "2026-11-11T00:00:00Z",
            Some(100),
            CommentPublication::Published,
        );
        reply.body = "the reply".to_string();
        let mut app = review_threads_app(vec![root, reply]);
        app.cmt.expanded_thread = Some(0);
        app.cmt.expanded_selected = 0;

        let text = text_of(&mut app);
        assert!(text.contains("root 1"), "{text}");
        assert!(text.contains("↕ rows 1-15 of 62"), "{text}");

        while app.review_scroll_tall_item(true, true) {
            text_of(&mut app);
        }
        let text = text_of(&mut app);
        assert!(text.contains("root 60"), "{text}");

        // j still moves to the reply, which then draws in full.
        app.review_nav_down(1);
        let text = text_of(&mut app);
        assert!(text.contains("the reply"), "{text}");
        assert!(!text.contains("↕"), "{text}");
    }

    fn long_line_comment(lines: usize) -> DiscussionComment {
        let long = "word ".repeat(30);
        let mut body: Vec<String> = (1..=lines).map(|i| format!("{i} {long}")).collect();
        body.push("TAIL-MARKER".to_string());
        DiscussionComment {
            id: 7,
            body: body.join("\n"),
            user: User {
                login: "bot".to_string(),
            },
            created_at: "2026-12-01T00:00:00Z".to_string(),
        }
    }

    fn discussion_detail_app(comment: DiscussionComment) -> App {
        let mut app = App::new_for_test();
        app.state = crate::app::AppState::CommentList;
        app.cmt.comment_tab = CommentTab::Discussion;
        app.cmt.discussion_comments = Some(vec![comment]);
        app.cmt.discussion_comment_detail_mode = true;
        app
    }

    /// Scrolling a long, wrapped body stops at the last row, and that row is
    /// on screen (it used to scroll by logical line, past the end).
    #[test]
    fn discussion_detail_scrolls_by_wrapped_row_and_stops_at_the_last_row() {
        let mut app = discussion_detail_app(long_line_comment(40));
        let first = text_of(&mut app);
        assert!(first.contains("1 word word"), "{first}");
        assert!(!first.contains("TAIL-MARKER"), "{first}");

        // One j moves one wrapped row, not one logical line: line 1 wraps to
        // two rows at this width, so its second row is now on top.
        app.handle_discussion_detail_input(plain('j'), 16).unwrap();
        let one = text_of(&mut app);
        assert_eq!(app.cmt.discussion_comment_detail_scroll, 1);
        assert!(!one.contains("┃1 word"), "{one}");
        assert!(one.contains("2 word word"), "{one}");

        // Far past the end: the scroll stops where the last row is visible.
        for _ in 0..500 {
            app.handle_discussion_detail_input(plain('j'), 16).unwrap();
        }
        let end = text_of(&mut app);
        let max = app.cmt.discussion_comment_detail_max_scroll.unwrap();
        assert_eq!(app.cmt.discussion_comment_detail_scroll, max);
        assert!(end.contains("TAIL-MARKER"), "{end}");
        assert!(end.contains(&format!("({}/{})", max + 1, max + 1)), "{end}");

        // One k from the end moves up one row right away (no hidden overshoot).
        app.handle_discussion_detail_input(plain('k'), 16).unwrap();
        assert_eq!(app.cmt.discussion_comment_detail_scroll, max - 1);
    }

    #[test]
    fn a_short_discussion_body_has_no_scroll_marker_and_does_not_scroll() {
        let mut comment = long_line_comment(0);
        comment.body = "short body\nsecond line".to_string();
        let mut app = discussion_detail_app(comment);

        let text = text_of(&mut app);
        assert!(text.contains("short body"), "{text}");
        assert!(text.contains("second line"), "{text}");
        assert!(text.contains("Content"), "{text}");
        assert!(!text.contains("Content ("), "{text}");

        app.handle_discussion_detail_input(plain('j'), 16).unwrap();
        text_of(&mut app);
        assert_eq!(app.cmt.discussion_comment_detail_scroll, 0);
    }
}
