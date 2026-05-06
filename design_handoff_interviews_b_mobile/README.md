# Handoff: Interviews List — Mobile (Web) · Variation B "Editorial"

## Overview

Mobile (iPhone Safari) version of the **Platoon Interviews list page**. This is a list of recorded expert/internal interviews shown to a research analyst on their phone. Each row is a card linking through to that interview's transcript / meeting note. The user can search, filter by network (Internal / External / This week), sort, and tap a floating "New" button to start a new interview upload.

The visual direction is "Editorial" — generous whitespace, oversized title, light typographic chrome, card rows that breathe. Same tone as the desktop Variation B shell.

---

## About the Design Files

The files in this bundle are **design references created in HTML/React (via Babel in the browser)**. They are prototypes showing intended look and behavior — not production code to copy directly.

The task is to **recreate this design in your target codebase's existing environment** (your React stack, Vue, SwiftUI, Jetpack Compose, native, whatever) using its established patterns, component library, and design tokens. If no environment exists yet, choose what fits the project (likely React + Tailwind/CSS-in-JS, or whatever the rest of the app is using).

The HTML mocks already use plain inline styles + CSS custom properties, so they're framework-agnostic enough that translating them to your stack should be mechanical.

## Fidelity

**High-fidelity (hifi)** — pixel-accurate mockups. Colors, typography, spacing, border radii, and animations are all final-quality. Copy them exactly. Light and dark themes are both finalized.

---

## Screens / Views

### Single screen: `Interviews` (mobile, iPhone Safari)

**Purpose**: Browse and search recorded interviews. Tap a card to open the meeting note. Tap "New" to start an upload.

**Frame**: iPhone 16-ish, 402×874 CSS px viewport. Renders inside browser chrome (Safari on iPhone) — implementation should treat this as a normal mobile web page; the Safari chrome shown in the prototype is just a frame mockup, not part of what you ship.

### Layout (top → bottom, all 16px horizontal inset)

1. **Editorial header** (padding `20px 16px 16px`)
   - Eyebrow: `WORKSPACE · DEFAULT` — uppercase, 11px, letter-spacing 0.5, weight 600, color `--text-3`
   - Title: `Interviews` — 30px, weight 600, letter-spacing -0.7, line-height 1.1
   - Subtitle: `{N} interviews across {M} companies.` — 13.5px, color `--text-2`, line-height 1.5, margin-top 8px

2. **Search row** (padding `0 16px 12px`)
   - Pill: 38px tall, full width, radius 999px, background `--surface-2`
   - 14px horizontal padding, 8px gap
   - Magnifier icon (15px) + `<input>` placeholder "Search interviews"
   - When `query` is non-empty, an `×` clear button appears at the right end

3. **Filter pills row** (`padding: 2px 16px`, horizontally scrollable, scrollbar hidden)
   - Pills: 7px / 14px padding, radius 999px, font 13/500, gap 6px
   - Active pill: background `--text`, text `--bg`, border `--text` (i.e. inverted)
   - Inactive: transparent background, text `--text-2`, border `--border`
   - Order: `All` · `Internal` · `External` · `This week`

4. **Sort + count row** (padding `0 16px 12px`)
   - Left: `{N} results` — 12px, color `--text-3`
   - Right: `Date ⌄` — 12.5px, weight 500, color `--text-2`, opens a sort menu (placeholder in mock)

5. **Card list** (`padding: 0 16px 96px`, gap 8px, flex column)

   - Each card is `padding: 14px`, radius 14px, background `--surface`, border `--border`
   - Card has 2 rows separated by 10px gap:
     - **Top row** (flex, 12px gap, align-items flex-start):
       - Avatar 42×42, radius 10px, gradient bg `linear-gradient(135deg, var(--surface-2), var(--surface-3))` with mic icon (17px, color `--text-2`) centered. If `it.status === 'reprocessing'`: bg `color-mix(in oklch, var(--accent) 16%, transparent)`, color `--accent`, with a spinner icon rotating 1.4s linear infinite.
       - Title block (flex 1, min-width 0):
         - Name: 15px, weight 600, letter-spacing -0.25, line-height 1.3, single-line ellipsis
         - Subtitle: 12.5px, color `--text-3`, line-height 1.45, 2-line clamp (`-webkit-box`, `WebkitLineClamp: 2`, `WebkitBoxOrient: vertical`, `overflow: hidden`), margin-top 3px
       - Right chevron (15px, color `--text-3`, margin-top 4)
     - **Bottom row** (flex, gap 8px, flex-wrap, font 11.5):
       - Type chip — pill, height 20, padding `0 8px`, radius 999, font 10.5/600, letter-spacing 0.2, bg `color-mix(in oklch, var(--accent) 12%, transparent)`, color `--accent`. Text is `it.type` (e.g. "Expert").
       - Network text — `it.network`. If "External", color `--accent`, weight 500. Else color `--text-2`.
       - 3px dot separator (radius 2, bg `--border-strong`)
       - Company text — color `--text-2`
       - Same dot
       - Segment text — color `--text-2`
       - Spacer (flex 1)
       - Date — 11px, color `--text-3`, `font-variant-numeric: tabular-nums`, white-space nowrap

   - **Empty state** (when filters return 0): centered, padding `40px 20px`, color `--text-3`. Message "No interviews match your filters" + a "Clear filters" pill button that resets `filter='all'` and `query=''`.

