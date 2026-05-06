# Tokens — Mobile Meeting Note

These tokens **mirror desktop `interviews-v2/[id]`** exactly. If the production codebase already has these tokens, alias to those instead of redeclaring. If it doesn't, add them at the same level as the desktop tokens — both surfaces should consume the same source of truth.

OKLCH is used throughout. Tailwind v3.3+ / v4 supports OKLCH directly; older versions need a hex fallback (use any OKLCH→sRGB tool, but prefer keeping OKLCH because the hue ramp is intentional).

---

## Color tokens

### Dark theme (default)

| Token | Value | Usage |
| --- | --- | --- |
| `--bg`            | `oklch(16% 0.008 260)` | Page background, drawer body |
| `--bg-2`          | `oklch(14% 0.008 260)` | Outside-of-frame gradient (status bar inset) |
| `--surface`       | `oklch(19% 0.01 260)` | Cards (Q&A card, Key Summary card), header chip backgrounds |
| `--surface-2`     | `oklch(22% 0.01 260)` | Elevated controls (share button, audio player chrome) |
| `--surface-3`     | `oklch(26% 0.012 260)` | Hover/pressed surfaces |
| `--border`        | `oklch(26% 0.01 260)` | Hairlines (between header / tab bar / cards) |
| `--border-strong` | `oklch(34% 0.012 260)` | Audio player border |
| `--text`          | `oklch(95% 0.005 260)` | Primary text (titles, bullet headlines) |
| `--text-2`        | `oklch(72% 0.008 260)` | Secondary text (sub-bullets, meta values) |
| `--text-3`        | `oklch(55% 0.01 260)` | Tertiary text (breadcrumb root, tab inactive, meta labels) |
| `--accent`        | `oklch(62% 0.18 250)` | Active tab, timestamp pills, drawer item active |
| `--accent-2`      | `oklch(70% 0.16 240)` | (alt accent — currently unused on mobile) |
| `--accent-soft`   | `color-mix(in oklch, oklch(62% 0.18 250) 14%, transparent)` | Q&A card "Q" badge background, accent chip backgrounds |
| `--analyst`       | `oklch(75% 0.14 45)`  | Speaker dot color — analyst (warm orange) |
| `--expert`        | `oklch(70% 0.15 250)` | Speaker dot color — expert (blue) |
| `--chip-bg`       | `oklch(26% 0.01 260)` | Generic chip background |
| `--chip-fg`       | `oklch(78% 0.01 260)` | Generic chip foreground |

### Light theme

| Token | Value |
| --- | --- |
| `--bg`            | `oklch(98.5% 0.003 260)` |
| `--bg-2`          | `oklch(96% 0.004 260)` |
| `--surface`       | `oklch(100% 0 0)` |
| `--surface-2`     | `oklch(96% 0.004 260)` |
| `--surface-3`     | `oklch(93% 0.005 260)` |
| `--border`        | `oklch(90% 0.005 260)` |
| `--border-strong` | `oklch(82% 0.005 260)` |
| `--text`          | `oklch(22% 0.01 260)` |
| `--text-2`        | `oklch(44% 0.008 260)` |
| `--text-3`        | `oklch(60% 0.006 260)` |
| `--accent`        | `oklch(52% 0.18 245)` |
| `--accent-2`      | `oklch(58% 0.15 230)` |
| `--accent-soft`   | `color-mix(in oklch, oklch(52% 0.18 245) 10%, transparent)` |
| `--analyst`       | `oklch(52% 0.14 45)` |
| `--expert`        | `oklch(48% 0.17 250)` |
| `--chip-bg`       | `oklch(94% 0.004 260)` |
| `--chip-fg`       | `oklch(35% 0.01 260)` |

### Theme switch behavior

- Stored in `localStorage('mm-theme')` as `'dark'` | `'light'`. Default: `'dark'`.
- Applied by setting CSS variables on the root container (or `:root` with a `data-theme` attribute).
- Transition all color/border properties with `280ms ease` so the toggle feels smooth.

---

## Typography

