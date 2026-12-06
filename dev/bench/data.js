window.BENCHMARK_DATA = {
  "lastUpdate": 1796538595840,
  "repoUrl": "https://github.com/ushironoko/octorus",
  "entries": {
    "octorus Benchmark": [
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "135a7b8a1f8467cfcc7d5c0f700822498219f992",
          "message": "feat: add benchmark infrastructure and optimize diff rendering (#16)\n\n* feat: add benchmark infrastructure and optimize diff rendering\n\n- Add Criterion benchmarks for UI rendering and diff parsing\n- Optimize diff_view.rs: use Line::style() instead of per-span REVERSED\n- Optimize diff_view.rs: process only visible range (120x faster for 5000 lines)\n- Add GitHub Actions workflow for CI benchmark with regression detection\n- Create lib.rs to expose modules for benchmarks\n\nBenchmark results:\n- visible_range/all_lines/5000: ~294µs\n- visible_range/visible_only/5000: ~2.4µs\n\nCo-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>\n\n* fix: prevent panic when scroll_offset exceeds cached lines\n\nClamp visible_start to cache.lines.len() to avoid out-of-bounds\nslice access when scroll_offset is >= the number of cached lines.\nThis can occur after switching to files with shorter diffs or\nrapid scrolling.\n\nCo-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>\n\n* chore: change benchmark trigger to manual + weekly schedule\n\nAvoid CI rate limit by removing push/PR triggers.\n- workflow_dispatch: manual trigger from Actions tab\n- schedule: weekly (Sunday 00:00 UTC)\n\nCo-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 4.5 <noreply@anthropic.com>",
          "timestamp": "2026-01-24T06:40:19Z",
          "url": "https://github.com/ushironoko/octorus/commit/135a7b8a1f8467cfcc7d5c0f700822498219f992"
        },
        "date": 1769238085704,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 582,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2918,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5860,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2190,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2488,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2824,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9706,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10948,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12887,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 20751,
            "range": "± 341",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23953,
            "range": "± 328",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 28509,
            "range": "± 518",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 20151,
            "range": "± 218",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23173,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 2582271,
            "range": "± 62985",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 3402682,
            "range": "± 54744",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 4720795,
            "range": "± 25130",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 14976080,
            "range": "± 229750",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 14308,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 86400,
            "range": "± 1568",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 179968,
            "range": "± 985",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 883701,
            "range": "± 6935",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 36605,
            "range": "± 180",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/line_style/100",
            "value": 35914,
            "range": "± 466",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 73973,
            "range": "± 917",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/line_style/500",
            "value": 72509,
            "range": "± 1425",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 125832,
            "range": "± 1622",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/line_style/1000",
            "value": 123078,
            "range": "± 467",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 122600,
            "range": "± 443",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_only/1000",
            "value": 5335,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 538376,
            "range": "± 2803",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_only/5000",
            "value": 5136,
            "range": "± 11",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b92cd35c00c79daacfdc267ae44642062a8a634e",
          "message": "perf: eliminate String clone in diff render loop by borrowing cached Spans (#22)\n\nReplace `cached.spans.clone()` (deep-copies every Cow::Owned(String))\nwith borrowed Span construction using `Cow::Borrowed(&str)` pointing\nto cached data. This eliminates all heap allocations for visible lines\nduring the 60fps render loop.\n\nAdd `borrowed_spans` and `visible_borrowed` benchmark variants to\nmeasure the improvement against the existing clone-based approaches.\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-01-26T08:30:35Z",
          "url": "https://github.com/ushironoko/octorus/commit/b92cd35c00c79daacfdc267ae44642062a8a634e"
        },
        "date": 1769416882511,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 580,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2915,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5837,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2178,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2401,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2694,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9917,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 11197,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12925,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 21291,
            "range": "± 304",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 24546,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 28477,
            "range": "± 261",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 20596,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23990,
            "range": "± 225",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 2635690,
            "range": "± 17635",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 3397039,
            "range": "± 18497",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 4717317,
            "range": "± 215723",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 14826061,
            "range": "± 77619",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 14732,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 85640,
            "range": "± 1027",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 189176,
            "range": "± 1052",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 903058,
            "range": "± 3579",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 36108,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/line_style/100",
            "value": 35006,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5958,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 77410,
            "range": "± 338",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/line_style/500",
            "value": 73827,
            "range": "± 529",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 28339,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 134970,
            "range": "± 588",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/line_style/1000",
            "value": 127302,
            "range": "± 650",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 57215,
            "range": "± 503",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 126325,
            "range": "± 754",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_only/1000",
            "value": 6869,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3362,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 561068,
            "range": "± 9017",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_only/5000",
            "value": 6675,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 3339,
            "range": "± 7",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "939202ea2e1b62abf1751287439d5068e2304e92",
          "message": "Extract render_cached_lines into reusable function (#23)\n\n* refactor: extract render_cached_lines as pub fn to eliminate benchmark-production code divergence\n\nThe rendering loop logic (converting CachedDiffLine to Line with\nzero-copy borrowing) was duplicated inline in both the production\ncode and benchmarks, causing them to diverge after b92cd35.\nNow both call the same render_cached_lines function.\n\n* refactor(bench): separate archive benchmarks into dedicated groups\n\nMove line_style and visible_only benchmarks into archive/ prefixed\ngroups. These are historical approaches no longer used in production\nbut kept as reference baselines for comparison.\n\nActive groups (production paths):\n  - selected_line/{span_clone, borrowed_spans}\n  - visible_range/{all_lines, visible_borrowed}\n\nArchive groups (historical):\n  - archive/selected_line/line_style\n  - archive/visible_range/visible_only\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-01-26T23:41:46Z",
          "url": "https://github.com/ushironoko/octorus/commit/939202ea2e1b62abf1751287439d5068e2304e92"
        },
        "date": 1769471471581,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 580,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2911,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5844,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2150,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2416,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2737,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9989,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 11271,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 13162,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 21325,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 24553,
            "range": "± 305",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 28411,
            "range": "± 474",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 21006,
            "range": "± 179",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 24315,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 2586069,
            "range": "± 10660",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 3447680,
            "range": "± 22635",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 4743792,
            "range": "± 56950",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 14931148,
            "range": "± 135124",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 15004,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 90046,
            "range": "± 533",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 185582,
            "range": "± 530",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 910971,
            "range": "± 1937",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 35710,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5202,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 72850,
            "range": "± 340",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 25997,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 124251,
            "range": "± 543",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 52631,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 122790,
            "range": "± 432",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2842,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 534568,
            "range": "± 1833",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2814,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 35076,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 71984,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 123234,
            "range": "± 345",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 5192,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 5024,
            "range": "± 29",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "114497f889b664c63f476a1460ca4a088e4822e1",
          "message": "chore: bump version to 0.2.6\n\nCo-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>",
          "timestamp": "2026-01-31T01:40:52Z",
          "url": "https://github.com/ushironoko/octorus/commit/114497f889b664c63f476a1460ca4a088e4822e1"
        },
        "date": 1769906950506,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 580,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2909,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5837,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2252,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2471,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2780,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 10250,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 11581,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 13217,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 22019,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 24628,
            "range": "± 218",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 28453,
            "range": "± 540",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 21076,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 25155,
            "range": "± 1590",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 2807846,
            "range": "± 22024",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 3726142,
            "range": "± 136710",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 5029028,
            "range": "± 47247",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 15511530,
            "range": "± 79430",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 15470,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 89898,
            "range": "± 471",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 178924,
            "range": "± 1743",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 882753,
            "range": "± 3645",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 36217,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 4812,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 75248,
            "range": "± 349",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 25741,
            "range": "± 1722",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 126821,
            "range": "± 809",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 51632,
            "range": "± 239",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 125091,
            "range": "± 721",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2909,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 535558,
            "range": "± 4164",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2812,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 36106,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 74134,
            "range": "± 348",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 124835,
            "range": "± 2053",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 5254,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 5012,
            "range": "± 22",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "850038d8b40d828e9b5d20f3c3ad0556e5ab7e2b",
          "message": "fix: remove MoonBit support for crates.io compatibility\n\ntree-sitter-moonbit is not published on crates.io, which prevents\noctorus from being published. Remove MoonBit support temporarily\nuntil the upstream crate becomes available.\n\nCo-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>",
          "timestamp": "2026-02-04T03:15:32Z",
          "url": "https://github.com/ushironoko/octorus/commit/850038d8b40d828e9b5d20f3c3ad0556e5ab7e2b"
        },
        "date": 1770176698662,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 578,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2903,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5841,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2195,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2405,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2716,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9749,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 11123,
            "range": "± 227",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12736,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19969,
            "range": "± 1147",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22826,
            "range": "± 175",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26943,
            "range": "± 577",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 20269,
            "range": "± 786",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23443,
            "range": "± 474",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 41979852,
            "range": "± 714209",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 48332016,
            "range": "± 155411",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 65900776,
            "range": "± 450274",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 151262013,
            "range": "± 833150",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 27026,
            "range": "± 3936",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 156176,
            "range": "± 23588",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 321377,
            "range": "± 95540",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1528299,
            "range": "± 30918",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 52677,
            "range": "± 396",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5025,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 202569,
            "range": "± 1029",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 30961,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 496222,
            "range": "± 1648",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 80690,
            "range": "± 561",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 497261,
            "range": "± 2167",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2999,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2499364,
            "range": "± 7662",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2452,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 42628963,
            "range": "± 439634",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 49499366,
            "range": "± 488976",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 68690034,
            "range": "± 366915",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 211320444,
            "range": "± 1777125",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_typescript/100",
            "value": 46001266,
            "range": "± 405038",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_typescript/500",
            "value": 64177667,
            "range": "± 386528",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_typescript/1000",
            "value": 90895869,
            "range": "± 533329",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_typescript/10000",
            "value": 510148035,
            "range": "± 5284424",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/syntect_vue/100",
            "value": 22102564,
            "range": "± 263775",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/syntect_vue/500",
            "value": 65881874,
            "range": "± 549406",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/syntect_vue/1000",
            "value": 118507231,
            "range": "± 817340",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/syntect_vue/10000",
            "value": 1000457348,
            "range": "± 3724090",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 53368,
            "range": "± 263",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 208213,
            "range": "± 1411",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 511590,
            "range": "± 21727",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 33929,
            "range": "± 978",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21563,
            "range": "± 96",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "a67d4a11e9c6f04a041ff72f77bd8b405aec1c29",
          "message": "chore: bump version to 0.3.0",
          "timestamp": "2026-02-06T07:49:21Z",
          "url": "https://github.com/ushironoko/octorus/commit/a67d4a11e9c6f04a041ff72f77bd8b405aec1c29"
        },
        "date": 1770512275155,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 578,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2912,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5845,
            "range": "± 128",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2181,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2376,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2709,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9679,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10944,
            "range": "± 156",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12620,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 21219,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23606,
            "range": "± 299",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 27115,
            "range": "± 452",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 20362,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23003,
            "range": "± 298",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22257587,
            "range": "± 431669",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28855536,
            "range": "± 179079",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46703960,
            "range": "± 339369",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 130731194,
            "range": "± 850495",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23147,
            "range": "± 3266",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 135017,
            "range": "± 18109",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 274770,
            "range": "± 23968",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1335553,
            "range": "± 44905",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 55901,
            "range": "± 681",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5849,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 211774,
            "range": "± 2105",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33568,
            "range": "± 277",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 529694,
            "range": "± 5994",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88023,
            "range": "± 905",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 527436,
            "range": "± 7034",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3077,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2554724,
            "range": "± 21165",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2650,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22636607,
            "range": "± 211563",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29961815,
            "range": "± 219396",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49211588,
            "range": "± 227259",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 190875522,
            "range": "± 1497792",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_typescript/100",
            "value": 25457853,
            "range": "± 199752",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_typescript/500",
            "value": 43549550,
            "range": "± 413459",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_typescript/1000",
            "value": 70620372,
            "range": "± 525856",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_typescript/10000",
            "value": 487457885,
            "range": "± 2828778",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/syntect_vue/100",
            "value": 31734052,
            "range": "± 786244",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/syntect_vue/500",
            "value": 39478850,
            "range": "± 371831",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/syntect_vue/1000",
            "value": 46191848,
            "range": "± 236613",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/syntect_vue/10000",
            "value": 218572228,
            "range": "± 4070279",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 56568,
            "range": "± 1154",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 233468,
            "range": "± 3614",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 546448,
            "range": "± 8069",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 34936,
            "range": "± 174",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21206,
            "range": "± 158",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "aa42d912bc71f03596b31e733146de4f3c287ca9",
          "message": "refactor: replace TypeScript benchmark with Haskell, rename Vue to tree-sitter (#65)\n\n- Replace highlighter/tree_sitter_typescript with highlighter/tree_sitter_haskell\n- Rename highlighter/syntect_vue to highlighter/tree_sitter_vue (already using tree-sitter)\n- Add generate_haskell_diff_patch with complex syntax patterns\n- Update module docs to reflect production/reference/archive categories\n\nCo-authored-by: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-02-10T02:00:11Z",
          "url": "https://github.com/ushironoko/octorus/commit/aa42d912bc71f03596b31e733146de4f3c287ca9"
        },
        "date": 1770693645063,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 578,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2899,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5829,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2061,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2298,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2617,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9366,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10822,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12560,
            "range": "± 90",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19142,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22522,
            "range": "± 383",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26432,
            "range": "± 624",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19430,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22365,
            "range": "± 259",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22968344,
            "range": "± 223716",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29363838,
            "range": "± 222885",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46099556,
            "range": "± 124882",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 127477630,
            "range": "± 621408",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23627,
            "range": "± 502",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 139074,
            "range": "± 15794",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 283097,
            "range": "± 19468",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1376344,
            "range": "± 24484",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 56730,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5678,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 215892,
            "range": "± 2990",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 32743,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 534665,
            "range": "± 3379",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 86548,
            "range": "± 745",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 528780,
            "range": "± 3885",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3344,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2549638,
            "range": "± 5937",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2788,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23553740,
            "range": "± 141588",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30287683,
            "range": "± 171321",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49034225,
            "range": "± 271578",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 187131363,
            "range": "± 1388945",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 225334207,
            "range": "± 3615149",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 241219695,
            "range": "± 1739862",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 330723963,
            "range": "± 1015544",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 39563224562,
            "range": "± 227727258",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32084477,
            "range": "± 114888",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39998870,
            "range": "± 153299",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46745383,
            "range": "± 160746",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 211778524,
            "range": "± 1111647",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 56305,
            "range": "± 271",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 224086,
            "range": "± 1060",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 538460,
            "range": "± 1166",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 35543,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21334,
            "range": "± 73",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "f23068364b89934b080a1ceaf2fc22d09f9d915c",
          "message": "chore: bump version to 0.3.2\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-02-10T04:58:48Z",
          "url": "https://github.com/ushironoko/octorus/commit/f23068364b89934b080a1ceaf2fc22d09f9d915c"
        },
        "date": 1770711849278,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 575,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2900,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5816,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2120,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2382,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2697,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9527,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10755,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12670,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19953,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22893,
            "range": "± 219",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26729,
            "range": "± 282",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19950,
            "range": "± 683",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22877,
            "range": "± 452",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 23062033,
            "range": "± 433062",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29422003,
            "range": "± 208617",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46254076,
            "range": "± 165056",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 128395247,
            "range": "± 644266",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23889,
            "range": "± 2846",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 140087,
            "range": "± 4007",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 284816,
            "range": "± 6744",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1382719,
            "range": "± 30081",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 56030,
            "range": "± 409",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5520,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 210783,
            "range": "± 2344",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 32983,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 525159,
            "range": "± 1840",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 86843,
            "range": "± 783",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 523881,
            "range": "± 2644",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3216,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2552580,
            "range": "± 11537",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2798,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23224193,
            "range": "± 171025",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30343424,
            "range": "± 423007",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49187243,
            "range": "± 282297",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 189417140,
            "range": "± 1573879",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 225385685,
            "range": "± 949515",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 242550207,
            "range": "± 1460081",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 332628914,
            "range": "± 1582329",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 39619493873,
            "range": "± 86504901",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32145574,
            "range": "± 159296",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 40102881,
            "range": "± 225427",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46802902,
            "range": "± 310032",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 212065594,
            "range": "± 1360245",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 55303,
            "range": "± 264",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 220872,
            "range": "± 1510",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 536320,
            "range": "± 9288",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 35117,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21261,
            "range": "± 83",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "23d2ef26d1e0b78ed3a3794bc2480e0f71b4e3ed",
          "message": "chore: bump version to 0.3.4\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-02-14T07:19:01Z",
          "url": "https://github.com/ushironoko/octorus/commit/23d2ef26d1e0b78ed3a3794bc2480e0f71b4e3ed"
        },
        "date": 1771120888738,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 584,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2937,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5912,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2099,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2354,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2680,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9643,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10922,
            "range": "± 402",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12748,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 20347,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23956,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 27814,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 20095,
            "range": "± 242",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23119,
            "range": "± 431",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22546019,
            "range": "± 561395",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29215750,
            "range": "± 1790018",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46368526,
            "range": "± 272405",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 132216038,
            "range": "± 1396995",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23038,
            "range": "± 608",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 136158,
            "range": "± 45472",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 276947,
            "range": "± 12396",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1336773,
            "range": "± 34278",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 56155,
            "range": "± 522",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5519,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 213496,
            "range": "± 1416",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 32582,
            "range": "± 213",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 536907,
            "range": "± 2941",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88463,
            "range": "± 781",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 533069,
            "range": "± 2713",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3512,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2571061,
            "range": "± 19368",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2831,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22603341,
            "range": "± 45705",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29889018,
            "range": "± 166758",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49064821,
            "range": "± 103878",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 189107928,
            "range": "± 3390831",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 215092212,
            "range": "± 1250465",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 232432030,
            "range": "± 1600621",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 324696935,
            "range": "± 1505337",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 41119837739,
            "range": "± 450658029",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 30906006,
            "range": "± 122782",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 38900395,
            "range": "± 161440",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 45690655,
            "range": "± 236996",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 212460044,
            "range": "± 5058054",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 56725,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 222614,
            "range": "± 1115",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 537001,
            "range": "± 3964",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 35470,
            "range": "± 241",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21885,
            "range": "± 157",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "67b6a281f40a8663d1483a9201a765c56a057197",
          "message": "chore: bump version to 0.4.3\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-02-22T01:49:24Z",
          "url": "https://github.com/ushironoko/octorus/commit/67b6a281f40a8663d1483a9201a765c56a057197"
        },
        "date": 1771725513651,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 577,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2902,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5822,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2009,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2271,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2559,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9245,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 11036,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12452,
            "range": "± 185",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 20208,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23009,
            "range": "± 344",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26259,
            "range": "± 312",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19835,
            "range": "± 699",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22573,
            "range": "± 308",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22359469,
            "range": "± 329952",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28983590,
            "range": "± 352226",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45748257,
            "range": "± 254916",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 128620959,
            "range": "± 409894",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23537,
            "range": "± 447",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 138538,
            "range": "± 3433",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 281716,
            "range": "± 256425",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1364077,
            "range": "± 37702",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 55677,
            "range": "± 256",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5558,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 210528,
            "range": "± 1301",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 32652,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 525122,
            "range": "± 1904",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 86686,
            "range": "± 2401",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 527246,
            "range": "± 2328",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3114,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2536809,
            "range": "± 65225",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2742,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22586114,
            "range": "± 95915",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29811549,
            "range": "± 94928",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48985642,
            "range": "± 189871",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 187913311,
            "range": "± 978996",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 215457937,
            "range": "± 406821",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 232684143,
            "range": "± 1073832",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 324919690,
            "range": "± 887376",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 41107740222,
            "range": "± 169916547",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 33362356,
            "range": "± 1289152",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 41585177,
            "range": "± 858109",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 48327279,
            "range": "± 1104725",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 239469113,
            "range": "± 10253300",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 56390,
            "range": "± 315",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 224873,
            "range": "± 2063",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 532308,
            "range": "± 16879",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 35166,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21245,
            "range": "± 71",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "67b6a281f40a8663d1483a9201a765c56a057197",
          "message": "chore: bump version to 0.4.3\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-02-22T01:49:24Z",
          "url": "https://github.com/ushironoko/octorus/commit/67b6a281f40a8663d1483a9201a765c56a057197"
        },
        "date": 1771763647331,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 578,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2909,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5840,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2024,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2329,
            "range": "± 147",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2619,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9375,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10650,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 11944,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19766,
            "range": "± 623",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23172,
            "range": "± 915",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26052,
            "range": "± 125",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19477,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22940,
            "range": "± 1245",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22346928,
            "range": "± 86421",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28858121,
            "range": "± 116684",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45809449,
            "range": "± 184287",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 129466983,
            "range": "± 1905983",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23593,
            "range": "± 893",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 137486,
            "range": "± 3851",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 279915,
            "range": "± 40179",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1357011,
            "range": "± 26813",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 55888,
            "range": "± 175",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5566,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 216787,
            "range": "± 1590",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33174,
            "range": "± 748",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 534603,
            "range": "± 12055",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 89063,
            "range": "± 823",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 531745,
            "range": "± 1954",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3179,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2547257,
            "range": "± 18313",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2706,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22677465,
            "range": "± 104106",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29893250,
            "range": "± 186591",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48992802,
            "range": "± 1080929",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 192423182,
            "range": "± 1838069",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 217018783,
            "range": "± 435297",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 234585383,
            "range": "± 2689338",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 326799405,
            "range": "± 1370256",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 41183286697,
            "range": "± 689338199",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31180310,
            "range": "± 190551",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39137657,
            "range": "± 439228",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46070415,
            "range": "± 316858",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 215588230,
            "range": "± 1729526",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 56059,
            "range": "± 323",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 223831,
            "range": "± 1701",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 531101,
            "range": "± 2297",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 34463,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 20849,
            "range": "± 34",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "ed540d7cb73709a80af437b07e14a7f82d3056c7",
          "message": "chore: bump version to 0.5.4",
          "timestamp": "2026-02-28T09:26:05Z",
          "url": "https://github.com/ushironoko/octorus/commit/ed540d7cb73709a80af437b07e14a7f82d3056c7"
        },
        "date": 1772330544023,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 664,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3316,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6669,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2046,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2303,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2624,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9358,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10604,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 11995,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 20085,
            "range": "± 635",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22890,
            "range": "± 367",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25952,
            "range": "± 361",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19582,
            "range": "± 224",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23049,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22724693,
            "range": "± 364472",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29258727,
            "range": "± 254759",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46930200,
            "range": "± 851649",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 133950794,
            "range": "± 1838947",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24533,
            "range": "± 5742",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 140262,
            "range": "± 19140",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 284141,
            "range": "± 262646",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1373799,
            "range": "± 32288",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51101,
            "range": "± 480",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5411,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 199283,
            "range": "± 1831",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 34376,
            "range": "± 369",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 493039,
            "range": "± 6380",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 86774,
            "range": "± 901",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 495036,
            "range": "± 12644",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3092,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2405094,
            "range": "± 30698",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2530,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23031670,
            "range": "± 134408",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30361838,
            "range": "± 864455",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49795270,
            "range": "± 428709",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 196710197,
            "range": "± 2491134",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 218914265,
            "range": "± 2273896",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 234893356,
            "range": "± 2137312",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 329292506,
            "range": "± 2497610",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40369830067,
            "range": "± 74254156",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31034698,
            "range": "± 333647",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39184332,
            "range": "± 479865",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46152588,
            "range": "± 1012202",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 217325979,
            "range": "± 2035809",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50931,
            "range": "± 413",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 204456,
            "range": "± 1723",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 496494,
            "range": "± 5024",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31425,
            "range": "± 649",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 19079,
            "range": "± 599",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "5176cc05ac7daa1ec7893daf5c667405e6b6f2fa",
          "message": "docs: reorganize README structure and add project-local config docs\n\n- Move AI Rally and Local Diff Mode sections before Configuration\n- Consolidate all keybindings into a single section at the end\n- Add project-local .octorus/ configuration documentation\n- Document or init --local subcommand\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-04T08:03:13Z",
          "url": "https://github.com/ushironoko/octorus/commit/5176cc05ac7daa1ec7893daf5c667405e6b6f2fa"
        },
        "date": 1772616853600,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 628,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3143,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6516,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1899,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2201,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2467,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8662,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10124,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 11718,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19034,
            "range": "± 566",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22397,
            "range": "± 162",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26049,
            "range": "± 436",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18809,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22090,
            "range": "± 137",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22496657,
            "range": "± 492242",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29203017,
            "range": "± 523298",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46565327,
            "range": "± 291702",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 132618047,
            "range": "± 996327",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24810,
            "range": "± 5607",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 141530,
            "range": "± 7603",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 287150,
            "range": "± 7704",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1387809,
            "range": "± 23124",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 52579,
            "range": "± 359",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5460,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 197505,
            "range": "± 1820",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33619,
            "range": "± 165",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 493529,
            "range": "± 7968",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 89880,
            "range": "± 1981",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 492839,
            "range": "± 2220",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3204,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2351404,
            "range": "± 7369",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2593,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22539708,
            "range": "± 149581",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29819535,
            "range": "± 343892",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49416228,
            "range": "± 1043002",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 190490295,
            "range": "± 2775593",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 216917242,
            "range": "± 1046835",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 233687780,
            "range": "± 928579",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 325461835,
            "range": "± 2586182",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40322430565,
            "range": "± 36041074",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31127791,
            "range": "± 328029",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39878846,
            "range": "± 377595",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46162557,
            "range": "± 554155",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 213544028,
            "range": "± 3171463",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51290,
            "range": "± 240",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 202946,
            "range": "± 917",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 493313,
            "range": "± 2779",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32400,
            "range": "± 443",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 19519,
            "range": "± 55",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "b0443ae5f925ff26f584d294534f71bb48579d86",
          "message": "docs: add missing feature documentation for PR list view, keyword filter, mark viewed, headless JSON output, and other undocumented features\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-08T01:35:08Z",
          "url": "https://github.com/ushironoko/octorus/commit/b0443ae5f925ff26f584d294534f71bb48579d86"
        },
        "date": 1772935089506,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 643,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3183,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6363,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2037,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2297,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2559,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9455,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10841,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12291,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19761,
            "range": "± 316",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23078,
            "range": "± 250",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 27077,
            "range": "± 644",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19306,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23175,
            "range": "± 513",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22531779,
            "range": "± 60092",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28961946,
            "range": "± 253328",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45599853,
            "range": "± 308225",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 127340856,
            "range": "± 1398004",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 26958,
            "range": "± 4753",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 157904,
            "range": "± 9893",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 322388,
            "range": "± 89676",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1542257,
            "range": "± 20499",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51035,
            "range": "± 168",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5786,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 199150,
            "range": "± 890",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33844,
            "range": "± 499",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 498611,
            "range": "± 3565",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 87180,
            "range": "± 700",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 488120,
            "range": "± 2228",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3216,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2351525,
            "range": "± 6651",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2603,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22734038,
            "range": "± 130446",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29935309,
            "range": "± 218065",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48787257,
            "range": "± 258773",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 190901838,
            "range": "± 1461774",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 220153750,
            "range": "± 913579",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 238962527,
            "range": "± 1001275",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 329521133,
            "range": "± 2613907",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40115309930,
            "range": "± 772258439",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31563006,
            "range": "± 270842",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39638863,
            "range": "± 275244",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46500814,
            "range": "± 167326",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 214193251,
            "range": "± 2981857",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50970,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 212065,
            "range": "± 762",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 491917,
            "range": "± 1974",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31647,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 19043,
            "range": "± 80",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "b0443ae5f925ff26f584d294534f71bb48579d86",
          "message": "docs: add missing feature documentation for PR list view, keyword filter, mark viewed, headless JSON output, and other undocumented features\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-08T01:35:08Z",
          "url": "https://github.com/ushironoko/octorus/commit/b0443ae5f925ff26f584d294534f71bb48579d86"
        },
        "date": 1773057628106,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 636,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3178,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6363,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2046,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2316,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2523,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9124,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10624,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12547,
            "range": "± 437",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19724,
            "range": "± 301",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22946,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25938,
            "range": "± 421",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19528,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22795,
            "range": "± 211",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22603075,
            "range": "± 115644",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29229517,
            "range": "± 240890",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46282423,
            "range": "± 777128",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 128718851,
            "range": "± 875425",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24107,
            "range": "± 3741",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 141492,
            "range": "± 24577",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 287972,
            "range": "± 17501",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1400981,
            "range": "± 27736",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51546,
            "range": "± 303",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5683,
            "range": "± 63",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 196562,
            "range": "± 756",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 32562,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 492356,
            "range": "± 2395",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88066,
            "range": "± 437",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 494104,
            "range": "± 1864",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3257,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2371271,
            "range": "± 5141",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2660,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22934464,
            "range": "± 209587",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30189032,
            "range": "± 196019",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49331555,
            "range": "± 767212",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 192975070,
            "range": "± 1006615",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 222101654,
            "range": "± 963374",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 240378480,
            "range": "± 2252705",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 330516885,
            "range": "± 3298109",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40115829893,
            "range": "± 158331791",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31678212,
            "range": "± 129897",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39926107,
            "range": "± 245954",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46990835,
            "range": "± 378526",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 217551785,
            "range": "± 2992664",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51032,
            "range": "± 286",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 204186,
            "range": "± 1302",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 501673,
            "range": "± 2568",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31841,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 19082,
            "range": "± 142",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "303061ed047eeb1d937eaaafba7fe5caab447ab7",
          "message": "docs: add --issue CLI flag and Issue view keybindings to READMEs\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-15T01:27:11Z",
          "url": "https://github.com/ushironoko/octorus/commit/303061ed047eeb1d937eaaafba7fe5caab447ab7"
        },
        "date": 1773540205274,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 643,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3312,
            "range": "± 319",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6611,
            "range": "± 221",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2051,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2336,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2588,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9731,
            "range": "± 398",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 11006,
            "range": "± 526",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12210,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 20132,
            "range": "± 124",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23497,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 27486,
            "range": "± 403",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19371,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23415,
            "range": "± 215",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22258898,
            "range": "± 210592",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28778529,
            "range": "± 111172",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45986094,
            "range": "± 236265",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 129706444,
            "range": "± 576686",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24514,
            "range": "± 3230",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 140637,
            "range": "± 14919",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 285952,
            "range": "± 241947",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1389013,
            "range": "± 57063",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51422,
            "range": "± 223",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5548,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 195689,
            "range": "± 988",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33272,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 493498,
            "range": "± 6335",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88584,
            "range": "± 1332",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 488574,
            "range": "± 1584",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3391,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2356789,
            "range": "± 6587",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2628,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22437397,
            "range": "± 91323",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29763306,
            "range": "± 187186",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48978841,
            "range": "± 229859",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 191301167,
            "range": "± 4332193",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 215924181,
            "range": "± 616867",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 233762137,
            "range": "± 923461",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 325829205,
            "range": "± 3757659",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40282578634,
            "range": "± 69741482",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31148877,
            "range": "± 180277",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39809904,
            "range": "± 669529",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46271020,
            "range": "± 498795",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 219012521,
            "range": "± 3965332",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51576,
            "range": "± 307",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 205490,
            "range": "± 3122",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 495963,
            "range": "± 2174",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31945,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 19070,
            "range": "± 431",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d896d9a3a727fba3d42d1225f19144eaedcf0687",
          "message": "Merge pull request #139 from ushironoko/refactor/simplify-suggestion-and-comment-code\n\nrefactor: remove dead code, deduplicate helpers, fix stale cache",
          "timestamp": "2026-03-18T03:45:38Z",
          "url": "https://github.com/ushironoko/octorus/commit/d896d9a3a727fba3d42d1225f19144eaedcf0687"
        },
        "date": 1774144706683,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 624,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3125,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6266,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2009,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2325,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2595,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9291,
            "range": "± 211",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10920,
            "range": "± 89",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12529,
            "range": "± 510",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19836,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23467,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26985,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19696,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23946,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 23077803,
            "range": "± 397235",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29405759,
            "range": "± 135975",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46125135,
            "range": "± 169337",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 128037783,
            "range": "± 1415575",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23915,
            "range": "± 4111",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 138980,
            "range": "± 10339",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 282522,
            "range": "± 6074",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1366597,
            "range": "± 83136",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 50238,
            "range": "± 264",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5393,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 194285,
            "range": "± 1224",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 31618,
            "range": "± 312",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 485637,
            "range": "± 4015",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88462,
            "range": "± 496",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 484719,
            "range": "± 2047",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3246,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2347150,
            "range": "± 9351",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2698,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23220451,
            "range": "± 111737",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30334806,
            "range": "± 96353",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49199926,
            "range": "± 1344811",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 189144292,
            "range": "± 3750391",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 224759453,
            "range": "± 3385127",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 243549595,
            "range": "± 2088068",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 333295006,
            "range": "± 1551949",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 39636840839,
            "range": "± 244101379",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32197830,
            "range": "± 92903",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 40123375,
            "range": "± 452828",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46928859,
            "range": "± 138703",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 213364657,
            "range": "± 2737129",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51593,
            "range": "± 223",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 205907,
            "range": "± 2043",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 493688,
            "range": "± 1704",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31837,
            "range": "± 678",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 18843,
            "range": "± 69",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "6500be9f5eb63de7dfdf393aefaccfec85b7a96c",
          "message": "feat: allow --pr/-p flag without value to open PR list\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-03-27T03:08:35Z",
          "url": "https://github.com/ushironoko/octorus/commit/6500be9f5eb63de7dfdf393aefaccfec85b7a96c"
        },
        "date": 1774749947781,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 640,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3234,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6511,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1980,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2290,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2513,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9174,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10655,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12168,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19493,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22617,
            "range": "± 188",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26376,
            "range": "± 217",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19454,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23002,
            "range": "± 212",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22883050,
            "range": "± 166635",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29332233,
            "range": "± 211696",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46733070,
            "range": "± 290808",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 134741141,
            "range": "± 714130",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24062,
            "range": "± 10885",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 135750,
            "range": "± 1930",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 283328,
            "range": "± 12507",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1742692,
            "range": "± 8965",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 52194,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5537,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 197154,
            "range": "± 1336",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33080,
            "range": "± 300",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 489195,
            "range": "± 4502",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88127,
            "range": "± 720",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 480109,
            "range": "± 1993",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2994,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2278433,
            "range": "± 5599",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2497,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22909106,
            "range": "± 121720",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30200506,
            "range": "± 172969",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49803067,
            "range": "± 252302",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 197536496,
            "range": "± 1254966",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 217850108,
            "range": "± 793101",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 235813419,
            "range": "± 3307281",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 329415999,
            "range": "± 1721944",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 41252867188,
            "range": "± 72333825",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31787028,
            "range": "± 634921",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39868822,
            "range": "± 196877",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46863115,
            "range": "± 301004",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 225341096,
            "range": "± 2427341",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51397,
            "range": "± 270",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 206215,
            "range": "± 1025",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 491575,
            "range": "± 3427",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32899,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21391,
            "range": "± 492",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "d1c61e10005ba10f39b4a5522bbe6fa767ece895",
          "message": "fix: no-args startup falls back to help instead of Cockpit dashboard\n\nThe raw_args.is_empty() guard in main() caused no-args invocation to\nprint help and exit before reaching the Cockpit routing. Remove the\nguard so no-args correctly enters the Cockpit dashboard.\n\nAdd CLI integration test to prevent regression.",
          "timestamp": "2026-04-03T04:12:59Z",
          "url": "https://github.com/ushironoko/octorus/commit/d1c61e10005ba10f39b4a5522bbe6fa767ece895"
        },
        "date": 1775198747994,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 634,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3174,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6358,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1956,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2215,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2497,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8758,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10190,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 11620,
            "range": "± 184",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18979,
            "range": "± 524",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22811,
            "range": "± 305",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25046,
            "range": "± 737",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18820,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22351,
            "range": "± 420",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22480159,
            "range": "± 116191",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29008923,
            "range": "± 202825",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45819463,
            "range": "± 425373",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 132182826,
            "range": "± 1573766",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 25665,
            "range": "± 246",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 144581,
            "range": "± 1568",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 298955,
            "range": "± 2049",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1505186,
            "range": "± 71685",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51960,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5699,
            "range": "± 377",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 197313,
            "range": "± 3827",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33917,
            "range": "± 266",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 485980,
            "range": "± 11635",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 92055,
            "range": "± 714",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 483312,
            "range": "± 2282",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3055,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2263967,
            "range": "± 16503",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2552,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22691493,
            "range": "± 140832",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29834675,
            "range": "± 174015",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49137320,
            "range": "± 375982",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 194445479,
            "range": "± 2764650",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 217918199,
            "range": "± 1450454",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 234209967,
            "range": "± 1929969",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 327660929,
            "range": "± 1707009",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 41271561161,
            "range": "± 213512821",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31470181,
            "range": "± 881093",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39666454,
            "range": "± 297307",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46553799,
            "range": "± 383075",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 215393485,
            "range": "± 1745835",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51929,
            "range": "± 329",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 208638,
            "range": "± 1151",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 489846,
            "range": "± 3421",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32992,
            "range": "± 2938",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 22176,
            "range": "± 145",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "d1c61e10005ba10f39b4a5522bbe6fa767ece895",
          "message": "fix: no-args startup falls back to help instead of Cockpit dashboard\n\nThe raw_args.is_empty() guard in main() caused no-args invocation to\nprint help and exit before reaching the Cockpit routing. Remove the\nguard so no-args correctly enters the Cockpit dashboard.\n\nAdd CLI integration test to prevent regression.",
          "timestamp": "2026-04-03T04:12:59Z",
          "url": "https://github.com/ushironoko/octorus/commit/d1c61e10005ba10f39b4a5522bbe6fa767ece895"
        },
        "date": 1775354717623,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 633,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3162,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6368,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1966,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2239,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2494,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8863,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10382,
            "range": "± 535",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 11860,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 21988,
            "range": "± 215",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 24790,
            "range": "± 171",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 28398,
            "range": "± 309",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18440,
            "range": "± 117",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22252,
            "range": "± 270",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22285792,
            "range": "± 67263",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28673583,
            "range": "± 189867",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45677385,
            "range": "± 318117",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 131380891,
            "range": "± 2308168",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23827,
            "range": "± 264",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 134875,
            "range": "± 1528",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 279519,
            "range": "± 2950",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1413980,
            "range": "± 36988",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51078,
            "range": "± 133",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5393,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 194836,
            "range": "± 1203",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 32249,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 476785,
            "range": "± 2528",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 93383,
            "range": "± 7232",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 478650,
            "range": "± 2664",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3035,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2251805,
            "range": "± 8658",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2566,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22467920,
            "range": "± 133942",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29606567,
            "range": "± 402187",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48767205,
            "range": "± 194388",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 191953817,
            "range": "± 1529429",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 217063647,
            "range": "± 854177",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 233929777,
            "range": "± 664298",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 327557078,
            "range": "± 1141147",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 41218473760,
            "range": "± 137185413",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31045585,
            "range": "± 236498",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39018301,
            "range": "± 243293",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 45794611,
            "range": "± 411803",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 213557508,
            "range": "± 2092222",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51108,
            "range": "± 312",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 208390,
            "range": "± 818",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 487055,
            "range": "± 2091",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32086,
            "range": "± 227",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21337,
            "range": "± 741",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "d1c61e10005ba10f39b4a5522bbe6fa767ece895",
          "message": "fix: no-args startup falls back to help instead of Cockpit dashboard\n\nThe raw_args.is_empty() guard in main() caused no-args invocation to\nprint help and exit before reaching the Cockpit routing. Remove the\nguard so no-args correctly enters the Cockpit dashboard.\n\nAdd CLI integration test to prevent regression.",
          "timestamp": "2026-04-03T04:12:59Z",
          "url": "https://github.com/ushironoko/octorus/commit/d1c61e10005ba10f39b4a5522bbe6fa767ece895"
        },
        "date": 1775959616447,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 628,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3156,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6338,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1974,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2278,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2560,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8652,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10435,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12188,
            "range": "± 249",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 16986,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 20459,
            "range": "± 177",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 24091,
            "range": "± 216",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18527,
            "range": "± 356",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 20563,
            "range": "± 1644",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22789295,
            "range": "± 550727",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29393168,
            "range": "± 112235",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 47077207,
            "range": "± 723564",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 134528490,
            "range": "± 1332910",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24056,
            "range": "± 394",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 133953,
            "range": "± 1520",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 275349,
            "range": "± 8651",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1883565,
            "range": "± 7156",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51297,
            "range": "± 197",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5918,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 195264,
            "range": "± 2009",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 30085,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 491947,
            "range": "± 7569",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 71778,
            "range": "± 379",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 475258,
            "range": "± 7037",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3211,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2309863,
            "range": "± 9174",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2658,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22985618,
            "range": "± 57346",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30279839,
            "range": "± 189297",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 50006258,
            "range": "± 547396",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 195305297,
            "range": "± 2534413",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 218226221,
            "range": "± 477857",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 235882422,
            "range": "± 1127635",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 331772450,
            "range": "± 2745640",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 41126610144,
            "range": "± 276796553",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31958791,
            "range": "± 168755",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39904343,
            "range": "± 582216",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46891016,
            "range": "± 701444",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 215954933,
            "range": "± 2666385",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 49988,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 194543,
            "range": "± 4385",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 491078,
            "range": "± 8135",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31949,
            "range": "± 945",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21490,
            "range": "± 57",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "d1c61e10005ba10f39b4a5522bbe6fa767ece895",
          "message": "fix: no-args startup falls back to help instead of Cockpit dashboard\n\nThe raw_args.is_empty() guard in main() caused no-args invocation to\nprint help and exit before reaching the Cockpit routing. Remove the\nguard so no-args correctly enters the Cockpit dashboard.\n\nAdd CLI integration test to prevent regression.",
          "timestamp": "2026-04-03T04:12:59Z",
          "url": "https://github.com/ushironoko/octorus/commit/d1c61e10005ba10f39b4a5522bbe6fa767ece895"
        },
        "date": 1776564494065,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 620,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3111,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6240,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2096,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2363,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2557,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9194,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10737,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12217,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19130,
            "range": "± 177",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22284,
            "range": "± 416",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25127,
            "range": "± 184",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18881,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22400,
            "range": "± 199",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22637350,
            "range": "± 735359",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28824856,
            "range": "± 225515",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45432278,
            "range": "± 359977",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 127943586,
            "range": "± 1411603",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24993,
            "range": "± 400",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 140796,
            "range": "± 1742",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 290580,
            "range": "± 8841",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1482604,
            "range": "± 86857",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 50990,
            "range": "± 716",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5617,
            "range": "± 256",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 195108,
            "range": "± 11770",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33611,
            "range": "± 275",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 480270,
            "range": "± 1982",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88113,
            "range": "± 2640",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 477792,
            "range": "± 9744",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3007,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2236018,
            "range": "± 27282",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2500,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22949821,
            "range": "± 728470",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30232764,
            "range": "± 1629945",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49265024,
            "range": "± 327741",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 192415525,
            "range": "± 3742949",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 221674152,
            "range": "± 2360904",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 239230698,
            "range": "± 2894215",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 331140775,
            "range": "± 4795706",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40232476018,
            "range": "± 46127622",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31577073,
            "range": "± 967761",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39475223,
            "range": "± 225339",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46314423,
            "range": "± 273531",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 211539298,
            "range": "± 2656533",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51188,
            "range": "± 356",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 208908,
            "range": "± 5627",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 480373,
            "range": "± 2046",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32266,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21782,
            "range": "± 49",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "22d6f3c4af693498693dcff16aa9be89777c209f",
          "message": "Merge pull request #159 from ushironoko/fix-followup-158\n\nfix: treat empty StatusContext state as pending + test cleanup",
          "timestamp": "2026-04-23T08:24:27Z",
          "url": "https://github.com/ushironoko/octorus/commit/22d6f3c4af693498693dcff16aa9be89777c209f"
        },
        "date": 1777169418583,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 640,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3221,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6447,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2011,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2310,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2604,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8912,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10558,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12278,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 17458,
            "range": "± 135",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 20882,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 24303,
            "range": "± 171",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19527,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 20802,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22671801,
            "range": "± 232950",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29348806,
            "range": "± 95980",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 47123490,
            "range": "± 548864",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 136899878,
            "range": "± 1158372",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 25069,
            "range": "± 560",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 137939,
            "range": "± 2397",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 281410,
            "range": "± 5615",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1504570,
            "range": "± 6829",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51174,
            "range": "± 142",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5627,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 176407,
            "range": "± 2039",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 29915,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 486947,
            "range": "± 3374",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 72435,
            "range": "± 381",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 491493,
            "range": "± 5869",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3215,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2351246,
            "range": "± 11842",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2676,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23032047,
            "range": "± 90084",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30351175,
            "range": "± 188321",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 50269777,
            "range": "± 393250",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 198071576,
            "range": "± 2456666",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 218094782,
            "range": "± 1349345",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 236325440,
            "range": "± 1896720",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 329196374,
            "range": "± 2132360",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40726527470,
            "range": "± 210187406",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32061654,
            "range": "± 234370",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 40591285,
            "range": "± 258622",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 47569311,
            "range": "± 377976",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 220434380,
            "range": "± 3466353",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50210,
            "range": "± 538",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 191580,
            "range": "± 4069",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 489954,
            "range": "± 9003",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32088,
            "range": "± 187",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21566,
            "range": "± 355",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "75ad640569fd0ab7cc61acff8316168aaebcc3b9",
          "message": "chore: bump version to 0.6.2",
          "timestamp": "2026-04-28T02:44:58Z",
          "url": "https://github.com/ushironoko/octorus/commit/75ad640569fd0ab7cc61acff8316168aaebcc3b9"
        },
        "date": 1777774462843,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 621,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3112,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6232,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2054,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2348,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2580,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9361,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10866,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12201,
            "range": "± 244",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19841,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22903,
            "range": "± 185",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25933,
            "range": "± 251",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19529,
            "range": "± 228",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22740,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 23259881,
            "range": "± 209593",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29914147,
            "range": "± 260251",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46811156,
            "range": "± 292877",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 131239349,
            "range": "± 2268894",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 25178,
            "range": "± 10766",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 140189,
            "range": "± 2896",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 289947,
            "range": "± 3997",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1458903,
            "range": "± 27263",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51984,
            "range": "± 267",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5496,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 197277,
            "range": "± 1142",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33706,
            "range": "± 289",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 482692,
            "range": "± 2699",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 89340,
            "range": "± 1705",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 482528,
            "range": "± 2695",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2998,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2261891,
            "range": "± 10073",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2533,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23528499,
            "range": "± 158340",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30760986,
            "range": "± 226674",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 50074005,
            "range": "± 396354",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 194767780,
            "range": "± 2019350",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 226214464,
            "range": "± 1451351",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 243622871,
            "range": "± 2587329",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 334569327,
            "range": "± 2773575",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 39735258590,
            "range": "± 94513668",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32947904,
            "range": "± 749115",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 41210135,
            "range": "± 362278",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 47716438,
            "range": "± 408223",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 217898586,
            "range": "± 2942397",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51518,
            "range": "± 478",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 208452,
            "range": "± 3089",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 492801,
            "range": "± 3015",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31908,
            "range": "± 192",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21636,
            "range": "± 111",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "830137142aa11b0908419fb20cbd26aee6999475",
          "message": "Merge pull request #168 from ushironoko/ci/lint-gates\n\nci: add lint gates for fmt and clippy",
          "timestamp": "2026-05-08T00:24:18Z",
          "url": "https://github.com/ushironoko/octorus/commit/830137142aa11b0908419fb20cbd26aee6999475"
        },
        "date": 1778378396519,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 497,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2497,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5014,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1524,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1755,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 1981,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 6782,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 8087,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 9385,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 13289,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 15862,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 18438,
            "range": "± 237",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 14666,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 15859,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 17682667,
            "range": "± 85507",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 22747647,
            "range": "± 82348",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 36016243,
            "range": "± 456075",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 101059407,
            "range": "± 1221387",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 20202,
            "range": "± 2127",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 110674,
            "range": "± 2642",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 226535,
            "range": "± 4580",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1548183,
            "range": "± 136902",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 39744,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 4824,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 136321,
            "range": "± 1503",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 24500,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 363217,
            "range": "± 3097",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 58726,
            "range": "± 255",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 362855,
            "range": "± 4313",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2694,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 1799304,
            "range": "± 17462",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2266,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 17853339,
            "range": "± 31635",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 23509584,
            "range": "± 50924",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 38682741,
            "range": "± 156401",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 148672161,
            "range": "± 1265476",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 171372406,
            "range": "± 470155",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 185532809,
            "range": "± 1057620",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 257116561,
            "range": "± 1066207",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 31437097699,
            "range": "± 589459726",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 25488471,
            "range": "± 122194",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 31895012,
            "range": "± 174849",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 37454511,
            "range": "± 807081",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 176219141,
            "range": "± 3019527",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 38787,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 138782,
            "range": "± 1244",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 374932,
            "range": "± 7139",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 24898,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 16516,
            "range": "± 225",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "fff482cd8c6070f04a250d54bd062cb26bf6846a",
          "message": "chore: bump version to 0.6.4",
          "timestamp": "2026-05-15T05:45:10Z",
          "url": "https://github.com/ushironoko/octorus/commit/fff482cd8c6070f04a250d54bd062cb26bf6846a"
        },
        "date": 1778984275316,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 624,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3122,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6269,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1986,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2247,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2539,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9283,
            "range": "± 106",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10761,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12258,
            "range": "± 239",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19166,
            "range": "± 294",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22233,
            "range": "± 243",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25767,
            "range": "± 714",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19021,
            "range": "± 605",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22362,
            "range": "± 296",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22272195,
            "range": "± 420818",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28796730,
            "range": "± 147031",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46085013,
            "range": "± 861461",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 130490333,
            "range": "± 2176261",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24922,
            "range": "± 594",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 139578,
            "range": "± 2120",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 289845,
            "range": "± 6069",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1462350,
            "range": "± 44269",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 50837,
            "range": "± 310",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5669,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 196018,
            "range": "± 3310",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33780,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 485162,
            "range": "± 16020",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 92296,
            "range": "± 590",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 477680,
            "range": "± 2865",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3232,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2242282,
            "range": "± 50995",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2812,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22506782,
            "range": "± 321034",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29729682,
            "range": "± 140349",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49295258,
            "range": "± 339307",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 194622241,
            "range": "± 2351422",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 216720010,
            "range": "± 1769878",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 234616344,
            "range": "± 1038953",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 327971938,
            "range": "± 2999663",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40375704173,
            "range": "± 95181055",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31572858,
            "range": "± 751651",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39325245,
            "range": "± 230167",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46487332,
            "range": "± 751409",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 218475813,
            "range": "± 3082739",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51207,
            "range": "± 1415",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 206401,
            "range": "± 5815",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 491379,
            "range": "± 41150",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32151,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21804,
            "range": "± 57",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c19296aa9eabf67aec9d8e6cea49bd9b554b2920",
          "message": "Merge pull request #170 from ushironoko/feat/diff-page-keybindings\n\nfeat: add diff_page_down/diff_page_up keybindings",
          "timestamp": "2026-05-22T02:17:42Z",
          "url": "https://github.com/ushironoko/octorus/commit/c19296aa9eabf67aec9d8e6cea49bd9b554b2920"
        },
        "date": 1779588935567,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 551,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2753,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6133,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1844,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2074,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2341,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 7962,
            "range": "± 160",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 9385,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 10537,
            "range": "± 147",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 15604,
            "range": "± 234",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 18293,
            "range": "± 428",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 22192,
            "range": "± 677",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 17280,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 18252,
            "range": "± 283",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22379338,
            "range": "± 235387",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28818091,
            "range": "± 81331",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46055029,
            "range": "± 191621",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 134620260,
            "range": "± 705861",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 22386,
            "range": "± 788",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 131321,
            "range": "± 3294",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 278033,
            "range": "± 8140",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1629037,
            "range": "± 135978",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 52913,
            "range": "± 423",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 6469,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 189270,
            "range": "± 2049",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33202,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 473929,
            "range": "± 5845",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 84257,
            "range": "± 1060",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 473344,
            "range": "± 5329",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3427,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2473157,
            "range": "± 24100",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2711,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22572039,
            "range": "± 85517",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29514899,
            "range": "± 79249",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48707480,
            "range": "± 241751",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 196821479,
            "range": "± 920089",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 224798175,
            "range": "± 432718",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 242228984,
            "range": "± 767675",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 329508259,
            "range": "± 5419742",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 37571811940,
            "range": "± 664122287",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32338497,
            "range": "± 171487",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 40183974,
            "range": "± 166021",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46697766,
            "range": "± 158879",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 220709761,
            "range": "± 1871271",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 53247,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 203234,
            "range": "± 3522",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 492549,
            "range": "± 7255",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 33885,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 22427,
            "range": "± 46",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4c65ce9c460ef8a1b4c8333d5888809c77df5a5a",
          "message": "Merge pull request #171 from ushironoko/feat/rally-review-only\n\nfeat: add review_only mode to AI Rally",
          "timestamp": "2026-05-26T01:21:02Z",
          "url": "https://github.com/ushironoko/octorus/commit/4c65ce9c460ef8a1b4c8333d5888809c77df5a5a"
        },
        "date": 1780194272509,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 645,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3222,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6471,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2081,
            "range": "± 182",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2363,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2760,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9452,
            "range": "± 216",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10987,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12619,
            "range": "± 57",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19793,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23399,
            "range": "± 597",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26928,
            "range": "± 1179",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19954,
            "range": "± 229",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23183,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22292276,
            "range": "± 701669",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28882663,
            "range": "± 724447",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46224016,
            "range": "± 336740",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 131669209,
            "range": "± 2690594",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24139,
            "range": "± 20205",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 136399,
            "range": "± 5901",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 284384,
            "range": "± 4708",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1432684,
            "range": "± 5949",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51036,
            "range": "± 298",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5997,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 196283,
            "range": "± 955",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 34506,
            "range": "± 235",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 484177,
            "range": "± 12799",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 94551,
            "range": "± 898",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 486779,
            "range": "± 3528",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3234,
            "range": "± 217",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2288220,
            "range": "± 98294",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2750,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22454229,
            "range": "± 661820",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29830790,
            "range": "± 1606292",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49278651,
            "range": "± 299428",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 193789456,
            "range": "± 3143446",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 215985371,
            "range": "± 1560615",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 233999515,
            "range": "± 3317294",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 327395831,
            "range": "± 3783442",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40460490721,
            "range": "± 151399421",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31154643,
            "range": "± 322891",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39385893,
            "range": "± 730746",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46079994,
            "range": "± 456608",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 215584598,
            "range": "± 2699867",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51521,
            "range": "± 245",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 213505,
            "range": "± 704",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 500053,
            "range": "± 1920",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32076,
            "range": "± 259",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21669,
            "range": "± 302",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "c1c06c9071048e198a5ee762f88b75a1f3e722d4",
          "message": "chore: bump version to 0.6.6",
          "timestamp": "2026-06-03T07:41:58Z",
          "url": "https://github.com/ushironoko/octorus/commit/c1c06c9071048e198a5ee762f88b75a1f3e722d4"
        },
        "date": 1780799191791,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 638,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3207,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6440,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2096,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2423,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2778,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9265,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10968,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12853,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18276,
            "range": "± 351",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 21699,
            "range": "± 240",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25534,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 20557,
            "range": "± 406",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 21787,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22777852,
            "range": "± 369369",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29274367,
            "range": "± 181845",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46488438,
            "range": "± 242521",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 132567342,
            "range": "± 1378745",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 25226,
            "range": "± 435",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 138707,
            "range": "± 3141",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 284390,
            "range": "± 8631",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1522476,
            "range": "± 8318",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 49820,
            "range": "± 906",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5977,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 172307,
            "range": "± 2699",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 32057,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 467704,
            "range": "± 7587",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 75884,
            "range": "± 529",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 470103,
            "range": "± 6797",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3443,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2306040,
            "range": "± 10334",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2944,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22972319,
            "range": "± 114898",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30257108,
            "range": "± 131193",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49749271,
            "range": "± 268011",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 193241863,
            "range": "± 2306283",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 220718022,
            "range": "± 815739",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 238218356,
            "range": "± 2260949",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 330954520,
            "range": "± 1471902",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40613036383,
            "range": "± 99551865",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32329938,
            "range": "± 612024",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 40108581,
            "range": "± 162714",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 47222431,
            "range": "± 356110",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 216636110,
            "range": "± 2203413",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 49636,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 178760,
            "range": "± 1710",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 495149,
            "range": "± 2613",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31848,
            "range": "± 744",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21434,
            "range": "± 64",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "c1c06c9071048e198a5ee762f88b75a1f3e722d4",
          "message": "chore: bump version to 0.6.6",
          "timestamp": "2026-06-03T07:41:58Z",
          "url": "https://github.com/ushironoko/octorus/commit/c1c06c9071048e198a5ee762f88b75a1f3e722d4"
        },
        "date": 1781404066775,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 644,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3229,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6463,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2048,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2380,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2641,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9572,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 11143,
            "range": "± 309",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12638,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19746,
            "range": "± 187",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23082,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26571,
            "range": "± 234",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19548,
            "range": "± 81",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23037,
            "range": "± 98",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22919954,
            "range": "± 335215",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29394839,
            "range": "± 215475",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46839151,
            "range": "± 340747",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 132087672,
            "range": "± 847488",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 25468,
            "range": "± 17346",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 142996,
            "range": "± 12154",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 294973,
            "range": "± 3554",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1489905,
            "range": "± 17427",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51126,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5803,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 198576,
            "range": "± 3779",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33804,
            "range": "± 1134",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 482921,
            "range": "± 2347",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 91874,
            "range": "± 636",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 484585,
            "range": "± 1916",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3209,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2259133,
            "range": "± 63474",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2713,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23013280,
            "range": "± 115422",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30200648,
            "range": "± 192670",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49523563,
            "range": "± 544505",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 196155601,
            "range": "± 3175245",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 223181999,
            "range": "± 1190668",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 240729814,
            "range": "± 1423382",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 332063395,
            "range": "± 2480947",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40262455050,
            "range": "± 94771844",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31919329,
            "range": "± 401156",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39800229,
            "range": "± 359045",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46648242,
            "range": "± 336107",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 215476900,
            "range": "± 3763010",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50982,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 202529,
            "range": "± 1071",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 485883,
            "range": "± 3695",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32271,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21506,
            "range": "± 70",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "c1c06c9071048e198a5ee762f88b75a1f3e722d4",
          "message": "chore: bump version to 0.6.6",
          "timestamp": "2026-06-03T07:41:58Z",
          "url": "https://github.com/ushironoko/octorus/commit/c1c06c9071048e198a5ee762f88b75a1f3e722d4"
        },
        "date": 1782008005847,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 493,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2479,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 4988,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1609,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1811,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2128,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 7207,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 8721,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 10190,
            "range": "± 211",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 14289,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 16976,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 19722,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 15972,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 17023,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 17764592,
            "range": "± 290933",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 23018672,
            "range": "± 348275",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 36621601,
            "range": "± 290966",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 104079907,
            "range": "± 1307359",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 20278,
            "range": "± 10024",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 111459,
            "range": "± 2147",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 228268,
            "range": "± 5200",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1585477,
            "range": "± 147198",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 39563,
            "range": "± 147",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 4783,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 135514,
            "range": "± 1397",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 24558,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 368973,
            "range": "± 4849",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 59029,
            "range": "± 589",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 363404,
            "range": "± 5668",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2673,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 1811984,
            "range": "± 16467",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2290,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 17956493,
            "range": "± 81832",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 23662195,
            "range": "± 143349",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 39147761,
            "range": "± 312402",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 153905392,
            "range": "± 1044801",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 172710971,
            "range": "± 1593106",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 187268056,
            "range": "± 791788",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 259018836,
            "range": "± 2598302",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 31441993359,
            "range": "± 125925040",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 24868476,
            "range": "± 281573",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 31008681,
            "range": "± 134453",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 36428975,
            "range": "± 264655",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 168866800,
            "range": "± 2650561",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 38371,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 141997,
            "range": "± 2002",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 383625,
            "range": "± 2574",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 24776,
            "range": "± 217",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 16568,
            "range": "± 74",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "c1c06c9071048e198a5ee762f88b75a1f3e722d4",
          "message": "chore: bump version to 0.6.6",
          "timestamp": "2026-06-03T07:41:58Z",
          "url": "https://github.com/ushironoko/octorus/commit/c1c06c9071048e198a5ee762f88b75a1f3e722d4"
        },
        "date": 1782612993842,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 558,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2792,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6129,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1841,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2102,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2333,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 7862,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 9190,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 10451,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 15447,
            "range": "± 302",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 18325,
            "range": "± 658",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 22431,
            "range": "± 1296",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 17209,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 18145,
            "range": "± 387",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22531249,
            "range": "± 90466",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28644448,
            "range": "± 90629",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45179007,
            "range": "± 193311",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 129720903,
            "range": "± 684864",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 21613,
            "range": "± 421",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 130574,
            "range": "± 1951",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 272314,
            "range": "± 4228",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1631296,
            "range": "± 109086",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 53419,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 6435,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 189067,
            "range": "± 7354",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33987,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 482167,
            "range": "± 8884",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88257,
            "range": "± 3091",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 477237,
            "range": "± 11919",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3237,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2395686,
            "range": "± 9183",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2617,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22835851,
            "range": "± 86923",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29520319,
            "range": "± 103667",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48042166,
            "range": "± 178948",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 191328110,
            "range": "± 3062698",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 231526544,
            "range": "± 407829",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 248425874,
            "range": "± 2156666",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 332845777,
            "range": "± 1769563",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 36349674407,
            "range": "± 581491484",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32720088,
            "range": "± 215338",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 40446144,
            "range": "± 167572",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46786369,
            "range": "± 582643",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 211948450,
            "range": "± 3213140",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 53279,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 190979,
            "range": "± 8182",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 485497,
            "range": "± 14107",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 34452,
            "range": "± 354",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 22675,
            "range": "± 167",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "c1c06c9071048e198a5ee762f88b75a1f3e722d4",
          "message": "chore: bump version to 0.6.6",
          "timestamp": "2026-06-03T07:41:58Z",
          "url": "https://github.com/ushironoko/octorus/commit/c1c06c9071048e198a5ee762f88b75a1f3e722d4"
        },
        "date": 1783216616972,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 487,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2440,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 4907,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1498,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1758,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 1947,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 6757,
            "range": "± 239",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 8094,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 9403,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 13182,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 15789,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 18468,
            "range": "± 159",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 15003,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 15674,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 17705454,
            "range": "± 280332",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 23078131,
            "range": "± 640747",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 36587756,
            "range": "± 419832",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 104943153,
            "range": "± 1172309",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 20665,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 112701,
            "range": "± 2055",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 231590,
            "range": "± 5136",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1580535,
            "range": "± 141265",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 40360,
            "range": "± 587",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 4638,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 138474,
            "range": "± 1181",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 24612,
            "range": "± 188",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 376846,
            "range": "± 6507",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 59152,
            "range": "± 262",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 388687,
            "range": "± 5831",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2660,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 1858803,
            "range": "± 27023",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2301,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 18198083,
            "range": "± 252135",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 23857465,
            "range": "± 289705",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 39303833,
            "range": "± 320684",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 156966135,
            "range": "± 3558560",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 170531299,
            "range": "± 1400543",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 184683608,
            "range": "± 1260702",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 259258539,
            "range": "± 3992885",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 31743941343,
            "range": "± 189540704",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 25268852,
            "range": "± 405648",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 31788056,
            "range": "± 171120",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 37151720,
            "range": "± 205001",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 176443227,
            "range": "± 5182157",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 39610,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 144113,
            "range": "± 1731",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 383436,
            "range": "± 4599",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 25016,
            "range": "± 600",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 16981,
            "range": "± 46",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "c1c06c9071048e198a5ee762f88b75a1f3e722d4",
          "message": "chore: bump version to 0.6.6",
          "timestamp": "2026-06-03T07:41:58Z",
          "url": "https://github.com/ushironoko/octorus/commit/c1c06c9071048e198a5ee762f88b75a1f3e722d4"
        },
        "date": 1783829920495,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 641,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3231,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6505,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2034,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2363,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2591,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9288,
            "range": "± 672",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10966,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12500,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18952,
            "range": "± 328",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22559,
            "range": "± 197",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25931,
            "range": "± 357",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 20594,
            "range": "± 228",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22612,
            "range": "± 599",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22461161,
            "range": "± 485477",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29011725,
            "range": "± 537034",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46460010,
            "range": "± 886931",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 134000922,
            "range": "± 3192792",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23894,
            "range": "± 790",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 135359,
            "range": "± 3213",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 280454,
            "range": "± 5324",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1537136,
            "range": "± 119871",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51362,
            "range": "± 209",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5926,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 199849,
            "range": "± 1812",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 35812,
            "range": "± 285",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 485386,
            "range": "± 2705",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 93286,
            "range": "± 1050",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 488602,
            "range": "± 1890",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3178,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2263693,
            "range": "± 14449",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2665,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23082633,
            "range": "± 208839",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30052516,
            "range": "± 504342",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 50006730,
            "range": "± 495692",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 197353148,
            "range": "± 1844533",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 218298575,
            "range": "± 1624526",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 236130661,
            "range": "± 1866031",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 328771349,
            "range": "± 1378468",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 40400637018,
            "range": "± 48129154",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31464532,
            "range": "± 822377",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39691848,
            "range": "± 414656",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46333389,
            "range": "± 518323",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 216437512,
            "range": "± 5885130",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51604,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 205818,
            "range": "± 1561",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 499418,
            "range": "± 2857",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32119,
            "range": "± 174",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21572,
            "range": "± 64",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "b36ff0b252282c5c33e0106383f0ba81c6b6f2c4",
          "message": "chore: bump version to 0.6.7",
          "timestamp": "2026-07-15T01:21:48Z",
          "url": "https://github.com/ushironoko/octorus/commit/b36ff0b252282c5c33e0106383f0ba81c6b6f2c4"
        },
        "date": 1784434461786,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 620,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3100,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6219,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1905,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2214,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2499,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8591,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10264,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 11892,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18311,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 21625,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25150,
            "range": "± 231",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18991,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22063,
            "range": "± 503",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22972126,
            "range": "± 194273",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29341672,
            "range": "± 158129",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46048603,
            "range": "± 230679",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 127444036,
            "range": "± 559118",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23336,
            "range": "± 16778",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 132852,
            "range": "± 1989",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 274487,
            "range": "± 2922",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1634320,
            "range": "± 116392",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51380,
            "range": "± 318",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5660,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 194378,
            "range": "± 820",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33930,
            "range": "± 172",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 480502,
            "range": "± 1907",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 90661,
            "range": "± 798",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 478115,
            "range": "± 4507",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3286,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2242601,
            "range": "± 7190",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2828,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23159428,
            "range": "± 124641",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30289408,
            "range": "± 141224",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49351773,
            "range": "± 218189",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 187534525,
            "range": "± 1623344",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 225464988,
            "range": "± 663048",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 242629328,
            "range": "± 974571",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 333245178,
            "range": "± 1364821",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 39701137349,
            "range": "± 285849442",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32235556,
            "range": "± 239050",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 40045372,
            "range": "± 180923",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46785251,
            "range": "± 335191",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 212496646,
            "range": "± 3638042",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50574,
            "range": "± 243",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 201736,
            "range": "± 3694",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 483830,
            "range": "± 1531",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31883,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21799,
            "range": "± 84",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "id": "b36ff0b252282c5c33e0106383f0ba81c6b6f2c4",
          "message": "chore: bump version to 0.6.7",
          "timestamp": "2026-07-15T01:21:48Z",
          "url": "https://github.com/ushironoko/octorus/commit/b36ff0b252282c5c33e0106383f0ba81c6b6f2c4"
        },
        "date": 1785039435288,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 622,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3108,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6231,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1912,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2207,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2594,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8875,
            "range": "± 112",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10381,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12143,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18559,
            "range": "± 227",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 21849,
            "range": "± 237",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25728,
            "range": "± 1114",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18734,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 21979,
            "range": "± 207",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 23475071,
            "range": "± 230158",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29966326,
            "range": "± 295229",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 47306819,
            "range": "± 317193",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 132671208,
            "range": "± 819955",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23891,
            "range": "± 242",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 134970,
            "range": "± 3427",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 280494,
            "range": "± 5000",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1733973,
            "range": "± 155464",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51357,
            "range": "± 297",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5563,
            "range": "± 116",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 199647,
            "range": "± 1196",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33873,
            "range": "± 277",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 481881,
            "range": "± 4487",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 90324,
            "range": "± 770",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 482735,
            "range": "± 24386",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3334,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2277003,
            "range": "± 17317",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2865,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23696402,
            "range": "± 243059",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 31222013,
            "range": "± 334705",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 50834032,
            "range": "± 1561467",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 197271305,
            "range": "± 4229401",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 227941268,
            "range": "± 548132",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 246118359,
            "range": "± 1980609",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 338611756,
            "range": "± 1305586",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 39905092789,
            "range": "± 437780359",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 33364675,
            "range": "± 255661",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 41094148,
            "range": "± 1170773",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 48551514,
            "range": "± 410690",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 221301827,
            "range": "± 6249540",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51722,
            "range": "± 432",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 204567,
            "range": "± 1168",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 492746,
            "range": "± 3678",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32094,
            "range": "± 95",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21589,
            "range": "± 486",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e5ba64e1eb0c2a8540f12e1e7700a54dbc82e19e",
          "message": "Merge pull request #180 from ushironoko/feat-repo-module-graph-panel\n\nAdd UML module graph pane to Repository Browser",
          "timestamp": "2026-07-31T03:16:40Z",
          "url": "https://github.com/ushironoko/octorus/commit/e5ba64e1eb0c2a8540f12e1e7700a54dbc82e19e"
        },
        "date": 1785648007833,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 634,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3175,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6385,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2033,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2275,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2541,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8817,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10359,
            "range": "± 67",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 11859,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18411,
            "range": "± 288",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 21796,
            "range": "± 475",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 25271,
            "range": "± 264",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19290,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22056,
            "range": "± 147",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 90515,
            "range": "± 580",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 90900,
            "range": "± 765",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 23307456,
            "range": "± 196047",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29684112,
            "range": "± 263697",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46552335,
            "range": "± 347404",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 131044919,
            "range": "± 806122",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 23910,
            "range": "± 317",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 136924,
            "range": "± 1924",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 282196,
            "range": "± 2582",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1429531,
            "range": "± 108736",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 52404,
            "range": "± 292",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5634,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 196064,
            "range": "± 2046",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 34136,
            "range": "± 501",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 483929,
            "range": "± 2072",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88178,
            "range": "± 946",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 482984,
            "range": "± 5829",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3479,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2252009,
            "range": "± 10265",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2834,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 23451298,
            "range": "± 112362",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30810580,
            "range": "± 522945",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49965768,
            "range": "± 325451",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 193604837,
            "range": "± 1541226",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 222560378,
            "range": "± 1289294",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 240172477,
            "range": "± 2344295",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 398267484,
            "range": "± 2704967",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 76831495124,
            "range": "± 332370017",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32736686,
            "range": "± 539697",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 40822705,
            "range": "± 318206",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 47684920,
            "range": "± 833426",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 219511054,
            "range": "± 2647074",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 52805,
            "range": "± 252",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 215336,
            "range": "± 966",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 492467,
            "range": "± 2668",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32843,
            "range": "± 220",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 22029,
            "range": "± 337",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d907b501241cc8a721c88727f88c1c3a5029fad6",
          "message": "ci: run tests on PRs and fix release rollback (#183)",
          "timestamp": "2026-08-08T23:57:03Z",
          "url": "https://github.com/ushironoko/octorus/commit/d907b501241cc8a721c88727f88c1c3a5029fad6"
        },
        "date": 1786248917791,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 641,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3235,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6565,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1961,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2330,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2546,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8834,
            "range": "± 336",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10581,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12290,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18678,
            "range": "± 192",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22445,
            "range": "± 214",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26058,
            "range": "± 573",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18761,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22373,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 92899,
            "range": "± 306",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 93247,
            "range": "± 285",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22604402,
            "range": "± 160619",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28850573,
            "range": "± 236185",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45534300,
            "range": "± 185719",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 128913380,
            "range": "± 909147",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24589,
            "range": "± 425",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 138855,
            "range": "± 4220",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 286661,
            "range": "± 3435",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1455820,
            "range": "± 163399",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 50712,
            "range": "± 225",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5082,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 195626,
            "range": "± 2467",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 31773,
            "range": "± 631",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 484161,
            "range": "± 2374",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 86208,
            "range": "± 881",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 482588,
            "range": "± 3077",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2797,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2244586,
            "range": "± 44092",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2429,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22618024,
            "range": "± 146203",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29683329,
            "range": "± 401974",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48305033,
            "range": "± 701894",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 188280491,
            "range": "± 1041297",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 214820436,
            "range": "± 1264448",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 233084857,
            "range": "± 2128196",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 388389061,
            "range": "± 1647792",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 76888632351,
            "range": "± 1235666873",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31440710,
            "range": "± 83663",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39349862,
            "range": "± 193882",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46122507,
            "range": "± 354572",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 213044911,
            "range": "± 2003946",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50814,
            "range": "± 2047",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 204579,
            "range": "± 1356",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 490497,
            "range": "± 2270",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31817,
            "range": "± 1232",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21162,
            "range": "± 402",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d907b501241cc8a721c88727f88c1c3a5029fad6",
          "message": "ci: run tests on PRs and fix release rollback (#183)",
          "timestamp": "2026-08-08T23:57:03Z",
          "url": "https://github.com/ushironoko/octorus/commit/d907b501241cc8a721c88727f88c1c3a5029fad6"
        },
        "date": 1786852066522,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 636,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3173,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6373,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2031,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2339,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2621,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9236,
            "range": "± 158",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10831,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12496,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19761,
            "range": "± 435",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22790,
            "range": "± 372",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26343,
            "range": "± 331",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19235,
            "range": "± 314",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23290,
            "range": "± 259",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 94513,
            "range": "± 1353",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 95011,
            "range": "± 1077",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22485386,
            "range": "± 127873",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28886129,
            "range": "± 174362",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 45709870,
            "range": "± 250462",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 128196041,
            "range": "± 574328",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24771,
            "range": "± 338",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 138699,
            "range": "± 1686",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 286392,
            "range": "± 3384",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1440265,
            "range": "± 109926",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 50610,
            "range": "± 488",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5226,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 191970,
            "range": "± 1080",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 31404,
            "range": "± 302",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 469968,
            "range": "± 2239",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 85296,
            "range": "± 1001",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 473077,
            "range": "± 3476",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2835,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2208242,
            "range": "± 6599",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2471,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22682130,
            "range": "± 170373",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29839044,
            "range": "± 207309",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48775870,
            "range": "± 517685",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 188723060,
            "range": "± 1205933",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 216454513,
            "range": "± 1217530",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 234239588,
            "range": "± 861169",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 394154604,
            "range": "± 1814555",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 76926438801,
            "range": "± 125137030",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31410466,
            "range": "± 243570",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39313152,
            "range": "± 270926",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 45991389,
            "range": "± 316359",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 212812161,
            "range": "± 2612838",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50437,
            "range": "± 389",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 200370,
            "range": "± 860",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 480117,
            "range": "± 2188",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31892,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21348,
            "range": "± 418",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "5327804b69effe5af12d62f2749a6ea7cfcd6af5",
          "message": "chore: bump hearth-graph to 0.2.0 (#184)\n\nhearth-graph 0.2.0 registers Vue as a bundled injection-based symbol\nlanguage, which invalidated the assumption that every registered\nlanguage carries a tags query. The registry test now accepts an\ninjections query in its place, a Vue outline snapshot locks in the new\nextraction path, and the symbol-index doc drops its stale \"Vue is not a\nsymbol language\" claim.\n\n\nClaude-Session: https://claude.ai/code/session_01V88k2Lgj3ha1T2YC9eVdpy\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-18T03:09:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/5327804b69effe5af12d62f2749a6ea7cfcd6af5"
        },
        "date": 1787453947508,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 328,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 1654,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 3342,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1241,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1486,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 1655,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 5407,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 6658,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 7719,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 10498,
            "range": "± 396",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 12824,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 16515,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 13072,
            "range": "± 806",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 13028,
            "range": "± 601",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 61074,
            "range": "± 1935",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 62563,
            "range": "± 2185",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 16815227,
            "range": "± 570071",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 21550206,
            "range": "± 742691",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 34312978,
            "range": "± 121784",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 99414065,
            "range": "± 2977806",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 15059,
            "range": "± 464",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 88997,
            "range": "± 3887",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 182396,
            "range": "± 4390",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1106930,
            "range": "± 88038",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 39326,
            "range": "± 2071",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 3703,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 142375,
            "range": "± 1320",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 21901,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 393558,
            "range": "± 21329",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 59033,
            "range": "± 3084",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 357991,
            "range": "± 16005",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 1903,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 1834670,
            "range": "± 68912",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 1600,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 16920645,
            "range": "± 131281",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 22195969,
            "range": "± 74049",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 36559965,
            "range": "± 128413",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 143723149,
            "range": "± 1171936",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 170165380,
            "range": "± 411168",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 183365390,
            "range": "± 7041999",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 283999351,
            "range": "± 7403030",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 47728485543,
            "range": "± 458555924",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 24426435,
            "range": "± 185108",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 33165357,
            "range": "± 1593181",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 35085906,
            "range": "± 2369033",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 156736643,
            "range": "± 7291646",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 39481,
            "range": "± 990",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 144011,
            "range": "± 1711",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 362527,
            "range": "± 962",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 24725,
            "range": "± 788",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 16528,
            "range": "± 564",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "15afd59f3937baae39ec0e125f59274557087a8f",
          "message": "chore: bump hearth-graph to 0.3.0 (#185)",
          "timestamp": "2026-08-23T23:30:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/15afd59f3937baae39ec0e125f59274557087a8f"
        },
        "date": 1788071798670,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 619,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3102,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6307,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1949,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2248,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2541,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8973,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10597,
            "range": "± 109",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12366,
            "range": "± 184",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18990,
            "range": "± 168",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22494,
            "range": "± 285",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26527,
            "range": "± 592",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18763,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22229,
            "range": "± 223",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 92511,
            "range": "± 7927",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 93198,
            "range": "± 248",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22769526,
            "range": "± 314140",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29501669,
            "range": "± 322403",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 47210634,
            "range": "± 640415",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 133252386,
            "range": "± 1072377",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24397,
            "range": "± 379",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 136612,
            "range": "± 2309",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 282146,
            "range": "± 4618",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1433261,
            "range": "± 114144",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 49795,
            "range": "± 306",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5059,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 194111,
            "range": "± 2285",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33506,
            "range": "± 274",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 475393,
            "range": "± 2132",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 84249,
            "range": "± 1421",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 478736,
            "range": "± 2758",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2838,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2233972,
            "range": "± 8783",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2396,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22780880,
            "range": "± 91506",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30162727,
            "range": "± 272691",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49680380,
            "range": "± 231326",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 197151797,
            "range": "± 1775074",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 215182751,
            "range": "± 1035755",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 233900740,
            "range": "± 678575",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 388099878,
            "range": "± 1576063",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 74881518825,
            "range": "± 331514252",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 32248585,
            "range": "± 196600",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39914192,
            "range": "± 151776",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 47037409,
            "range": "± 264027",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 222309582,
            "range": "± 3134016",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50104,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 210771,
            "range": "± 937",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 488604,
            "range": "± 2018",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32307,
            "range": "± 579",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21687,
            "range": "± 78",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "15afd59f3937baae39ec0e125f59274557087a8f",
          "message": "chore: bump hearth-graph to 0.3.0 (#185)",
          "timestamp": "2026-08-23T23:30:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/15afd59f3937baae39ec0e125f59274557087a8f"
        },
        "date": 1788673754859,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 620,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3102,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6232,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1950,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2240,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2531,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9042,
            "range": "± 303",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10628,
            "range": "± 120",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12326,
            "range": "± 119",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18937,
            "range": "± 232",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22355,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26059,
            "range": "± 651",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19133,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22784,
            "range": "± 188",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 92689,
            "range": "± 2276",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 92910,
            "range": "± 348",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22418110,
            "range": "± 99422",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28793962,
            "range": "± 490250",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46147474,
            "range": "± 420866",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 130748390,
            "range": "± 1159115",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24742,
            "range": "± 401",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 137526,
            "range": "± 2990",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 285761,
            "range": "± 4211",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1455592,
            "range": "± 147887",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51363,
            "range": "± 316",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5256,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 195186,
            "range": "± 2770",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 32811,
            "range": "± 515",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 475210,
            "range": "± 4618",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 84788,
            "range": "± 1248",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 475128,
            "range": "± 10320",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2846,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2228247,
            "range": "± 5791",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2411,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22530526,
            "range": "± 366791",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29658087,
            "range": "± 430631",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 48849568,
            "range": "± 181145",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 191980480,
            "range": "± 1692832",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 214015797,
            "range": "± 763803",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 232747274,
            "range": "± 2689542",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 385788606,
            "range": "± 1928939",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 74777163903,
            "range": "± 223385807",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31661832,
            "range": "± 326653",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39640074,
            "range": "± 234155",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46627607,
            "range": "± 251221",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 218313546,
            "range": "± 3171881",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50817,
            "range": "± 291",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 202675,
            "range": "± 2028",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 486209,
            "range": "± 3782",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32287,
            "range": "± 1683",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21918,
            "range": "± 101",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "15afd59f3937baae39ec0e125f59274557087a8f",
          "message": "chore: bump hearth-graph to 0.3.0 (#185)",
          "timestamp": "2026-08-23T23:30:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/15afd59f3937baae39ec0e125f59274557087a8f"
        },
        "date": 1789280029363,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 625,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3128,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6270,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1945,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2294,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2580,
            "range": "± 86",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9039,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10661,
            "range": "± 102",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12366,
            "range": "± 477",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18941,
            "range": "± 147",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22786,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26045,
            "range": "± 321",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18747,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22312,
            "range": "± 667",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 92786,
            "range": "± 369",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 93024,
            "range": "± 782",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22779871,
            "range": "± 140532",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29257101,
            "range": "± 271123",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46469319,
            "range": "± 209135",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 132707449,
            "range": "± 1940205",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24654,
            "range": "± 306",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 138618,
            "range": "± 9302",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 286492,
            "range": "± 9091",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1437426,
            "range": "± 142606",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 50387,
            "range": "± 271",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5001,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 191581,
            "range": "± 1599",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 31181,
            "range": "± 329",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 470521,
            "range": "± 2490",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 86279,
            "range": "± 903",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 476517,
            "range": "± 18936",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2800,
            "range": "± 73",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2233594,
            "range": "± 6885",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2391,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22870264,
            "range": "± 95880",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30128438,
            "range": "± 165390",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49532804,
            "range": "± 300480",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 196383121,
            "range": "± 2233659",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 219356389,
            "range": "± 1108850",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 236999201,
            "range": "± 1132516",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 391888098,
            "range": "± 3322619",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 75016567562,
            "range": "± 23952532194",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31541438,
            "range": "± 267130",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39667393,
            "range": "± 952369",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 47041093,
            "range": "± 1850846",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 218770148,
            "range": "± 4063836",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50352,
            "range": "± 1585",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 207981,
            "range": "± 1559",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 482655,
            "range": "± 23426",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 31640,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21467,
            "range": "± 88",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "15afd59f3937baae39ec0e125f59274557087a8f",
          "message": "chore: bump hearth-graph to 0.3.0 (#185)",
          "timestamp": "2026-08-23T23:30:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/15afd59f3937baae39ec0e125f59274557087a8f"
        },
        "date": 1789884996121,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 621,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3108,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6232,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1989,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2286,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2564,
            "range": "± 152",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8986,
            "range": "± 197",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10637,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12274,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19084,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22677,
            "range": "± 147",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26019,
            "range": "± 169",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18779,
            "range": "± 284",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22249,
            "range": "± 140",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 92824,
            "range": "± 1247",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 93569,
            "range": "± 463",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22445704,
            "range": "± 136114",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29106485,
            "range": "± 410940",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46000481,
            "range": "± 275676",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 131927490,
            "range": "± 1083068",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 25430,
            "range": "± 353",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 138299,
            "range": "± 3009",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 287163,
            "range": "± 3556",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1445916,
            "range": "± 111478",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 50354,
            "range": "± 419",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5088,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 192276,
            "range": "± 1363",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 31464,
            "range": "± 167",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 472748,
            "range": "± 4155",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 85328,
            "range": "± 5385",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 475719,
            "range": "± 2710",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2863,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2233994,
            "range": "± 8783",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2451,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22651179,
            "range": "± 283161",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29927840,
            "range": "± 143858",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49204059,
            "range": "± 284812",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 194674812,
            "range": "± 1074413",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 214856789,
            "range": "± 2023455",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 233221505,
            "range": "± 1118857",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 387905313,
            "range": "± 1851751",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 74765202378,
            "range": "± 312518180",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31397197,
            "range": "± 263837",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39601441,
            "range": "± 230383",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46553013,
            "range": "± 397738",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 217933816,
            "range": "± 2638870",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50518,
            "range": "± 294",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 201601,
            "range": "± 3002",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 486969,
            "range": "± 4116",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32410,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21678,
            "range": "± 55",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "15afd59f3937baae39ec0e125f59274557087a8f",
          "message": "chore: bump hearth-graph to 0.3.0 (#185)",
          "timestamp": "2026-08-23T23:30:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/15afd59f3937baae39ec0e125f59274557087a8f"
        },
        "date": 1790487418144,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 299,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 1444,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 2940,
            "range": "± 177",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 976,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1118,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 1350,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 4734,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 5562,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 6260,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 8653,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 10916,
            "range": "± 727",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 12455,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 10221,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 10883,
            "range": "± 88",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 52177,
            "range": "± 604",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 51261,
            "range": "± 1560",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 12777841,
            "range": "± 660363",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 17129985,
            "range": "± 617665",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 28571918,
            "range": "± 470455",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 80358306,
            "range": "± 2240563",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 14403,
            "range": "± 418",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 76320,
            "range": "± 1410",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 152807,
            "range": "± 3973",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 874642,
            "range": "± 55301",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 35726,
            "range": "± 810",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 3070,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 127958,
            "range": "± 6961",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 20563,
            "range": "± 479",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 341329,
            "range": "± 10186",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 41230,
            "range": "± 869",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 311964,
            "range": "± 8335",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 1678,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 1588032,
            "range": "± 31414",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 1426,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 12503131,
            "range": "± 704052",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 16566379,
            "range": "± 486733",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 27468806,
            "range": "± 389656",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 112868884,
            "range": "± 4660577",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 125310160,
            "range": "± 13989159",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 132396169,
            "range": "± 2474395",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 217060016,
            "range": "± 4039173",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 41175119670,
            "range": "± 1152600193",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 18315539,
            "range": "± 466739",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 23444736,
            "range": "± 442325",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 27263961,
            "range": "± 1712636",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 122520685,
            "range": "± 3496058",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 37737,
            "range": "± 1571",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 132578,
            "range": "± 5052",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 329917,
            "range": "± 7200",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 23031,
            "range": "± 341",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 15586,
            "range": "± 1435",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "15afd59f3937baae39ec0e125f59274557087a8f",
          "message": "chore: bump hearth-graph to 0.3.0 (#185)",
          "timestamp": "2026-08-23T23:30:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/15afd59f3937baae39ec0e125f59274557087a8f"
        },
        "date": 1791096060786,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 506,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2546,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5121,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1497,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1764,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2025,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 6759,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 8158,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 9662,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 13234,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 16028,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 18937,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 14513,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 16008,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 70399,
            "range": "± 465",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 69991,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 17796550,
            "range": "± 38798",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 22974288,
            "range": "± 358799",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 36730061,
            "range": "± 90709",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 104878553,
            "range": "± 291248",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 19746,
            "range": "± 274",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 108620,
            "range": "± 1176",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 224786,
            "range": "± 4006",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1200526,
            "range": "± 117181",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 38968,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 4203,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 135723,
            "range": "± 1011",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 23215,
            "range": "± 51",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 364340,
            "range": "± 3733",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 54539,
            "range": "± 163",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 362199,
            "range": "± 4273",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2538,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 1787918,
            "range": "± 8125",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2013,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 17970739,
            "range": "± 38984",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 23672836,
            "range": "± 382798",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 39003433,
            "range": "± 111801",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 152503160,
            "range": "± 720027",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 168751176,
            "range": "± 1547758",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 183393825,
            "range": "± 697578",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 304958016,
            "range": "± 1977017",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 58325445857,
            "range": "± 252527277",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 25134642,
            "range": "± 104597",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 31571057,
            "range": "± 1057759",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 37098226,
            "range": "± 163567",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 171728066,
            "range": "± 2655990",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 39159,
            "range": "± 454",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 139251,
            "range": "± 1344",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 380403,
            "range": "± 2497",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 25540,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 16924,
            "range": "± 80",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "15afd59f3937baae39ec0e125f59274557087a8f",
          "message": "chore: bump hearth-graph to 0.3.0 (#185)",
          "timestamp": "2026-08-23T23:30:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/15afd59f3937baae39ec0e125f59274557087a8f"
        },
        "date": 1791701941694,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 621,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3108,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6233,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2019,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2311,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2592,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 8998,
            "range": "± 232",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10615,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12214,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19040,
            "range": "± 144",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22459,
            "range": "± 121",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26165,
            "range": "± 251",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18739,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22364,
            "range": "± 196",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 92533,
            "range": "± 303",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 92880,
            "range": "± 390",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22436528,
            "range": "± 221466",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 28952958,
            "range": "± 133209",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46156100,
            "range": "± 409956",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 132696950,
            "range": "± 1090762",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24602,
            "range": "± 390",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 137173,
            "range": "± 1766",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 283916,
            "range": "± 2525",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1440932,
            "range": "± 111993",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 51238,
            "range": "± 202",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5340,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 197998,
            "range": "± 1225",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33742,
            "range": "± 308",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 477295,
            "range": "± 11275",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 89403,
            "range": "± 749",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 482464,
            "range": "± 3135",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2908,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2241042,
            "range": "± 16701",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2477,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22657141,
            "range": "± 157666",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 29828615,
            "range": "± 213432",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 49380287,
            "range": "± 490728",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 197185923,
            "range": "± 1621900",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 215573360,
            "range": "± 808389",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 233812595,
            "range": "± 2969169",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 387367470,
            "range": "± 3199429",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 74832251909,
            "range": "± 896096342",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31998207,
            "range": "± 294870",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 40240003,
            "range": "± 1432095",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 47274229,
            "range": "± 392485",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 221810028,
            "range": "± 3654978",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 51271,
            "range": "± 644",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 208742,
            "range": "± 3978",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 488037,
            "range": "± 1932",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32684,
            "range": "± 1041",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21988,
            "range": "± 68",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "15afd59f3937baae39ec0e125f59274557087a8f",
          "message": "chore: bump hearth-graph to 0.3.0 (#185)",
          "timestamp": "2026-08-23T23:30:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/15afd59f3937baae39ec0e125f59274557087a8f"
        },
        "date": 1792302807672,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 620,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3105,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6227,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2034,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2312,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2607,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9010,
            "range": "± 114",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10654,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12409,
            "range": "± 222",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 18931,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22342,
            "range": "± 272",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26069,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 18753,
            "range": "± 535",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22322,
            "range": "± 209",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 92849,
            "range": "± 11997",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 92557,
            "range": "± 470",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 22675241,
            "range": "± 268338",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 29077611,
            "range": "± 209678",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 46482816,
            "range": "± 321952",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 133721607,
            "range": "± 920087",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24907,
            "range": "± 493",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 140677,
            "range": "± 1326",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 292062,
            "range": "± 3932",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1469843,
            "range": "± 111065",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 50837,
            "range": "± 137",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 5178,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 196645,
            "range": "± 654",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 33172,
            "range": "± 634",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 479951,
            "range": "± 2505",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 89107,
            "range": "± 556",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 480628,
            "range": "± 3098",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 2873,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2249644,
            "range": "± 13054",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2402,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 22903684,
            "range": "± 169850",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 30414862,
            "range": "± 917876",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 50235997,
            "range": "± 324059",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 196611025,
            "range": "± 1019487",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 215455008,
            "range": "± 612419",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 233494353,
            "range": "± 2507489",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 389538476,
            "range": "± 2566967",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 74788057202,
            "range": "± 381772658",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 31262102,
            "range": "± 231412",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 39343787,
            "range": "± 688421",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 46355631,
            "range": "± 337713",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 215328555,
            "range": "± 2724072",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 50661,
            "range": "± 283",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 203526,
            "range": "± 1455",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 485068,
            "range": "± 1591",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32010,
            "range": "± 531",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 21851,
            "range": "± 69",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "15afd59f3937baae39ec0e125f59274557087a8f",
          "message": "chore: bump hearth-graph to 0.3.0 (#185)",
          "timestamp": "2026-08-23T23:30:00Z",
          "url": "https://github.com/ushironoko/octorus/commit/15afd59f3937baae39ec0e125f59274557087a8f"
        },
        "date": 1792904688908,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 308,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 1535,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 3129,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1061,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1199,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 1375,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 4762,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 5534,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 6320,
            "range": "± 613",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 9204,
            "range": "± 268",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 10396,
            "range": "± 367",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 12096,
            "range": "± 454",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 9909,
            "range": "± 362",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 10082,
            "range": "± 155",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 47467,
            "range": "± 357",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 47068,
            "range": "± 809",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 12240542,
            "range": "± 146444",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 15863519,
            "range": "± 256541",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 25347761,
            "range": "± 296921",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 73662303,
            "range": "± 1909507",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 13077,
            "range": "± 107",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 74957,
            "range": "± 2056",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 151228,
            "range": "± 3256",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 825899,
            "range": "± 21554",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 36029,
            "range": "± 293",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 3094,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 125476,
            "range": "± 1518",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 19377,
            "range": "± 1304",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 312975,
            "range": "± 10162",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 43560,
            "range": "± 486",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 315237,
            "range": "± 23691",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 1618,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 1594608,
            "range": "± 50263",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 1437,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 12384761,
            "range": "± 271630",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 17250185,
            "range": "± 507446",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 28277148,
            "range": "± 3410317",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 123158141,
            "range": "± 3618039",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 129589048,
            "range": "± 2511240",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 130461644,
            "range": "± 3201362",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 227984710,
            "range": "± 6926196",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 42510626115,
            "range": "± 1056592436",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 19229575,
            "range": "± 546034",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 23809522,
            "range": "± 888342",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 28156885,
            "range": "± 519551",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 128138630,
            "range": "± 3504946",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 38881,
            "range": "± 2081",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 138594,
            "range": "± 11353",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 336978,
            "range": "± 3545",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 24235,
            "range": "± 2440",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 16305,
            "range": "± 378",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "c8119c96bc7a5b6d52a8e97976b3b7e057614d61",
          "message": "chore: bump version to 0.7.3 (#219)\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>",
          "timestamp": "2026-10-29T04:58:54Z",
          "url": "https://github.com/ushironoko/octorus/commit/c8119c96bc7a5b6d52a8e97976b3b7e057614d61"
        },
        "date": 1793517590757,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 620,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 3104,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 6227,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2011,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2309,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2568,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9141,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 11086,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12360,
            "range": "± 87",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19658,
            "range": "± 141",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22839,
            "range": "± 730",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 26073,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19091,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 24202,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/200",
            "value": 70096,
            "range": "± 537",
            "unit": "ns/iter"
          },
          {
            "name": "browse_render/30000",
            "value": 70673,
            "range": "± 643",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/100",
            "value": 3374572,
            "range": "± 21203",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/500",
            "value": 9652492,
            "range": "± 68366",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/1000",
            "value": 26095374,
            "range": "± 118628",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache/5000",
            "value": 109641615,
            "range": "± 850490",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_warm_pool/100",
            "value": 3362217,
            "range": "± 10834",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_warm_pool/500",
            "value": 9695246,
            "range": "± 35615",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_warm_pool/1000",
            "value": 26347088,
            "range": "± 154160",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_warm_pool/5000",
            "value": 109688548,
            "range": "± 841523",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/100",
            "value": 24081,
            "range": "± 256",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/500",
            "value": 136337,
            "range": "± 1681",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/1000",
            "value": 284594,
            "range": "± 3917",
            "unit": "ns/iter"
          },
          {
            "name": "diff_cache/build_cache_no_highlight/5000",
            "value": 1431077,
            "range": "± 13144",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/100",
            "value": 52304,
            "range": "± 338",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/100",
            "value": 6165,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/500",
            "value": 190776,
            "range": "± 1300",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/500",
            "value": 35884,
            "range": "± 354",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/span_clone/1000",
            "value": 453476,
            "range": "± 2677",
            "unit": "ns/iter"
          },
          {
            "name": "selected_line/borrowed_spans/1000",
            "value": 88692,
            "range": "± 1368",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/1000",
            "value": 456743,
            "range": "± 2884",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/1000",
            "value": 3373,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/all_lines/5000",
            "value": 2205482,
            "range": "± 11558",
            "unit": "ns/iter"
          },
          {
            "name": "visible_range/visible_borrowed/5000",
            "value": 2892,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/100",
            "value": 3574204,
            "range": "± 12217",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/500",
            "value": 10692302,
            "range": "± 52014",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/1000",
            "value": 29495804,
            "range": "± 138332",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_rust/10000",
            "value": 176313430,
            "range": "± 1047667",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/100",
            "value": 4463509,
            "range": "± 15135",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/500",
            "value": 22164246,
            "range": "± 134363",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/1000",
            "value": 181063836,
            "range": "± 5269368",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_haskell/10000",
            "value": 76893662689,
            "range": "± 118569600",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/100",
            "value": 2699593,
            "range": "± 7854",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/500",
            "value": 10710773,
            "range": "± 117906",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/1000",
            "value": 17476467,
            "range": "± 126986",
            "unit": "ns/iter"
          },
          {
            "name": "highlighter/tree_sitter_vue/10000",
            "value": 184200899,
            "range": "± 1642863",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/100",
            "value": 53014,
            "range": "± 179",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/500",
            "value": 201483,
            "range": "± 689",
            "unit": "ns/iter"
          },
          {
            "name": "archive/selected_line/line_style/1000",
            "value": 464666,
            "range": "± 45887",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/1000",
            "value": 32637,
            "range": "± 191",
            "unit": "ns/iter"
          },
          {
            "name": "archive/visible_range/visible_only/5000",
            "value": 22530,
            "range": "± 103",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "b0c8989f886a249177fe8f748b8403a3bf008c1a",
          "message": "fix(ui): show GRAPH (opening…) and the list selection bar (#233)\n\n* fix(browse): title the waiting graph pane GRAPH (opening…)\n\nThe waiting pane passed an empty label, so a focused title kept the\nword Graph in its original case. The label and the detail are separate\nnow, matching the loading pane.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n* fix(ui): paint symbol and graph selection with the list mark\n\nThe symbol popup and the selected graph node used black on cyan.\nBoth now use the same bar and bold row style as the PR list and the\nfile list. NO_COLOR still shows the bar, with no background fill.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n* test(config): drop the redundant invalid theme color sweep\n\nempty_local_theme_tables_are_not_local_overrides already rejects every\ninvalid theme color key and checks that the theme stays untouched.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n* fix(ui): size the symbol popup from its pad and border\n\nThe popup width added 6 and the height added 2. Both now follow the\nname padding and the border thickness, so the caption is gone.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n* fix(ui): fit symbol names and scrolled clicks in the popup\n\nThe selection bar took two columns the width math ignored, so the\nlongest name sat on the frame. Width now uses display columns, the\nbar, and a trailing gap, and a narrow popup truncates the name with\nan ellipsis. The list keeps its own offset, and a click uses that\nsymbol index.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n* test(config): sweep every theme color key again\n\nThe loop over THEME_COLOR_KEYS stays, so a new key is rejected with\nthe rest when its value cannot be parsed.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n* fix(browse): replace only the graph spine with the selection bar\n\nThe bar takes the first column of the connector, so Dependencies\nreads ▌─▶ and Dependents reads ▌─┤ or ▌─┘. A pane narrower than\nseven columns has no connector, and the selected box stays intact.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n* fix(ui): pad the symbol popup the way the list gutter does\n\nThe row is the name plus the trailing pad. The width adds the\ndisplay width, the two-column bar, that pad, and the border.\nA selected row is ▌, one space, and the name.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>",
          "timestamp": "2026-11-02T14:02:27Z",
          "url": "https://github.com/ushironoko/octorus/commit/b0c8989f886a249177fe8f748b8403a3bf008c1a"
        },
        "date": 1794114351702,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 508,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2542,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5092,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2082,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2317,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2521,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9263,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 10500,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 11713,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 19655,
            "range": "± 346",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 22150,
            "range": "± 174",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 24825,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 19400,
            "range": "± 157",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 22157,
            "range": "± 159",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e3b7c4385563ac7e76b58c82d027e7d0d17d7aca",
          "message": "Keep full diff highlight on the viewed file; cancel on switch and bound prefetch (#270)\n\n* Cap and cancel diff syntax highlighting\n\nA highlight in spawn_blocking could not be stopped, and one slow file\nstalled every file queued behind it. Skip highlighting above 8 MiB or\n100k lines, abort a query that runs past one second or the match limit,\nand drop a cancelled result instead of applying it.\n\nThe plain diff still renders immediately and is what stays on screen\nwhen the cap or the budget trips.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n* Keep full highlight on the file being viewed\n\nThe size cap and the one-second budget stopped a large diff from ever\nreplacing its plain coloring. Those limits now apply only to prefetch.\nThe viewed file still cancels when the user switches away, and it does\nnot set QueryCursor's match limit, which cannot be raised past 65536.\n\nPrefetch may still time out or skip a huge patch, publish the plain\ndiff, and continue. Opening that file starts an uncapped highlight.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>",
          "timestamp": "2026-11-13T06:27:05Z",
          "url": "https://github.com/ushironoko/octorus/commit/e3b7c4385563ac7e76b58c82d027e7d0d17d7aca"
        },
        "date": 1794720542070,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 411,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2061,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 4134,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1492,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1731,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 1979,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 6709,
            "range": "± 210",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 7924,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 9112,
            "range": "± 85",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 13371,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 15797,
            "range": "± 115",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 18259,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 14500,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 15764,
            "range": "± 1364",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f0ba7614bc248de7b2bfb583a133125acf7748e2",
          "message": "Highlight deep syntax trees with depth-bounded queries (#284)\n\n* Highlight deep syntax trees with depth-bounded queries\n\nError-recovered Haskell nests apply-chains thousands deep, and a\ntree-sitter query cursor then costs nodes times depth. Past a depth of\n256, run the highlight query from every eighth level with\nset_max_start_depth(8) and replay captures in whole-cursor order.\nShallower files keep the original single cursor.\n\nRefs #190.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n* Bound slab-query memory and match whole-cursor capture order\n\nSlab queries now run only for a narrow chain deeper than 512, pack\nmatches into one arena, and dedupe only against the parent slab. Bushy\nand ordinary files stay on the original cursor. The finish byte is read\nthrough QueryCursor::into_raw, tree-sitter is pinned to 0.26.11, and a\nfailed layout probe falls back to the whole-tree cursor. Raw capture\norder matches that cursor.\n\nRefs #190.\n\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>",
          "timestamp": "2026-11-17T15:26:03Z",
          "url": "https://github.com/ushironoko/octorus/commit/f0ba7614bc248de7b2bfb583a133125acf7748e2"
        },
        "date": 1795326410697,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 238,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 1162,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 2310,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1068,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1176,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 1294,
            "range": "± 222",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 4583,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 5340,
            "range": "± 258",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 5978,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 8829,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 10453,
            "range": "± 178",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 11823,
            "range": "± 192",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 9829,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 10479,
            "range": "± 269",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/100/start/5",
            "value": 9,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/100/middle/50",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/100/end/95",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/500/start/5",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/500/middle/250",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/500/end/495",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/1000/start/5",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/1000/middle/500",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/1000/end/995",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/indexed/1000",
            "value": 43783,
            "range": "± 2987",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/linear/1000",
            "value": 757467,
            "range": "± 16234",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/indexed/100000",
            "value": 9867590,
            "range": "± 113536",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/linear/100000",
            "value": 205523232,
            "range": "± 2506093",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/indexed/1000000",
            "value": 83298598,
            "range": "± 2001916",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/linear/1000000",
            "value": 1049181456,
            "range": "± 43842384",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "ushironoko",
            "username": "ushironoko",
            "email": "apple19940820@gmail.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ef62b7db171e7fb072f41db10df741f71539f3e9",
          "message": "chore: bump version to 0.7.5 (#289)\n\nCo-authored-by: Cursor Agent <cursoragent@cursor.com>\nCo-authored-by: ushironoko <ushironoko@users.noreply.github.com>",
          "timestamp": "2026-11-25T01:13:36Z",
          "url": "https://github.com/ushironoko/octorus/commit/ef62b7db171e7fb072f41db10df741f71539f3e9"
        },
        "date": 1795933162034,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 516,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 2582,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 5192,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 2034,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 2368,
            "range": "± 281",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 2638,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 9394,
            "range": "± 83",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 11065,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 12763,
            "range": "± 154",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 20162,
            "range": "± 134",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 23515,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 27309,
            "range": "± 257",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 20087,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 23610,
            "range": "± 129",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/100/start/5",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/100/middle/50",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/100/end/95",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/500/start/5",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/500/middle/250",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/500/end/495",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/1000/start/5",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/1000/middle/500",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/1000/end/995",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/indexed/1000",
            "value": 118814,
            "range": "± 218",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/linear/1000",
            "value": 1976857,
            "range": "± 24877",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/indexed/100000",
            "value": 14108582,
            "range": "± 34446",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/linear/100000",
            "value": 280868086,
            "range": "± 680869",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/indexed/1000000",
            "value": 123113513,
            "range": "± 466111",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/linear/1000000",
            "value": 1439221082,
            "range": "± 3504391",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "fe1ddb4e4e0b791662b7bfc9c771d2e371d7c048",
          "message": "chore(deps): bump the cargo-minor-patch group across 1 directory with 4 updates (#294)\n\nBumps the cargo-minor-patch group with 4 updates in the / directory: [toml](https://github.com/toml-rs/toml), [anyhow](https://github.com/dtolnay/anyhow), [jiff](https://github.com/BurntSushi/jiff) and [cc](https://github.com/rust-lang/cc-rs).\n\n\nUpdates `toml` from 1.2.1+spec-1.1.0 to 1.2.3+spec-1.1.0\n- [Commits](https://github.com/toml-rs/toml/compare/toml-v1.2.1...toml-v1.2.3)\n\nUpdates `anyhow` from 1.0.104 to 1.0.105\n- [Release notes](https://github.com/dtolnay/anyhow/releases)\n- [Commits](https://github.com/dtolnay/anyhow/compare/1.0.104...1.0.105)\n\nUpdates `jiff` from 1.0.1 to 1.0.3\n- [Changelog](https://github.com/BurntSushi/jiff/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/BurntSushi/jiff/compare/1.0.1...1.0.3)\n\nUpdates `cc` from 1.11.2 to 1.12.0\n- [Release notes](https://github.com/rust-lang/cc-rs/releases)\n- [Changelog](https://github.com/rust-lang/cc-rs/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/rust-lang/cc-rs/compare/cc-v1.11.2...cc-v1.12.0)\n\n---\nupdated-dependencies:\n- dependency-name: toml\n  dependency-version: 1.2.3+spec-1.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: cargo-minor-patch\n- dependency-name: anyhow\n  dependency-version: 1.0.105\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: cargo-minor-patch\n- dependency-name: jiff\n  dependency-version: 1.0.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: cargo-minor-patch\n- dependency-name: cc\n  dependency-version: 1.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: cargo-minor-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-02T04:31:34Z",
          "url": "https://github.com/ushironoko/octorus/commit/fe1ddb4e4e0b791662b7bfc9c771d2e371d7c048"
        },
        "date": 1796538595093,
        "tool": "cargo",
        "benches": [
          {
            "name": "diff_parsing/classify_line/header",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_diff",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_plus",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/meta_minus",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/added",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/removed",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line/context_long",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/100",
            "value": 258,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/500",
            "value": 1282,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/classify_line_batch/1000",
            "value": 2638,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/start/5",
            "value": 1518,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/middle/50",
            "value": 1747,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/100/end/95",
            "value": 1934,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/start/5",
            "value": 6834,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/middle/250",
            "value": 7973,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/500/end/495",
            "value": 9039,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/start/5",
            "value": 13546,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/middle/500",
            "value": 15899,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info/1000/end/995",
            "value": 19856,
            "range": "± 170",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/simple",
            "value": 15047,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/get_line_info_complexity/complex",
            "value": 15888,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/100/start/5",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/100/middle/50",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/100/end/95",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/500/start/5",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/500/middle/250",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/500/end/495",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/1000/start/5",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/1000/middle/500",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/patch_lookup_line/1000/end/995",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/indexed/1000",
            "value": 89025,
            "range": "± 175",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/linear/1000",
            "value": 2084766,
            "range": "± 2357",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/indexed/100000",
            "value": 11806490,
            "range": "± 49759",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/linear/100000",
            "value": 258170949,
            "range": "± 269413",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/indexed/1000000",
            "value": 111796148,
            "range": "± 287742",
            "unit": "ns/iter"
          },
          {
            "name": "diff_parsing/comment_positions/linear/1000000",
            "value": 1359555319,
            "range": "± 1401871",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}