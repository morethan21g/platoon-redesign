# Handoff: Platoon Interview Notes — Apple-style Redesign

## Overview
This package contains a redesign of Platoon's **Interview List** and **Interview Note Detail** pages. The design modernizes the service with a professional, minimalist Apple-inspired aesthetic (inspired by macOS Finder / Mail), improving hierarchy, readability, and the density of the split-view reading experience.

## About the Design Files
The files in this bundle are **design references created in HTML/JSX** — interactive prototypes showing intended look and behavior, not production code to copy directly. The task is to **recreate these designs in the target codebase's existing environment** (likely a React/Next.js web app) using its established component library, routing, and state-management patterns. Use the JSX as a style and structure guide; do not ship it as-is.

## Fidelity
**High-fidelity (hifi)** — final colors (oklch-based neutral/accent tokens), typography, spacing, and interactions are all defined. Implement pixel-perfect using the codebase's existing primitives.

## Screens

### 1. Interview List
- **Purpose**: Browse, sort, filter, and bulk-act on interview recordings.
- **Layout**:
  - **Sidebar** (240px, collapsible to 56px): nav (Home, Expert Sourcing, Interviews [active], Call Logs, Settings), user chip at bottom.
  - **Topbar** (44px): breadcrumb "Interviews / Default", search (⌘K), sort pill, new-interview button.
  - **Main**: table with sticky 13-column grid header (Checkbox, Name, Type, Job Title, Company, Network, Cost, Created By, Status, Date, Duration, Menu). Zebra-free; hover tint = 6% accent.
  - Row heights: 48px (comfortable) / 40px (compact) controlled by Tweak.

### 2. Interview Note Detail — Split View
- **Top chrome** (header): breadcrumb + "Interviews" back link, title (22/600, -0.4 tracking), subtitle, meta row (duration, date, interviewer, network chip).
- **Left pane** (primary content): tabs [Q&A script · Key summary · Full note] on 46px toolbar, then scrollable content.
  - "Show unreferenced" toggle on the right of the tabs.
  - Download button (icon) opens a **NoteDownloadPanel** popover with radio {Text, Text for Prompting, Word, Excel} + [Download] [Send to email] buttons.
- **Right pane** (transcript): fixed width ~420px, header with "Transcript", language/line-count chip, download menu; sticky bottom **AudioPlayerA** (play/scrub/speed).

#### Q&A Script tab (main readable artifact)
- Category heading (15/600).
- **Question** (level 1): 13.5/550, `--text`, left 4px accent bar alongside.
- **Answer bullets** (level 2): 13/normal, **`--text` (full contrast)**, 1.65 line-height, 4px bottom margin, 4×4 dot marker (`--text-2`), inline TimestampPill at end.
- **No depth beyond 2** — enforce flat bullet list under each question.

#### Key Summary tab
- Flat bullet list (nested allowed). No executive-summary paragraph.
- Item cards: 22×22 accent tile + title (13.5/600) + body (13, `--text-2`).

#### Full Note tab
- Category → nested bullets (prose style). 13.5/1.75, body in `--text-2` with `<b>` highlights in `--text`.

### 3. TimestampPill (custom component)
- Renders a timestamp like `02:51` as a pill after bullets / questions.
- **Multi-ref support**: if a bullet has `refs: ['02:51', '04:12', '07:30']`, the pill shows a count badge `1/3`. Clicking cycles (`1/3 → 2/3 → 3/3 → 1/3`).
- On click: `onShowRefs(refs, idx)` — parent marks those transcript lines and scrolls to the active one.

### 4. Transcript Ref Navigation
- When refs are selected, a **banner** appears at the top of transcript: `{N} references highlighted` + `×` to clear.
- Each referenced line in the transcript gets a `ref 1`, `ref 2`... badge (top-right, accent fill) + subtle accent tint background + accent left-border. The first ref auto-scrolls into view; clicking the cycle pill jumps to subsequent refs.
- Active (audio-playing) line: stronger accent background + left border + pulsing dot.

