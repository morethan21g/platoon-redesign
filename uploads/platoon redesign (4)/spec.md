# Spec — Mobile Meeting Note

Detailed component-by-component spec for the mobile interview detail screen. Pair with `tokens.md` (visual values) and the screenshots in `reference/`.

For source-of-truth code see `source/mobile-meeting-detail.jsx` (+ `mobile-meeting-shared.jsx`, `mobile-meeting-drawer.jsx`).

---

## Component tree

```
<App theme={theme}>                                ← root, applies token CSS vars
├─ <PhoneFrame>                                    ← (mock only — production renders fullscreen)
└─ <MeetingNotePage>
   ├─ <AppHeader onMenu>                           ← Platoon mark + ☰
   ├─ <NoteHeader scrollTop>                       ← collapses with scroll
   │  ├─ breadcrumb row + (collapsed: share btn)
   │  ├─ subtitle
   │  └─ meta row: date · duration · share
   ├─ <TabBar tabs activeId onChange>
   ├─ <TabBody onScroll bodyRef>                   ← scroll container
   │  └─ {one of} <QAView | KeyView | FullView | TranscriptView>
   ├─ {activeTab === 'transcript'} <AudioPlayer/>  ← sticky bottom
   └─ <SideDrawer open onClose theme onToggleTheme>
```

---

## Data model

Match the existing FastAPI shape from `interviews-v2/[id]`. The mockup uses this minimum set:

```ts
type Note = {
  breadcrumb: [string, string];     // [project, interview]
  title: string;
  subtitle: string;                 // one-line summary
  duration: string;                 // "00:55:54"
  durationSec: number;              // 3354
  date: string;                     // "Apr 28, 2026"

  speakers: { id: string; label: string; role: 'expert' | 'analyst' }[];

  qa: {
    id: string;
    ts: string;                     // mm:ss
    q: string;
    bullets: { text: string; ts?: string }[];
  }[];

  keySummary: { title: string; text: string }[];

  fullNote: {
    id: string;
    title: string;
    items: {
      id: string;
      by: string[];                 // speaker ids
      headline: string;
      ts: string;
      subs?: { text: string; ts?: string; by?: string[] }[];
    }[];
  }[];

  transcript: {
    speakerId: string;
    ts: string;
    text: string;
  }[];
};
```

Sample data: `source/mobile-meeting-data.jsx`.

---

## 1) App Header

- **Sticky** at top of viewport. Height ~56px. `border-bottom: 1px solid var(--border)`.
- Left: Platoon mark (the small "P" rounded-square) + wordmark "Platoon".
- Right: 40×40 hamburger button. `aria-label="Open menu"`. On tap → opens side drawer.
- Background: `var(--bg)`. No shadow (border carries the seam).

---

## 2) Note Header — collapse-on-scroll

Three rows when fully expanded:

1. **Breadcrumb**: `{root} › {leaf}`. Root truncates at `max-width: 90px` (ellipsis); leaf takes remaining width. Both `font-size: 13`, root `var(--text-3)`, leaf `var(--text)`.
2. **Subtitle** (one-line summary): `font-size: 13`, `color: var(--text-2)`, `line-height: 1.45`. Wraps to 2 lines if needed.
3. **Meta row**: `📅 {date}` · `🕐 {duration}` · spacer · 32×32 share button (icon-only, bordered, square with `border-radius: 7`).

### Collapse behavior

Driven by the tab body's `scrollTop`:

```
collapse = clamp(scrollTop / 80, 0, 1)   // 0 = expanded, 1 = collapsed
```

When `collapse > 0`:

- The expandable region (subtitle + meta row + share) **collapses**: `height: (1 - collapse) * 80`, `opacity: max(0, 1 - collapse * 1.4)`, `transform: translateY(-collapse * 6px)`. `pointer-events: none` once `collapse > 0.3`.
- A **compact share button** (28×28) fades in inline next to the breadcrumb: `opacity: max(0, (collapse - 0.5) * 2)`, `max-width: 0 → 28`, `margin-left: -8 → 0`. Becomes interactive at `collapse > 0.7`.
- The breadcrumb's own `margin-bottom` shrinks: `6 + collapse * 4`.

