# Handoff: Speaker Labelling for Client Meeting Notes

## Overview

This handoff covers the **speaker labelling system** for the Platoon Client Meeting Note feature. It lets users identify, rename, filter, and merge speakers across meeting notes and transcript, where speakers are auto-detected by STT and often need cleanup (renaming from generic "Speaker 1" and merging duplicates where STT splits one person into two).

## About the Design Files

The files in `source/` and `reference/` are **design references created in HTML/JSX** — prototypes showing intended look and behavior, not production code to copy directly. They run as inline React via Babel standalone for preview purposes only.

Your task is to **recreate these designs in the target codebase's existing environment** (React, Vue, SwiftUI, native, etc.) using its established patterns, component library, and design tokens. If the codebase does not yet have a speaker-handling UI layer, use these designs as the spec; if it does, align with existing conventions.

## Fidelity

**High-fidelity.** Colors, typography, spacing, interactions, and micro-animations are all finalized. Recreate pixel-perfectly using the target codebase's tokens/components where possible.

## Scope

This handoff covers four interlinked surfaces:

1. **Speaker bar** — top strip above the meeting note listing all speakers as colored chips
2. **Inline speaker chips** — chips embedded in each note bullet showing who said it
3. **Transcript speaker headers** — speaker name + color rail per transcript line
4. **Merge dialog** — modal for merging STT-duplicated speakers

---

## Data Model

Each speaker:
```ts
type Speaker = {
  id: string;           // e.g. "s1"
  label: string;        // display name — editable ("Consultant 1", "Jihoon Park", etc.)
  role: 'client' | 'consultant';
};
```

Each note bullet and transcript line references speakers by id:
```ts
type NoteItem = {
  id: string;
  headline: string;
  by: string[];         // speaker ids (can be multi-speaker)
  ts: string;           // "03:12"
  subs?: { by?: string[]; text: string; ts?: string }[];
};

type TranscriptLine = {
  speakerId: string;
  ts: string;
  text: string;
};
```

Source data shape: see `source/data-meeting.jsx`.

---

## Color System

Role drives a hue **family**; individuals within a role get a small hue shift so transcript scanning distinguishes people while the role split is visible at a glance.

- **Consultant** (cool): `oklch(68% 0.14 H)` with `H = 220 → 260` across siblings (blue → indigo)
- **Client** (warm): `oklch(72% 0.15 H)` with `H = 25 → 55` across siblings (red-orange → amber)

Exact function (see `meeting-detail.jsx` → `speakerColor`):

```js
const speakerColor = (id) => {
  const s = speakerMap[id];
  if (!s) return 'oklch(65% 0.02 260)';
  const siblings = speakers.filter(x => x.role === s.role);
  const idx = siblings.findIndex(x => x.id === id);
  const n = Math.max(1, siblings.length - 1);
  const t = n === 0 ? 0 : idx / n;
  if (s.role === 'client') {
    const hue = 25 + t * 30;
    return `oklch(72% 0.15 ${hue})`;
  }
  const hue = 220 + t * 40;
  return `oklch(68% 0.14 ${hue})`;
};
```

If the target platform lacks `oklch()` support, precompute to sRGB hex at build time — the six values we currently use are stable per-role ordering.

---

## Surfaces

### 1. Speaker Bar (top strip)

**Location**: Above the note content, below the tabs (Request Summary / Full Note).

**Layout**:
- Horizontal flex row, `padding: 10px 24px`, `borderBottom: 1px solid var(--border)`, background is a subtle tint between `--surface` and `--bg`
- Left label: `users` icon + "SPEAKERS" (11.5px, uppercase, `letter-spacing: 0.4`, `color: var(--text-3)`, weight 550)
- Hint text: "Click to filter · hover for actions" (11.5px, `var(--text-3)`)
- Spacer flex-grow
- Chips (one per speaker), right-aligned
- "Reset" button appears when any filter is active