## Interactions & Behavior
- **Row click** in list → navigate to detail. **Checkbox click** toggles selection, stops propagation.
- **Tabs** in detail: state-only; content swap, no URL change in mock.
- **Audio scrub**: clicking the bar sets time; playing advances `t` every 100ms × speed. Active transcript line auto-scrolls into view.
- **TimestampPill click**: cycles refs when multi, single-jump when mono. Sets selected bullet highlight + transcript refs.
- **Sidebar "Interviews"** when on detail → returns to list.
- **Transitions**: backgrounds 120ms ease, scroll `behavior: 'smooth'`.

## State Management
- `view: 'list' | 'detail'`, `openRow: id`.
- `selectedIds: Set<string>` — list page bulk selection.
- `tab: 'qa' | 'summary' | 'fullnote'`.
- `selectedRefs: string[]` — timestamps currently highlighted in transcript.
- `audio: { t, total, playing, speed }` via `useAudioPlayer(totalSec)`.
- Tweaks (persisted via host bridge): `globalTheme` (light/dark), `accent` (blue/violet/emerald/amber — map to oklch in `themeA`), `density` (compact/comfortable).

## Design Tokens (CSS vars set by `themeA(theme, accent)`)

### Dark theme
- `--bg`: `oklch(16% 0.006 260)`
- `--surface`: `oklch(20% 0.006 260)`
- `--surface-2`: `oklch(24% 0.008 260)`
- `--surface-3`: `oklch(30% 0.01 260)`
- `--border`: `oklch(30% 0.008 260)`
- `--text`: `oklch(97% 0.004 260)`
- `--text-2`: `oklch(72% 0.008 260)`
- `--text-3`: `oklch(55% 0.01 260)`

### Light theme
- `--bg`: `oklch(98.5% 0.003 260)`
- `--surface`: `#fff`
- `--surface-2`: `oklch(96% 0.004 260)`
- `--text`: `oklch(20% 0.01 260)`
- `--text-2`: `oklch(44% 0.008 260)`
- `--text-3`: `oklch(60% 0.006 260)`

### Accents (oklch)
- Blue: `oklch(62% 0.18 250)` / hover `oklch(56% 0.19 250)`
- Indigo: `oklch(58% 0.18 280)`
- Graphite: `oklch(55% 0.02 270)`

### Semantic
- Success `oklch(72% 0.14 150)` · Warning `oklch(78% 0.14 70)` · Danger `oklch(68% 0.18 25)`
- Speaker colors: `--expert` `oklch(72% 0.12 200)`, `--analyst` `oklch(74% 0.13 85)`

### Typography
- Display/UI: `"SF Pro Display", -apple-system, BlinkMacSystemFont`
- Text: `"SF Pro Text", -apple-system`, Korean: `"Pretendard Variable", "Apple SD Gothic Neo"`
- Mono (timestamps, numerics): `ui-monospace, "SF Mono", monospace`
- Use `font-variant-numeric: tabular-nums` everywhere numbers align (times, costs, IDs).
- Letter-spacing: -0.4 on H1, -0.2 on H2, -0.1 on body-large; 0 on body; 0.4–0.5 uppercase on micro-labels.

### Spacing / radii
- Radius: 4 (micro), 6 (button), 7 (nav item), 8 (card row), 10 (panel), 14 (window).
- Row heights: 40/48. Toolbar heights: 44/46.

## Assets
No raster assets. All icons are inline SVG (`<Icon name="...">` from `primitives.jsx`). Ported icons: home, user, folder, phone, settings, menu, search, cmd, plus, check, chevron-left/right/down, dots, clock, calendar, play, pause, download, mail, file-text, file-doc, file-xls, audio-file, speaker-wave, refresh, x, edit.

## Files in this handoff
- `Platoon Variation A.html` — runnable single-file prototype.
- `src/primitives.jsx` — Icon, Btn, Chip, tokens.
- `src/data.jsx` — sample `INTERVIEW_LIST`, `INTERVIEW_DETAIL`, `NAV_ITEMS`.
- `src/variation-a-shell.jsx` — `AppA`, `SidebarA`, `TopbarA`, `InterviewListA`, `themeA`.
- `src/variation-a-detail.jsx` — `InterviewDetailA`, `AudioPlayerA`, `QAScriptA`, `SummaryA`, `FullNoteA`, `TimestampPill`, `NoteDownloadPanel`, `TranscriptDownloadMenu`.

Open the HTML file directly in a browser to view the prototype; it loads React/Babel from CDN.