System UI stack — matches desktop `interviews-v2/[id]`:

```
"SF Pro Text", -apple-system, BlinkMacSystemFont,
"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif
```

Monospace (timestamps): `ui-monospace, "SF Mono", monospace`. Always set `font-variant-numeric: tabular-nums` on monospace timestamps.

### Type scale

| Role | Size / Weight / Line-height / Tracking |
| --- | --- |
| Section H2 (Full Note section title)        | 19 / 700 / 1.35 / `-0.3` |
| Bullet headline (Full Note primary bullet)  | 15 / 600 / 1.55 / `-0.1` |
| Sub-bullet text                             | 14 / 400 / 1.55 / 0 |
| Q&A question                                | 14 / 600 / 1.45 / `-0.1` |
| Q&A bullet text                             | 13.5 / 400 / 1.55 / 0 |
| Key Summary card title                      | 14 / 600 / 1.4 / `-0.1` |
| Key Summary card body                       | 13 / 400 / 1.55 / 0 |
| Subtitle (one-line summary in note header)  | 13 / 400 / 1.45 / 0 |
| Breadcrumb (root + leaf)                    | 13 / 400 / 1.4 / 0 |
| Tab label                                   | 14 / 600 active · 450 inactive / 1 / `-0.1` |
| Meta value (date / duration)                | 12.5 / 400 / 1 / 0 |
| Drawer nav item                             | 15 / 500 / 1 / `-0.1` |
| Transcript speaker name                     | 12.5 / 600 / 1 / 0 |
| Transcript text                             | 14 / 400 / 1.55 / 0 |
| Audio player time                           | 13 / 500 mono / 1 / 0 |
| Timestamp pill                              | 12 / 500 mono / 1 / `0.2` |

`letterSpacing` values are pixel-equivalent (CSS `letter-spacing: -0.3px`).

---

## Spacing & radii

- **Page padding** (tab body): `18px` left/right.
- **Card padding** (Q&A, Key Summary): `14px 16px`. Border-radius `14px`.
- **Card gap**: `14px` between stacked cards.
- **Header padding**: `10px 16px 0` (top), expandable region uses internal margins.
- **Tab bar**: each tab `padding: 14px 14px`. Underline indicator: `height: 2px`, inset `14px` from each side of the active tab.
- **Audio player**: full width, `padding: 10px 14px`, sticky bottom, `border-top: 1px solid var(--border-strong)`.
- **Drawer**: width `~84vw` (max 320px), padding `16px`. Slides in from left.
- **Border radii**: `7px` (small icon buttons), `8px` (drawer items), `11px` (Q&A "Q" badge), `14px` (cards), `999px` (play button, theme toggle thumb).

---

## Motion

| Element | Easing / Duration |
| --- | --- |
| Header collapse on scroll | Driven by scrollTop 0..80px, mapped to `collapse` 0..1. All transforms use `transition: 200ms ease` on `max-width`/`margin`/`transform`, `120–140ms ease` on `opacity` |
| Drawer slide in/out | `transform: translateX()` + opacity, `cubic-bezier(.2,.8,.2,1)` 280ms |
| Theme toggle thumb | `transform: translateX()`, `cubic-bezier(.34,1.56,.64,1)` 220ms (slight bounce) |
| Tab indicator | implicit — re-renders under active tab; can add `transition: left 180ms ease` if implementing as a single sliding bar |
| Color scheme switch | `transition: background-color 280ms ease, color 280ms ease, border-color 280ms ease` on body / surfaces |

---

## Iconography

All icons are inline SVG, 24×24 viewBox, `stroke="currentColor"`, `stroke-width: 1.7`, round caps/joins. Used:

`menu`, `close`, `share`, `play`, `pause`, `back-15`, `fwd-15`, `cal`, `clock`, `chev-r`, `chev-d`, `home`, `folder`, `tag`, `settings`, `sun`, `moon`, `copy`.

Source: `source/mobile-meeting-shared.jsx` → `MmIcon`. Replace with the existing icon library (lucide-react likely) — names map 1:1.