**Chip spec**:
- Height 24px, padding `0 9px`, border-radius 999px
- Font: 11.5px, weight 550, `letter-spacing: 0.1`
- Default state: `background: color-mix(in oklch, {color} 14%, transparent)`, text in `{color}`, transparent border
- Selected (filter active) state: solid `{color}` background, white text, `{color}` border
- 5×5px dot on the left (role color)
- Label text
- On hover, padding-right animates from 9px → 26px (120ms) revealing a ••• button at right edge
- ••• button: 20×20px circle, bg `color-mix(in oklch, {color} 22%, transparent)`, opens a popover menu anchored below

**Chip interactions**:
- Single click → toggle filter (multi-select; filtered speakers' notes/transcript highlight, others dim)
- Double-click → inline rename (chip turns into input, same size, focused ring in speaker color)
- Hover ••• → open popover menu:
  - **Rename…** — puts chip into edit mode
  - **Merge into another…** — opens merge dialog
  - **Filter by this speaker** / **Remove filter** — toggles filter

**Rename input**:
- Height 24px, padding `0 9px`
- `border: 1.5px solid {color}`, radius 12px
- Background `var(--surface)`, text `var(--text)`
- Focus ring: `box-shadow: 0 0 0 3px color-mix(in oklch, {color} 20%, transparent)`
- Width ~130px
- Enter → save, Esc → cancel, blur → save

### 2. Inline Speaker Chip (in note bullets)

Same visual vocabulary as the top-bar chip but sits **inline with the note text** — reads as `[chip] text content [▶ ts]`.

**Spec**:
- Height 21px (main) / 19px (sub-bullet)
- Font 11.5px / 11px
- Padding `0 8px`, gap 5px, border-radius 999px
- Same color treatment as top-bar chip (14% tint default, solid when filtered)
- 5×5px left dot
- `vertical-align: middle` so chip sits centered on the 14px/1.65-line text

**Sub-bullet variant**: same pattern at size="sm"; appears at start of a sub-bullet before its text.

**Click behavior**: click toggles filter; double-click starts rename (same as top bar — the top bar and inline chip share the same `SpeakerChip` interaction model).

### 3. Timestamp Pill (inline with notes)

Immediately follows note text:
- Height 18px, padding `0 6px`, radius 4px, margin-left 8px
- Background `color-mix(in oklch, var(--accent) 14%, transparent)`, color `var(--accent)`
- Font 10.5px weight 500, monospace, tabular-nums
- Leading ▶ play icon (8px)
- `vertical-align: middle`
- Click → jumps audio playhead to that timestamp

### 4. Transcript Pane (right side)

Each line is rendered with:
- Speaker label (11px uppercase, weight 600, in speaker color) with a 5×5 color dot before it
- Timestamp (10.5px, monospace, `var(--text-3)`)
- Line text (13px, line-height 1.65)
- Row padding `8px 10px`, radius 7px
- Active line (when audio playhead is on it): `color-mix(in oklch, var(--accent) 10%, transparent)` background, 2px left border in `--accent`, play icon shown
- Filter-dimmed rows: opacity 0.35

Clicking a row jumps audio to its timestamp.

### 5. Merge Dialog

Modal overlay, 440px wide, centered.

**Header row**: source speaker avatar (36×36, role color) → chevron → "?" placeholder avatar (gray) → close button.

**Title**: "Merge "{label}" into…" (16px, weight 600).

**Helper**: "All lines and bullets attributed to {label} will be reassigned. This is useful when STT split one person into two speakers." (12.5px, `var(--text-3)`).

**Candidate list**: vertical list of all other speakers. Each row:
- 30px avatar (role color, white initials)
- Name + role (role as 11px caption, capitalized)
- Chevron-right
- Hover: background lightens, border picks up target speaker's color

Click a candidate → call merge handler → close dialog → show toast "Speakers merged · N lines reassigned".

---

## Interactions Summary

| Action | Gesture | Effect |
|---|---|---|
| Filter by speaker | Click chip (top bar or inline) | Toggles that speaker in filter set; notes not involving filtered speakers are hidden, transcript lines not matching are dimmed |
| Clear all filters | Click "Reset" (top bar) or individual chips | Empties filter set |
| Rename | Double-click chip, OR chip hover → ••• → Rename | Inline input replaces chip; Enter saves, Esc cancels, blur saves |
| Merge | Chip hover → ••• → Merge into another… | Opens merge dialog |
| Jump to moment | Click any timestamp pill in notes, or any transcript row | Audio seeks; transcript scrolls to active row |

---

## Merge Behavior

When user merges `sourceId` into `targetId`:

1. Reassign every `transcript[i].speakerId === sourceId` → `targetId`.
2. Reassign every `noteItem.by` entry from `sourceId` to `targetId` (deduplicate resulting array).
3. Reassign sub-bullet `by` entries the same way.
4. Remove the source speaker from the speakers list.
5. If source was in the filter set, remove it.
6. Show a success toast: "Speakers merged · {N} lines reassigned" (N = transcript lines that were reassigned).

In the prototype the data is read from a static JSON module, so the merge demo just drops the source speaker. **Production must do the full reassignment** above.

---

## Role-Change is NOT Supported

Earlier iterations included role toggling (client ↔ consultant). This was removed — role is determined at ingest time from meeting metadata. Do not expose role change UI.

---

## Accessibility

- All chips/buttons need accessible names matching their visible label
- Rename input must autofocus and select-all on open
- Merge dialog must trap focus and close on Escape/backdrop click
- Filter state changes should update `aria-live` (polite) with something like "Filtering by 2 speakers"
- Color is not the sole channel for role — use the icon/label prefix or semantic grouping when communicating role

---

## Design Tokens

Reuse the target codebase's existing tokens. Values used in the prototype:

| Token | Value | Purpose |
|---|---|---|
| `--bg` | `#0b0d11` | Page background |
| `--surface` | `#12151a` | Cards, bar backgrounds |
| `--surface-2` | `#191d24` | Hover/secondary surface |
| `--border` | `rgba(255,255,255,0.08)` | Dividers |
| `--border-strong` | `rgba(255,255,255,0.14)` | Popover/modal borders |
| `--text` | `rgba(255,255,255,0.94)` | Primary text |
| `--text-2` | `rgba(255,255,255,0.72)` | Secondary |
| `--text-3` | `rgba(255,255,255,0.5)` | Tertiary |
| `--accent` | `oklch(70% 0.13 245)` | Primary / focus / timestamp |
| `--success` | `oklch(72% 0.16 155)` | Merge toast |

Actual computed values are in `source/variation-a-shell.jsx` (`themeA` function) — these are design-reference values; prefer the target codebase's tokens of equivalent role.

## Files in this handoff

- `source/meeting-detail.jsx` — Top-level component, state management (speakers, filterSet, mergeMode, editingSpeaker), `speakerColor`, `initials`, merge/rename handlers
- `source/meeting-speaker-bar.jsx` — Top speaker bar (`SpeakerBarA`), chip with popover menu (`SpeakerChipA`), menu primitives, filter-pill row
- `source/meeting-body.jsx` — Inline `SpeakerChip` (the one embedded in notes), `TsPill`, `MeetingItem`, `TranscriptPane`, `MergePrompt` (merge modal)
- `source/data-meeting.jsx` — Sample data (speakers + transcript + notes) showing the shape
- `reference/Platoon Client Meeting Note.html` — Runnable prototype; open in a browser to interact

## Notes on the prototype code

- Written as inline JSX consumed by Babel standalone — don't copy `window.XYZ = ...` export patterns, use normal module imports.
- Styling is inline `style={{}}` for prototype convenience — port to the codebase's styling solution (CSS modules, styled-components, Tailwind, etc.).
- The prototype couples speaker state with the meeting detail component; in production consider extracting a `useSpeakers(meetingId)` hook or equivalent store slice, since the same operations (rename/merge/filter) apply to both meeting detail and any list view that shows speaker metadata.