6. **Floating "New" FAB** — pinned bottom-right of the viewport (NOT scrolling)
   - Position: bottom 20px, right 16px
   - Height 48, padding `0 18px`, radius 24
   - Light theme: background `oklch(18% 0.01 260)` (near-black), color `oklch(99% 0.003 90)` (warm paper)
   - Dark theme: background `oklch(96% 0.005 260)` (off-white), color `oklch(14% 0.005 260)` (near-black)
   - Plus icon (16, stroke 2.2) + word "New"
   - Box shadow: `0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.1)`

---

## Interactions & Behavior

| Trigger | Result |
|---|---|
| Tap filter pill | Re-runs filter; pill becomes inverted active state |
| Type in search input | Filters list (case-insensitive) on `name`, `subtitle`, `company` |
| Tap × inside search pill | Clears query |
| Tap card | Navigate to interview detail (`/interviews/:id`) |
| Tap Date dropdown | Open sort menu — `Date desc` / `Date asc` / `Name` (placeholder in mock; pick whatever your data layer supports) |
| Tap "New" FAB | Navigate to upload route (`/interviews/new`) |
| Tap "Clear filters" in empty state | Reset filter to `all` and clear query |
| 0 results | Show empty state inside list area |

### Filtering rules
- `all`: no filter
- `internal`: `it.network === 'Internal'`
- `external`: `it.network === 'External'`
- `recent`: first 5 items (in production: filter by `date >= now() - 7d`)
- Search is AND-combined with the active filter

### Animations / transitions
- Reprocessing spinner: 1.4s linear infinite rotation
- Pill state change: instant (no transition needed; let it pop)
- No card hover/press animation defined — recommend a subtle `:active { transform: scale(0.99) }` on touch devices

---

## State Management

Local component state (no global store needed for this screen):

```ts
type Filter = 'all' | 'internal' | 'external' | 'recent';
type Sort = 'date-desc' | 'date-asc' | 'name';

const [filter, setFilter] = useState<Filter>('all');
const [query, setQuery]   = useState('');
const [sort, setSort]     = useState<Sort>('date-desc');

const rows = useMemo(() =>
  applyFilters(interviews, { filter, query, sort })
, [interviews, filter, query, sort]);
```

Data fetching: `interviews` should come from your existing list endpoint (paginated; this screen renders all rows in one scroll — add infinite scroll if your dataset is large).

---

## Design Tokens

Both themes use OKLCH. If your codebase doesn't have OKLCH support yet, convert via `oklch.com` or a build-time script.

### Light (warm paper — Editorial)
| Token | Value |
|---|---|
| `--bg` | `oklch(99% 0.003 90)` |
| `--surface` | `oklch(100% 0 0)` (white) |
| `--surface-2` | `oklch(97% 0.004 90)` |
| `--surface-3` | `oklch(94% 0.005 90)` |
| `--border` | `oklch(92% 0.005 90)` |
| `--border-strong` | `oklch(85% 0.006 90)` |
| `--text` | `oklch(22% 0.01 260)` (from MOBILE_TOKENS_LIGHT base) |
| `--text-2` | `oklch(44% 0.008 260)` |
| `--text-3` | `oklch(60% 0.006 260)` |
| `--accent` | `oklch(52% 0.18 245)` |
| `--accent-2` | `oklch(58% 0.15 230)` |
| `--accent-soft` | `color-mix(in oklch, oklch(52% 0.18 245) 10%, transparent)` |
| `--chip-bg` | `oklch(95% 0.005 90)` |

### Dark
| Token | Value |
|---|---|
| `--bg` | `oklch(14% 0.005 260)` |
| `--surface` | `oklch(17% 0.008 260)` |
| `--surface-2` | `oklch(21% 0.01 260)` |
| `--surface-3` | `oklch(25% 0.012 260)` |
| `--border` | `oklch(24% 0.01 260)` |
| `--border-strong` | `oklch(32% 0.012 260)` |
| `--text` | `oklch(96% 0.005 260)` |
| `--text-2` | `oklch(72% 0.008 260)` |
| `--text-3` | `oklch(55% 0.01 260)` |
| `--accent` | `oklch(60% 0.17 245)` |
| `--accent-2` | `oklch(68% 0.15 235)` |
| `--accent-soft` | `color-mix(in oklch, oklch(60% 0.17 245) 18%, transparent)` |
| `--chip-bg` | `oklch(24% 0.01 260)` |