⚠️ The earlier design also showed an inline duration here on collapse — **that was removed**. Only the share button appears in collapsed state.

---

## 3) Tab Bar

- Sticky directly under the (collapsing) note header.
- `display: flex; overflow-x: auto;` — horizontally scrollable on smaller widths.
- Each tab: `padding: 14px 14px`, transparent background, no border.
- **Inactive**: `color: var(--text-2)`, `font-weight: 450`.
- **Active**: `color: var(--accent)`, `font-weight: 600`, with a 2px accent underline inset 14px from each side, sitting on the bar's bottom border.
- **Labels** (display literally — these are intentionally truncated):
  - `Q&A Scr..` (id: `qa`)
  - `Key Sum..` (id: `key`)
  - `Full Note` (id: `full`)
  - `Transcript` (id: `transcript`)
- Default tab: `full`.

---

## 4) Tab Bodies

Common: scrolling container, padding `18px 18px 4px`. The container's `padding-bottom` is `70px` when audio player is visible (`tab === 'transcript'`), else `16px`.

### 4a) Full Note (`<MmFullView>`)

For each section in `note.fullNote`:

- **H2 title** — 19/700/1.35, color `var(--text)`. `margin: 0 0 14px`.
- For each item:
  - Top-level bullet: solid 5×5px disc (`var(--text)`), `gap: 10px`, top-aligned. Headline 15/600/1.55, color `var(--text)`, with inline `<TimestampBtn>` after the text.
  - Sub-bullets: hollow 5×5 ring (`1.2px solid var(--text-2)`), indented 6px, `gap: 10px`. Text 14/400/1.55, color `var(--text-2)`. Optional small timestamp.
- `margin-bottom: 28` between sections, `margin-bottom: 18` between items, `margin-bottom: 8` between sub-bullets.

### 4b) Q&A Screening (`<MmQAView>`)

For each Q&A:

- Card: `bg: var(--surface)`, `border: 1px solid var(--border)`, `radius: 14`, `padding: 14px 16px`, `margin-bottom: 14`.
- Header row: 22×22 circular badge `Q` (`bg: var(--accent-soft)`, `color: var(--accent)`, 11/700) + question text 14/600/1.45 `color: var(--text)` + optional inline timestamp.
- Bullets below: standard 4×4 disc (`var(--text-3)`), text 13.5/400/1.55 `color: var(--text-2)`, optional timestamp.

### 4c) Key Summary (`<MmKeyView>`)

For each item (numbered 1, 2, 3):

- Card: same chrome as Q&A card.
- Left: 22×22 circular badge with index (`1`, `2`, `3`) — same accent-soft styling.
- Right: title 14/600/1.4 + body 13/400/1.55 `color: var(--text-2)`.

### 4d) Transcript (`<MmTransView>`)

For each line:

- Speaker pill row: 8×8 colored dot (`var(--analyst)` or `var(--expert)` based on speakerId) + speaker label 12.5/600 + monospace timestamp 11.5 `var(--text-3)` + 14×14 jump button (▶︎) + 14×14 copy button.
- Text below: 14/400/1.55, color `var(--text-2)`.
- The **active line** (whose `ts` ≤ current playback time and whose successor's `ts` > playback time) gets:
  - background: `var(--accent-soft)` extending full-width with 8px horizontal padding, `border-radius: 10`.
  - speaker label color: `var(--accent)`.
  - text color: `var(--text)`.
- Lines have `margin-bottom: 18`.

---

## 5) Audio Player (Transcript only)

Sticky at viewport bottom. Layout (left → right):

1. **Play/Pause button** — 38×38, `border-radius: 999px`, `bg: var(--accent)`, `color: white`. Icon swaps between `play` and `pause`.
2. **Time** — `{currentTime} / {totalTime}` mm:ss tabular-nums, 13/500.
3. **Scrubber** — flex 1, custom range input. Track `var(--surface-3)`, fill `var(--accent)`, thumb 14×14 white circle with 1px accent border.
4. **Back 15s** — ghost icon button.
5. **Fwd 15s** — ghost icon button.
6. **Speed pill** — `1x`/`1.25x`/`1.5x`/`2x`/`0.75x` cycle on tap. Pill: `height: 26px`, `padding: 0 8px`, `bg: var(--surface-2)`, `color: var(--text-2)`, mono.

Container chrome: `bg: var(--surface)`, `border-top: 1px solid var(--border-strong)`, `padding: 10px 14px`.

State: `t` (seconds), `playing`, `rate`. Persist `t` to `localStorage` per-interview-id between sessions.

Behavior:

- Tapping a timestamp pill anywhere in the page sets `t = parseTs(ts)`, switches to Transcript tab, and starts playback.
- Tapping a transcript line's jump button does the same.

---

## 6) Side Drawer

Triggered by AppHeader's hamburger.

- Width: `min(84vw, 320px)`. Slides in from left.
- Backdrop: `rgba(0,0,0,0.5)`, fades in over 280ms.
- Content sections:
  - Top: drawer header w/ Platoon mark + close (×) button.
  - Nav list: items like `Home`, `Projects`, `Tags`, `Settings`. Active item: `bg: var(--accent-soft)`, `color: var(--accent)`. Each item is `padding: 12px 14px`, `border-radius: 8`, with leading icon.
  - Footer (sticks to bottom): user avatar + name + email row, then theme toggle.

### Theme toggle (segmented switch)

- Capsule shape, full width: `[ ☀ Sun | ☾ Moon ]`.
- Active half has a sliding white/dark thumb that translates with `cubic-bezier(.34,1.56,.64,1) 220ms`.
- Tapping either half (or anywhere on the capsule) flips theme.
- Source of truth: `localStorage('mm-theme')`.

---

## 7) Interaction details

- **Timestamp pills** (`<TimestampBtn>`) appear inline in Full Note headlines, sub-bullets, Q&A questions and bullets. Style: monospace, `var(--accent)`, 12/500 (or 11.5 for `small`), `padding: 0`, no background. Tapping → switch to Transcript + seek + play.
- **Active transcript line** highlight is computed from `t`, not stored. No DB state.
- **Header collapse** is purely visual — no data effect. Header always remains in DOM (just collapsed).
- **Hover states** are mostly absent (touch-first). Tap targets minimum 32×32, ideally 40×40 for primary controls.

---

## 8) Accessibility

- Hamburger: `aria-label="Open menu"`. Drawer close: `aria-label="Close menu"`.
- Play/Pause: dynamic `aria-label="Play"` / `"Pause"`.
- Tabs: implement as `role="tablist"` / `role="tab"` / `role="tabpanel"` with arrow-key nav.
- Audio player scrubber: `<input type="range">` with `aria-label="Seek"`.
- Theme toggle: `role="switch"` with `aria-checked`.
- Color contrast — all text/background combinations meet WCAG AA in both themes (validated against the desktop `interviews-v2/[id]` palette).

---

## 9) Edge cases

- **Empty Q&A / Key Summary**: don't show the tab? → confirm with team.
- **Single-speaker transcript**: still render speaker pill, but consider collapsing consecutive same-speaker lines (chat-app pattern; the desktop variant does this).
- **Very long subtitle**: wraps to max 2 lines, then `text-overflow: ellipsis` (use `-webkit-line-clamp: 2`).
- **No audio file available**: hide audio player even on Transcript tab; show a small "Audio unavailable" hint at the bottom instead.
- **Korean / English mixed text**: the font stack handles this; do not force any explicit `lang` switching.
- **Landscape orientation**: same layout works; only the side drawer width might want to cap at `400px` instead of `84vw`.
