# Handoff: Platoon Home — Mobile

## Overview
This handoff covers **only the mobile version of the Platoon Home page**. The desktop version is already implemented and shipped — do not touch it. Your job is to add a mobile (iPhone-class) layout for the same Home screen, in both **light** and **dark** themes, that matches the desktop's visual language and information architecture.

## About the Design Files
The files in this bundle are **design references created in HTML/JSX as a prototype** — they show the intended look, layout, theming, and interactions. They are **not production code to copy verbatim**. Your task is to recreate these designs in the target codebase's existing environment (whatever framework + design system Platoon already uses for the desktop) following its established patterns. If component primitives already exist in the codebase (Button, Chip, Avatar, SegmentedControl, Card, etc.), use those — don't reintroduce the inline styles from the prototype.

## Fidelity
**High-fidelity (hifi).** Colors, typography, spacing, radii, and interactions are all final. Match the design pixel-by-pixel within the codebase's existing primitives.

## Scope (what to build)
A single mobile screen — `Platoon Home (mobile)` — with light + dark theming. The screen is a vertically-scrolling page rendered inside the iPhone viewport (no desktop chrome, no sidebar). It contains, top to bottom:

1. **Sticky top bar** — Platoon mark + wordmark, user avatar (right). Below, a search field placeholder.
2. **Greeting** — "Good morning, Junhee." + one-line subhead "Just wrapped an interview? Upload it."
3. **Upload CTA card** — dashed-border card, full width, with a tinted square icon, two-line label, and a chevron-right affordance.
4. **Recent projects** — section header with "All →" link; horizontally-scrolling row of project cards (snap-scroll). Each card: folder icon + status pill, project name, client · stream, interview count.
5. **Recent interviews** — section header; segmented filter (All / Expert / Client / General); a single rounded container that holds a vertical list of interview rows. Each row: kind badge + relative time, two-line title, one-line summary, footer line with case · duration on the left and share state on the right (Shared / Private / Processing…).
6. **Bottom tab bar** — Home (active) / Interviews / Chat / More. Sticky over content with a translucent backdrop blur.

The desktop page (`reference_desktop/Platoon Home.html` + `level1-home.jsx`) contains the canonical visual reference — colors, badge palettes, share-toggle behavior, processing-dot pulse, etc.

## Theming
The mobile screen must support light and dark, driven by the same kind of token swap the desktop uses.

Tokens (oklch) — defined in `mobile-home-themed.jsx` and `mobile-shared.jsx`:

**Light**
- `--bg`: `oklch(98.5% 0.003 260)`
- `--surface`: `#ffffff`
- `--surface-2`: `oklch(96% 0.004 260)`
- `--surface-3`: `oklch(93% 0.005 260)`
- `--border`: `oklch(91% 0.005 260)`
- `--border-strong`: `oklch(82% 0.006 260)`
- `--text`: `oklch(20% 0.01 260)`
- `--text-2`: `oklch(42% 0.008 260)`
- `--text-3`: `oklch(58% 0.008 260)`
- `--accent`: `oklch(52% 0.18 245)`
- `--accent-2`: `oklch(58% 0.15 230)`
- `--accent-soft`: `color-mix(in oklch, oklch(52% 0.18 245) 10%, transparent)`
- `--success`: `oklch(55% 0.14 150)`
- `--chip-bg`: `oklch(94% 0.005 260)`
- `--chip-fg`: `oklch(35% 0.01 260)`

**Dark**
- `--bg`: `oklch(16% 0.008 260)`
- `--surface`: `oklch(19% 0.01 260)`
- `--surface-2`: `oklch(22% 0.01 260)`
- `--surface-3`: `oklch(26% 0.012 260)`
- `--border`: `oklch(26% 0.01 260)`
- `--border-strong`: `oklch(34% 0.012 260)`
- `--text`: `oklch(95% 0.005 260)`
- `--text-2`: `oklch(72% 0.008 260)`
- `--text-3`: `oklch(55% 0.01 260)`
- `--accent`: `oklch(65% 0.16 245)`
- `--accent-2`: `oklch(70% 0.14 230)`
- `--accent-soft`: `color-mix(in oklch, oklch(65% 0.16 245) 14%, transparent)`
- `--success`: `oklch(72% 0.14 150)`
- `--chip-bg`: `oklch(26% 0.012 260)`
- `--chip-fg`: `oklch(78% 0.008 260)`

These are the same scales the desktop uses — keep them in sync if the codebase already has token files.

## Detailed Layout