### Spacing
- Page horizontal inset: `16px` (every row aligns to this)
- Card internal padding: `14px`
- Vertical rhythm between sections: `12–16px`
- Card-to-card gap: `8px`

### Border radius
- Pills / FAB: `999px` (full)
- Cards: `14px`
- Avatars: `10px`
- Chips: `999px`

### Typography
- Font stack: `"SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif`
- Title `Interviews`: 30 / 600 / -0.7 letter-spacing / 1.1 line-height
- Eyebrow `WORKSPACE · DEFAULT`: 11 / 600 / 0.5 letter-spacing / uppercase
- Subtitle paragraph: 13.5 / 400 / 1.5 line-height
- Card name: 15 / 600 / -0.25
- Card subtitle: 12.5 / 400 / 1.45
- Type chip: 10.5 / 600 / 0.2 letter-spacing
- Meta text: 11.5 / 400–500
- Date: 11, tabular numerals

Letter-spacing default for body: `-0.1` (set on the page wrapper).

### Shadows
- FAB: `0 8px 24px rgba(0,0,0,0.18), 0 2px 6px rgba(0,0,0,0.1)`

---

## Data shape

Each interview row (see `source/data.jsx` → `INTERVIEW_LIST`):

```ts
type Interview = {
  id: string;
  name: string;        // e.g. "0416 자산운영본부장"
  subtitle: string;    // 1–2 line summary
  type: 'Expert' | 'Internal' | 'Weekly' | string;
  network: 'Internal' | 'External';
  company: string;     // e.g. "삼성SRA", "BCG"
  segment: string;     // e.g. "자산운영", "컨설팅"
  date: string;        // already-formatted display string ("Apr 22, 11:28 AM")
  status?: 'reprocessing' | 'ready';
};
```

Real data should obviously come pre-formatted from your backend or be formatted in a selector. The mock uses pre-baked strings.

---

## Assets

No images, fonts, or icon files. All icons are inline SVG defined in `mobile-shared.jsx` (`MIcon`). You can copy that switch statement directly or swap each one for an equivalent from your icon library (lucide, heroicons, etc.).

The Platoon mark elsewhere in the project uses a small inline SVG; this screen has none.

---

## Files in this bundle

```
design_handoff_interviews_b_mobile/
├── README.md                              ← you are here
├── Platoon Interviews B Mobile.html       ← runnable design canvas, open in a browser
├── source/
│   ├── mobile-interviews-b.jsx            ← the screen (MAIN — copy this layout)
│   ├── mobile-shared.jsx                  ← MIcon, MOBILE_TOKENS_LIGHT, mobileFont
│   ├── mobile-web-shared.jsx              ← MobileWebApp wrapper (mostly tokens + font)
│   ├── safari-chrome.jsx                  ← iPhone Safari frame (presentation only — DO NOT SHIP)
│   ├── data.jsx                           ← INTERVIEW_LIST mock data + shape reference
│   ├── design-canvas.jsx                  ← multi-artboard pan/zoom canvas (presentation only)
│   └── tweaks-panel.jsx                   ← light/dark toggle scaffolding (presentation only)
└── reference-desktop/
    └── variation-b-shell.jsx              ← desktop ListB for visual cross-reference
```

**Files to actually port to production**: only `mobile-interviews-b.jsx` (the `MobileInterviewsB` component) plus the icon set from `mobile-shared.jsx` and the design tokens. Everything else (`safari-chrome.jsx`, `design-canvas.jsx`, `tweaks-panel.jsx`) is presentation chrome for showing the design and should not be shipped.

---

## Implementation notes

- **Don't bundle the iPhone frame.** The Safari URL bar / status bar in the mock are just so the design reads as "mobile web". The shipped page is just a normal responsive web page.
- **Sticky FAB**: Use `position: fixed; right: 16px; bottom: 20px` on the real page. (In the prototype it's overlaid on a fake viewport; in reality, fix it to the browser viewport with `env(safe-area-inset-bottom)` added to `bottom` so it clears the iOS Safari toolbar.)
- **Filter pills horizontal scroll** uses native overflow-x; hide the scrollbar (`::-webkit-scrollbar { display: none }` and `scrollbar-width: none`).
- **2-line clamp** uses the `-webkit-box` trick — supported everywhere mobile browsers go. Don't switch to a JS truncation.
- **Theme switching** in the mock is via a Tweaks panel passing a `dark` prop. In production: use your normal theme provider (CSS class on `<html>` or a context).
- The component takes no props in production beyond optional theming; data comes from a hook/store.

## Open questions for the dev

- Sort menu UI was left as a placeholder. Implement as a bottom-sheet or dropdown to match the rest of your app.
- Card press: Add a visual press state if your design system has one.
- Pagination / infinite scroll: not in scope of mock; the mock shows ~7 rows.
- Loading skeleton: not in scope of mock; needed for production.
- "Reprocessing" state currently shows a spinner avatar but no other affordance — confirm with PM whether it should be tappable or disabled.
