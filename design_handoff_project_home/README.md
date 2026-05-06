# Handoff: Project Home (V2 page) — Dashboard with synthesized answers

## Overview

This is the redesigned **Project Home** page for the V2 product. The page is the landing surface a user sees after opening a specific project (e.g. "Project Meridian"). Its purpose is to give the user, in one screen, a clear answer to:

> "Based on the interviews we've done so far, what do we currently know about each of our research questions?"

The page is composed of two stacked sections under a project briefing strip:

1. **Interviews** — upload entry point + 3 most recent interviews
2. **Project key questions** — for each research question, an auto-synthesized "working answer" composed from the interviews that touched it. Questions with no synthesized answer yet are listed below, and each can be expanded to see how every interview covered (or didn't cover) the topic

The key design idea: the user does not browse interviews looking for insights. Each upload re-syncs the answers to the project's key questions automatically. Questions are the unit of work; interviews are the input.

---

## About the Design Files

The files in this bundle are **design references created in HTML** — prototypes showing the intended look and behavior, not production code to copy directly.

The task is to **recreate these HTML designs in your existing V2 codebase** (Next.js 15 / React 19 / TypeScript / Tailwind v4 + `--v2-*` CSS custom property tokens / inline-style hybrid pattern / s04 V2 primitives + Radix headless), following the established V2 patterns. Do not lift the inline JSX directly — translate it into your component and styling conventions.

Specifically:
- Use `V2Btn`, `V2Chip`, `V2Icon`, `V2Badge` from `components/interviews-v2/primitives.tsx` instead of the prototype's `Btn`, `Chip`, `Icon`, etc.
- Use the `--v2-*` design tokens (`--v2-bg`, `--v2-surface`, `--v2-text`, `--v2-text-2`, `--v2-text-3`, `--v2-border`, `--v2-accent`, `--v2-success`, `--v2-warning`, `--v2-chip-bg`, `--v2-surface-2`, `--v2-surface-3`, etc.) where the prototype uses `--bg`, `--surface`, etc. (mapping below).
- Keep the inline-style + V2 token pattern consistent with the rest of V2.
- Tailwind utilities only for layout/interaction primitives (`cursor-pointer`, `lg:hidden`, etc.) — do not Tailwind-ify the V2 visuals.
- Light/dark theme is automatic via `:root.dark .theme-v2`; do not hardcode dark values.

---

## Fidelity

**High-fidelity.** All colors, typography, spacing, border radii, and interaction states are intended to be implemented as drawn. Token names below map directly to your existing `--v2-*` system, so the visual result should be a 1:1 match against the prototype once translated.

The data shown in the prototype is sample data — replace with real data via existing project / interview / question / synthesis APIs.

---

## Files in this bundle

| File | Role |
|---|---|
| `Project Home A v3.html` | Top-level shell. Mounts `<ProjectHomeAV3/>` inside a design canvas (the canvas itself is a presentation aid, **do not port it** — port only the `<ProjectHomeAV3/>` content). |
| `project-home-a-v3.jsx` | The page itself. Contains `ProjectHomeAV3`, `PHOpenQuestionCard`, `PHCoverageRow`. |
| `project-home-shared.jsx` | Chrome shared with other Project Home variants: `PHShell`, `PHSidebar`, `PHTopbar`, `PHProjectStrip`, `PHSectionHeader`, `phThemeDark` token map. |
| `project-home-synth-card.jsx` | `PHSynthCard` — the answered-question card with inline edit + expandable contributing interviews. |
| `project-home-data.jsx` | Sample data (`PH_PROJECT`, `PH_QUESTIONS`, `PH_RECENT_INTERVIEWS`). Use as the data contract reference. |
| `primitives.jsx` | Prototype-only primitives: `Icon`, `Btn`, `Chip`, `PlatoonMark`, **`hashHue`** + **`Avatar`** (port these two), etc. |
| `design-canvas.jsx` | Presentation-only canvas wrapper. **Do not port.** |

---

## Token mapping (prototype → V2)

The prototype uses `var(--bg)`, `var(--surface)`, etc. — translate to your `--v2-*` tokens:

| Prototype | Target | Notes |
|---|---|---|
| `--bg` | `--v2-bg` | Page background |
| `--surface` | `--v2-surface` | Cards, project strip |
| `--surface-2` | `--v2-surface-2` | Open-questions area, search bar |
| `--surface-3` | `--v2-surface-3` | Progress track, segmented active state |
| `--sidebar` | `--v2-sidebar` (or `--v2-bg` if no sidebar token) | Sidebar bg |
| `--border` | `--v2-border` | Hairlines |
| `--border-strong` | `--v2-border-strong` | Quote bar, dashed CTA borders |
| `--text` | `--v2-text` | Primary text |
| `--text-2` | `--v2-text-2` | Secondary |
| `--text-3` | `--v2-text-3` | Muted, meta |
| `--accent` | `--v2-accent` | Primary action / active states |
| `--accent-2` | `--v2-accent-2` | Avatar gradient stop 2 |
| `--accent-soft` | `color-mix(in oklch, var(--v2-accent) 14%, transparent)` | Soft accent backgrounds |
| `--chip-bg` / `--chip-fg` | `--v2-chip-bg` / `--v2-chip-fg` | Chip backgrounds |
| `--success` | `--v2-success` | Converging status |
| `--warning` | `--v2-warning` | "Mentioned, no clear answer" status |
| `--danger` | `--v2-danger` | Gap / no-answer dot |

If any prototype token has no V2 equivalent, define it once in `globals.css` `.theme-v2` scope rather than hardcoding values.

---

## Layout structure

```
PHShell                                      flex row, full-viewport
├── PHSidebar             width 220, full-height column, --v2-sidebar bg
│   ├── Brand             56px row, bottom border
│   ├── Project switcher  Meridian + chevron-down
│   ├── Nav               Home (active), Expert Sourcing, Interviews, Search,
│   │                     Question Tracker [NEW], Chat [NEW], Questionnaires,
│   │                     Executive Report [NEW], Project Settings
│   └── User row          Avatar (junhee woo) + name + "Work"
└── Main column           flex column
    ├── PHTopbar          height 52, search + Hybrid pill + gear + Admin
    ├── PHProjectStrip    project briefing
    └── <main>            scrollable, padding 24/28/60, max-width 1120
        ├── Interviews card
        └── Project key questions card
```

---

## Screens / Views

There is one screen: **Project Home**.

### 1. Project briefing strip (`PHProjectStrip`)

Thin row directly beneath the topbar, on `--v2-surface`, bottom-bordered.

Layout: `display: flex; gap: 24px; padding: 18px 28px 16px; flex-wrap: wrap; align-items: center`.

Contents in this order:

1. **Project identity** (flex 1)
   - 40×40 rounded-9 logo tile, gradient `linear-gradient(135deg, var(--v2-accent), var(--v2-accent-2))`, white "M" centered, font-size 15, font-weight 600.
   - To the right, two stacked rows:
     - `<h1>` project name, font-size 18, weight 600, letter-spacing -0.3.
     - Inline meta: `${client} · ${stream}`, font-size 12.5, color `--v2-text-3`.
   - **Phase line removed** — do not include the phase text. (It existed in earlier mocks; it has been intentionally cut.)
2. **Week progress**
   - Right-aligned label "WEEK" (font-size 11, uppercase, tracking 0.3, `--v2-text-3`) above value.
   - If `weekNow`/`weekTotal` are set: value is `${weekNow}` (weight 600) + `<span> / ${weekTotal}</span>` (weight 400, `--v2-text-3`); a 120×6 rounded progress track follows on the right, fill is `linear-gradient(90deg, var(--v2-accent), var(--v2-accent-2))`.
   - **Empty state** (no week data): replace value + bar with a dashed-border CTA button "+ Set timeline" (font-size 11.5, padding 3px 8px, border 1px dashed `--v2-border-strong`, color `--v2-text-3`).
3. **Interviews count**
   - Label "INTERVIEWS" + value `${interviews.done}` (font-size 14, weight 600, tabular-nums).
   - **No "+N planned" suffix.** Remove if present in earlier code; the count is just the count.
4. **Team**
   - Label "TEAM" + horizontally overlapping avatars (26px, ring `2px solid --v2-surface`, `marginLeft: -6` on items after the first).
   - Avatar background: gradient driven by deterministic name hash (see "Avatar / hashHue" below) — **not** index-based.
   - **Empty state** (no team members): replace stack with dashed-border CTA "+ Invite team" (same styling as "+ Set timeline" + a `plus` icon at 11px).

### 2. Interviews card

Card: `--v2-surface` bg, 1px `--v2-border`, border-radius 14, margin-bottom 20, overflow hidden.

#### Header row
`padding: 16px 20px`, bottom-bordered, flex with gap 16, wrap.
- Left (flex 1): `<h2>Interviews</h2>` (font-size 16, weight 600, letter-spacing -0.3) + subtitle "`${done}` total · uploading a recording or transcript will auto-link it to your questions" (font-size 12.5, color `--v2-text-3`, margin-top 4).
- Right: ghost button "View all" with chevron-right + solid button "Upload interview" with plus icon. Both `size="sm"`.

#### Recent interview rows
For each of the first 3 recent interviews:
- `padding: 13px 20px`, bottom border between rows (none on last).
- Grid `1fr auto`, gap 16.
- Left column (one per row):
  - Title row (flex wrap, gap 8): a 7×7 accent dot if `processing` is true, then title (font-size 13.5, weight 600, letter-spacing -0.1), then a kind chip (Expert / Client / General — font-size 10.5, weight 500, color `--v2-text-3`, bg `--v2-chip-bg`, padding 2/7, radius 999), then meta `· ${when} · ${duration}` (font-size 11.5, `--v2-text-3`).
  - Summary text: font-size 12.5, color `--v2-text-2`, line-height 1.45, margin-top 4.
- Right column: 14px chevron-right, color `--v2-text-3`.
- Whole row is clickable → opens interview detail.

### 3. Project key questions card

Card: same styling as Interviews card.

#### Header row
- Left: `<h2>Project key questions</h2>` (font-size 16, weight 600, letter-spacing -0.3) + subtitle "Each answer re-syncs automatically as new interviews are added" (font-size 12.5, `--v2-text-3`, margin-top 4).
- Right: ghost button "Add question" + plus icon → opens new-question input. Subtle button "Open Tracker" with chevron-right → navigates to Question Tracker.

#### Answered questions (one per question with synthesized answer)

Each is a `PHSynthCard`:

**Top row** (`padding: 16px 20px`, grid `1fr auto`, gap 20, click toggles `expanded` only when not editing):

- Left:
  - Question text: font-size 14, weight 500, color `--v2-text-2`, line-height 1.45, margin-bottom 10.
  - Working answer (the hero): font-size 15, color `--v2-text`, line-height 1.55, weight 450, letter-spacing -0.2.
    - **Do NOT show an "updated X ago" suffix on the answer.** It was removed.
  - In edit mode: replace working-answer text with a `<textarea>` (4 rows, full width, padding 10/12, font-size 15, line-height 1.55, border 1px `--v2-accent`, radius 8, bg `--v2-surface-2`, resize vertical). Below the textarea, a flex row with helper copy on the left ("Manual edits override the auto-synthesized answer until new interviews trigger a re-sync." — font-size 11.5, `--v2-text-3`) and Cancel + Save buttons on the right. Save → store in `savedAnswer`, exit edit mode. Cancel → reset draft to current value.

- Right: 28×28 ghost edit button (border 1px `--v2-border`, radius 6, edit icon 13px, `--v2-text-3`) — clicking enters edit mode. Then a 14px chevron-down that rotates 180° when expanded (transition 180ms ease).

**Expanded body** (when expanded):

- Padding 0/20/16/20, bg `--v2-surface-2`, top-bordered.
- Section header (paddingTop 14, paddingBottom 6): "CONTRIBUTING INTERVIEWS · ${count}", font-size 11, weight 600, `--v2-text-3`, tracking 0.4, uppercase.
  - **No summary/quote (요약/원문) toggle.** Removed. Always show the `summary` text per row.
- For each contributing interview row (grid `minmax(180px, 220px) 1fr`, gap 14, padding 8/0, dashed bottom border between):
  - Left: source name (font-size 12, weight 600, `--v2-text`, ellipsis) + ` · ${when}` (font-size 11, `--v2-text-3`).
  - Right: the answer summary text (font-size 12.5, `--v2-text-2`, line-height 1.4, single-line ellipsis with `title` attr for full text on hover).

#### Open questions area ("No answers yet")

Below the list of answered questions, a separate section on `--v2-surface-2`, top-bordered, padding 14/20.

**Section header row**: "NO ANSWERS YET · ${openCount}" on the left (font-size 11, weight 600, `--v2-text-3`, uppercase, tracking 0.4) + "Click a question to see how each interview covered it" on the right (font-size 11, `--v2-text-3`).

**Add-question input** (visible only when `addingQuestion` is true): pinned at the **top** of this section.
- Inline row: padding 10/10, radius 8, border 1px solid `--v2-accent`, bg `--v2-surface`, margin-bottom 8.
- A 12px plus icon (`--v2-accent`), then a borderless input with placeholder "Type a new research question and press Enter" (autofocus when opened; Enter submits, Esc cancels), then a text "Cancel" button (`--v2-text-3`), then a solid Add button (`--v2-accent` bg, white text, 4px 10px, radius 5, font-size 11.5).

**Question rows** (one per open question — `PHOpenQuestionCard`):

Stacked, dashed bottom border between rows.

Collapsed state:
- Click target row, padding 9/0, gap 12, flex.
- 10px dot icon (`--v2-text-3`).
- Question text (flex 1): font-size 13, color `--v2-text-2`, line-height 1.4.
- Right side: a small summary line of coverage (font-size 11, `--v2-text-3`), e.g. `"2 mentioned, no clear answer · 5 not discussed"` — derived from the question's `coverage` array.
- 13px chevron-down on the far right (rotates 180° on expand).
- If `coverage` is empty, no chevron; row is not clickable.

Expanded state (below the row):
- Padding 6/0/12/22.
- For each coverage entry (grid `minmax(180px,240px) 130px 1fr`, gap 14, padding 7/0, dashed bottom border between rows):
  - Left: interview title (font-size 12, weight 500, `--v2-text`, ellipsis, `title` attr for tooltip).
  - Middle: status indicator — 6×6 dot in `--v2-warning` for `mentioned` or `--v2-text-3` for `not-discussed` + label text "Mentioned, no clear answer" or "Not discussed" (font-size 11, `--v2-text-2`, tracking 0.1).
  - Right: optional `note` text (font-size 12, `--v2-text-3`, italic if present, line-height 1.4, single-line ellipsis with `title` for tooltip).

**Newly-added question highlight**: when a question is just added via Add question, the row gets a 1.5s background fade highlight: `background: color-mix(in oklch, var(--v2-accent) 10%, transparent)` with `transition: background 1500ms ease`, plus `borderRadius: 6`, `margin: 0 -8px`, `padding: 0 8px`. After ~2.5s the highlight is cleared.

---

## Interactions & Behavior

### Add question
1. User clicks "Add question" in card header.
2. The dashed-bordered input row appears at the top of the "No answers yet" section, autofocused.
3. User types and presses Enter (or clicks Add) → new question is prepended to the local extra-questions list, the input closes, and the new row is highlighted for ~2.5s.
4. Esc or Cancel closes without saving.
5. In production, persist via the project's questions API.

### Edit synthesized answer
1. User clicks the small edit (pencil) button on a synth card.
2. The working answer is replaced inline with a textarea pre-filled with the current answer.
3. Save → write the manual edit to the question's synthesis (overrides auto-synthesis until a new interview triggers a resync; this rule should be enforced server-side).
4. Cancel → reset textarea to last saved value, exit edit mode.
5. The card does NOT toggle expand/collapse while editing.

### Expand answered question
- Click anywhere on the top row (outside edit textarea / actions) → expand/collapse the contributing-interviews list. Chevron rotates 180°.

### Expand open question
- Click row → expand to show per-interview coverage. Only enabled if `coverage` has entries.

### Upload interview
- "Upload interview" button → opens upload dialog (existing flow). After upload, the page should re-fetch the project's questions; any newly synthesized answers replace the corresponding question's synthesis. Updated questions move from "No answers yet" to the answered list.

### Empty / partial states
- **No week timeline set on project**: Week label shows a "+ Set timeline" CTA instead of N/N + bar.
- **No team members**: Team label shows a "+ Invite team" CTA instead of avatar stack.
- **No coverage data on an open question**: row is not clickable, summary text reads "No interviews yet", no chevron.
- **No open questions and no extras**: hide the "No answers yet" section entirely (unless `addingQuestion` is true, in which case show it just for the input).

### Responsive
The prototype is fixed width 1320 inside the design canvas. In production:
- The page should fluid-resize from at least 1024px wide. The center column has a `max-width: 1120` and centers itself.
- Below 1024px, this V2 page falls back to mobile layout (out of scope for this handoff — see existing mobile components).

---

## State

```ts
// Page-level
addingQuestion: boolean        // is the new-question input visible?
newQuestion: string            // new-question input value
extraOpenQs: Question[]        // locally added questions awaiting persistence
highlightId: string | null     // id of the row to fade-highlight

// PHSynthCard (per card)
expanded: boolean
editing: boolean
draft: string                  // textarea value while editing
savedAnswer: string            // committed manual override

// PHOpenQuestionCard (per card)
expanded: boolean
```

In your codebase, `extraOpenQs` should be a transient client-side queue that flushes to the server on submit; once persisted, the question comes back through the normal questions list and the local copy is cleared.

---

## Data contracts

These shapes are derived from `project-home-data.jsx`. Use them as the source of truth for the props the page expects.

```ts
type Project = {
  id: string;
  name: string;
  client: string;
  stream: string;
  weekNow?: number;            // optional — empty state if missing
  weekTotal?: number;          // optional — empty state if missing
  interviews: {
    done: number;              // total done; this is what we display
    // planned removed — do not show
  };
  team: TeamMember[];          // [] = invite empty state
};

type TeamMember = {
  name: string;
  role: string;                // "EM", "Associate", "Partner", ...
  initials: string;            // 2-char display label
};

type Question = {
  id: string;
  text: string;
  tags: string[];
  synthesis?: Synthesis;       // present when there is an answer
  answers: Answer[];           // [] = open question
  coverage?: CoverageEntry[];  // for OPEN questions: how each interview touched it
};

type Synthesis = {
  answer: string;              // the working answer (auto + manual edits)
  // (note: prototype carried `updated`, `version`, `changelog` — UI no longer
  //  surfaces `updated` next to the answer. Keep on server, hide in this view.)
};

type Answer = {
  interviewId: string;
  source: string;              // e.g. "CSO, 글로벌 물류 플랫폼 A사"
  when: string;                // human-readable
  stance: 'aligns' | 'nuances' | 'contradicts';
  quote: string;               // direct quote (kept server-side; not shown in this view)
  summary: string;             // shown in expanded contributing-interviews list
};

type CoverageEntry = {
  interviewId: string;
  status: 'mentioned' | 'not-discussed';
  note?: string;               // optional one-liner; shown on expanded row
};

type RecentInterview = {
  id: string;
  title: string;
  kind: 'Expert' | 'Client' | 'General';
  when: string;
  duration: string;
  summary: string;
  answered: string[];          // question ids this interview touched (informational)
  processing: boolean;         // shows the accent dot
};
```

Open questions can have either no coverage entries (show "No interviews yet") or a coverage entry per interview that has been processed. Questions with answers do not need a coverage array.

---

## Avatar / `hashHue`

The team avatars and the sidebar user avatar use a deterministic hue derived from the person's display string, so the same name always renders with the same color and the palette stays cohesive across the app:

```ts
function hashHue(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h) % 360;
}

// Avatar background:
const hue = hashHue(name);
const bg = `linear-gradient(135deg, oklch(62% 0.14 ${hue}), oklch(54% 0.16 ${(hue + 28) % 360}))`;
```

- Lightness 62%/54% and chroma 0.14/0.16 are fixed across all avatars; only hue varies.
- 2px ring is the surface color the avatar sits on (`--v2-surface` for the project strip, `--v2-sidebar` for the sidebar user).
- Initials text: white, font-size ≈ `size * 0.42`, weight 600, letter-spacing -0.2.

This should land in your shared V2 primitives as `<V2Avatar name initials size ring>` and replace any existing index-based or random-color avatar code.

---

## Design tokens (snapshot)

These are the values the prototype uses (dark theme). Confirm your `--v2-*` tokens map to equivalent values; if any drift, prefer your tokens.

```css
--bg:            oklch(16% 0.008 260);
--surface:       oklch(19% 0.010 260);
--surface-2:     oklch(22% 0.010 260);
--surface-3:     oklch(26% 0.012 260);
--sidebar:       oklch(14% 0.008 260);
--border:        oklch(26% 0.010 260);
--border-strong: oklch(34% 0.012 260);
--text:          oklch(95% 0.005 260);
--text-2:        oklch(72% 0.008 260);
--text-3:        oklch(55% 0.010 260);
--accent:        oklch(62% 0.180 250);
--accent-2:      oklch(70% 0.160 240);
--accent-hover:  oklch(56% 0.190 250);
--accent-soft:   color-mix(in oklch, oklch(62% 0.18 250) 14%, transparent);
--chip-bg:       oklch(26% 0.010 260);
--chip-fg:       oklch(78% 0.010 260);
--success:       oklch(72% 0.140 150);
--warning:       oklch(78% 0.140 70);
--danger:        oklch(68% 0.180 25);
```

Spacing / radii used:
- Card radius: 14
- Button radius: 7 (sm) / 8 (md)
- Input radius: 6–8 depending on size
- Avatar radius: half of size (circle)
- Section padding: 16/20 for headers, 13/20 for list rows, 14/20 for open-questions area
- Page outer padding: 24/28/60, max-width 1120

Typography:
- Body: SF Pro Text / -apple-system / Pretendard Variable / Pretendard / Apple SD Gothic Neo, sans-serif.
- Numerics: `font-variant-numeric: tabular-nums` for week and interview counts.
- Letter-spacing: -0.1 default, -0.2 for working answer / accents.

---

## Asset notes

- All icons in the prototype are inline SVGs in `Icon`. Map names to V2Icon names (or to lucide-react where V2Icon is missing), specifically: `home`, `users`, `mic`, `search`, `grid`, `chat`, `list`, `report`, `gear`, `chevron-right`, `chevron-down`, `chevron-up`, `plus`, `dot`, `edit`.
- The "Platoon" wordmark in the sidebar should reuse your existing `PlatoonMark` / brand component.
- No raster assets.

---

## Out of scope for this handoff

- Mobile layout (already covered by your mobile components).
- Topbar functionality beyond layout (search, Hybrid pill, Admin) — keep behavior as it currently is in V2.
- Sidebar behavior — port the visual shape only; nav routing should hook into your existing project nav.
- The design canvas wrapper in `Project Home A v3.html` and `design-canvas.jsx` — presentation only, do not port.

---

## Implementation suggestion

1. Build `<V2Avatar>` (in shared primitives) using `hashHue`. Replace any existing avatar usage in `PHProjectStrip`, `PHSidebar`, and elsewhere in V2.
2. Update `PHProjectStrip` for empty states (week, team) and remove the `phase` line + `+N planned`.
3. Build `PHSynthCard` with inline edit + expand. No summary/quote toggle, no "updated X ago" suffix.
4. Build `PHOpenQuestionCard` with the new coverage-row expansion.
5. Rebuild the page composition in `project-home-a-v3.jsx` order: Interviews card → Project key questions card with answered → No answers yet (input on top, then question rows).
6. Wire the data: project, recent interviews, questions, open-question coverage.

When in doubt, open the prototype HTML side-by-side and match the spacing/typography precisely.