### Frame
- iPhone class: 402×874 reference (iPhone 15 Pro). Layout must be fluid; widths use `100%` of the device viewport.
- Top safe area inset reserved for status bar / dynamic island: **54px** (`MOBILE_TOP_INSET`).
- Horizontal page padding: **16px**.
- Bottom padding inside scroll area: **120px** (clears the floating tab bar).
- Font stack: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif`. `font-feature-settings: "cv11", "ss01"`. Default `letter-spacing: -0.1`.

### 1. Sticky top bar
- Sticky at `top: MOBILE_TOP_INSET (54px)`.
- Padding `8px 16px 10px`. Background `var(--bg)`. Bottom border `1px solid var(--border)`.
- Row 1 (gap 10): Platoon mark (24×24, gradient from `--accent` → `--accent-2`) + "Platoon" wordmark (17px / 600 / `letter-spacing: -0.3`) + flex spacer + 28×28 round avatar with initials "JW" (gradient bg, white text, 11px / 600).
- Row 2 (margin-top 10): search pill — height 36, radius 10, `var(--surface-2)` bg, `1px solid var(--border)` border, padding `0 12px`. Search icon (15px) + placeholder text "Search interviews, projects…" in `--text-3` at 13.5px.

### 2. Greeting
- `<h1>` "Good morning, Junhee." — 22px / 600 / `letter-spacing: -0.5`. Margin `0 0 6px`.
- Subhead "Just wrapped an interview? Upload it." — 13.5px, color `--text-2`, `line-height: 1.5`. Margin-bottom 20px.

### 3. Upload CTA card
- Border `1.5px dashed var(--border-strong)`. Background `var(--surface)`. Radius 14. Padding `20px 18px`. Margin-bottom 28.
- Layout: flex row, gap 14, items center.
  - Left icon block: 44×44 square, radius 12, `var(--accent-soft)` bg, `var(--accent)` icon color. Icon = plus (22px).
  - Middle (flex 1): line 1 "Upload an interview" (14 / 600 / `letter-spacing: -0.1`); line 2 "Audio, video, or transcript" (11.5 / `--text-3`, 2px above margin).
  - Right: chevron-right (18px / `--text-3`).

### 4. Recent projects
- Section header row (margin-bottom 12, baseline-aligned, space-between):
  - `<h2>` "Recent projects" — 15 / 600 / `letter-spacing: -0.2`.
  - "All →" link — `var(--accent)` 12.5px, ghost button, with chev-r 12px.
- Card row: horizontal scroll, gap 10, `padding-bottom: 4`, `scroll-snap-type: x mandatory`. **Stays inside the page's 16px horizontal padding** (no negative margins; cards begin flush with body padding so the row aligns with everything else on the page).
- Each card: `flex: 0 0 232px`, `scroll-snap-align: start`, `var(--surface)` bg, `1px solid var(--border)`, radius 12, padding 14.
  - Top row (gap 6, margin-bottom 8): 24×24 rounded-6 `--surface-2` icon bg with folder icon (13px, `--text-3`); status pill — `--chip-bg`/`--chip-fg`, 10 / 500, padding `2px 7px`, radius 999.
  - Title (13.5 / 600 / `letter-spacing: -0.1`).
  - Subtitle "{client} · {stream}" — 11.5 / `--text-3`, margin-bottom 10.
  - Footer "{n} interviews" — 11.5 / `--text-2`, count bolded in `--text`.
- 24px spacer below this section.

### 5. Recent interviews
- Header row (margin-bottom 10): `<h2>` "Recent interviews" — 15 / 600 / `letter-spacing: -0.2`. (No trailing action.)
- Segmented filter (margin-bottom 12) — 4 items:
  - **All / Expert / Client / General**
  - Track: `var(--surface-2)` bg, `1px solid var(--border)`, radius 10, internal padding 3, gap 2.
  - Pill (active): `var(--surface)` bg, `var(--text)` fg, 600, subtle shadow `0 1px 2px rgba(0,0,0,0.06)`. Inactive: transparent / `--text-2` / 500.
  - Each segment: height 28, radius 8, 12.5px text.
- List container: `var(--surface)` bg, `1px solid var(--border)`, radius 12, `overflow: hidden`. Each row separated by `1px solid var(--border)` (no border on last row).
- Row layout (column, gap 6, padding `13px 14px`):
  1. Top row (gap 6, wrap): `processing` ? 6×6 dot in `--accent`; **kind badge** (themed — see below); flex spacer; "{when}" 11px / `--text-3` right-aligned.
  2. Title — 14 / 600 / `letter-spacing: -0.2` / `line-height: 1.35`. Clamp at 2 lines (`-webkit-line-clamp: 2`).
  3. Summary — 12 / `--text-2` / `line-height: 1.5`.
  4. Footer (margin-top 2): "{case} · {duration}" 11 / `--text-3`, flex spacer, then share state at right:
     - `shared`: share icon (11px) + "Shared" — color `--success`, 500.
     - `private`: lock icon (11px) + "Private" — color `--text-3`, 500.
     - `processing`: text "Processing…" — color `--accent`, 500.

### Kind badges (themed)
Inline pill, 20px tall, `padding: 0 8px`, radius 999, gap 5, 10.5 / 500, `letter-spacing: 0.1`. Leading 5×5 dot. Colors per kind/theme — see `MKindBadgeThemed` in `mobile-home-themed.jsx`:

| Kind              | Light bg / fg / dot                                  | Dark bg (mix) / fg / dot                                       |
|-------------------|------------------------------------------------------|----------------------------------------------------------------|
| Expert Interview  | `oklch(95% 0.03 245)` / `oklch(42% 0.15 245)` / `oklch(55% 0.17 245)` | `mix(oklch(65% 0.16 245), 18%, transparent)` / `oklch(78% 0.12 240)` / `oklch(72% 0.14 240)` |
| Client Meeting    | `oklch(95% 0.04 75)`  / `oklch(48% 0.13 55)`  / `oklch(65% 0.14 65)`  | `mix(oklch(75% 0.14 70), 18%, transparent)`  / `oklch(82% 0.11 70)`  / `oklch(78% 0.13 70)` |
| General Meeting   | `oklch(94% 0.006 260)` / `oklch(40% 0.012 260)` / `oklch(55% 0.02 260)` | `mix(oklch(70% 0.015 260), 22%, transparent)` / `oklch(78% 0.01 260)` / `oklch(68% 0.015 260)` |

### 6. Bottom tab bar
- Position absolute, bottom 0, left 0, right 0. `padding-top: 8`, `padding-bottom: 22` (home indicator clearance).
- Background: `color-mix(in oklch, var(--bg) 80%, transparent)` with `backdrop-filter: saturate(180%) blur(18px)`.
- Top border `1px solid var(--border)`.
- Four tabs evenly distributed: Home / Interviews / Chat / More. Each tab: column, gap 3, 22px icon, 10.5px label.
- Active = `var(--accent)`, weight 600, icon stroke 1.9. Inactive = `var(--text-3)`, weight 500, stroke 1.6.

## Interactions & Behavior
- **Theme switch**: read system theme by default; allow override (mirror desktop behavior). The desktop has a sun/moon toggle in the top bar — not currently in the mobile design, but if your codebase already has a theme toggle pattern, place it in the user menu / settings.
- **Upload CTA**: tap → opens upload flow (existing route — same as desktop's "Upload interview" CTA).
- **Project card**: tap → project detail.
- **"All" link**: tap → all-projects index.
- **Filter segmented**: client-side filter of the interviews list; only the active type shows. "All" = no filter.
- **Interview row**: tap → interview detail. Rows are tappable even while `processing`.
- **Share state**: read-only on the row footer in this design. (Desktop has a toggle button; mobile defers the toggle to the detail page.)
- **Processing pulse**: small dot in `--accent` on the top row, opacity animates `1 → 0.35 → 1` over 1.2s ease-in-out (same `@keyframes l1pulse` as desktop).

## State
- `theme: 'light' | 'dark'` (persisted; or wired to system).
- `filter: 'all' | 'expert' | 'client' | 'general'` (local).
- Interview list, project list — same data sources the desktop uses.

## Sample data
See `mobile-home-themed.jsx` for the four sample interviews and three sample projects used in the prototype. Real implementation should pull from the same API as desktop.

## Files in this bundle
- `Platoon Home Mobile.html` — runnable prototype showing both themes side by side (uses a design canvas for presentation; the actual screen is just the iPhone content).
- `mobile-home-themed.jsx` — the mobile Home component, themeable via prop.
- `mobile-shared.jsx` — shared mobile primitives: `MobileApp`, `MIcon`, `MMark`, `MSegment`, `MKindBadge`, `MTabBar`, `MOBILE_TOP_INSET`, light tokens, font stack.
- `ios-frame.jsx` — iPhone bezel + status bar (used only for prototype presentation; **not** for production).
- `design-canvas.jsx` — canvas wrapper for prototype presentation; **not** for production.
- `reference_desktop/` — the already-shipped desktop Home, for visual cross-reference:
  - `Platoon Home.html`
  - `level1-home.jsx` — desktop component (look here for canonical token values, badge colors, share-toggle behavior, processing-dot pulse keyframes).
  - `primitives.jsx`, `redesign-data.jsx` — shared desktop primitives + sample data.

## How to run the prototype locally
Open `Platoon Home Mobile.html` in any modern browser. Two iPhone artboards (light + dark) appear in a design canvas; click an artboard to focus it fullscreen.

## Don't ship
- Inline styles from the JSX — translate to the codebase's styling layer (CSS modules, Tailwind, styled-components, whatever's in use).
- The `ios-frame` / `design-canvas` wrappers — they exist purely for prototype presentation.
- The hard-coded sample data — wire to the real API.
