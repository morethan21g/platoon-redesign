# Speaker AI Suggestion — Handoff (V2a)

## What this is

The "AI suggestion" feature for renaming a speaker chip — re-designed to fit the existing dark-theme Platoon design system.

The suggestion is now **integrated into the existing chip hover menu** (the `•••` button) rather than a floating card. This keeps a single entry point for all chip actions, removes the dominant blue Apply button, and matches the existing menu styling (`MenuItem` rows, `var(--surface)` background, `var(--border-strong)` border, etc.).

The suggested speaker name is displayed as a **single line**, e.g. `한화토탈 에저스 김병국` (org + name combined).

---

## Files in this handoff

| File | Purpose |
|---|---|
| `preview.html` | Self-contained interactive preview of V2a. Open in a browser to play with it. |
| `SpeakerChip.snippet.jsx` | The drop-in chip component to replace the existing `SpeakerChipA`. |
| `README.md` | This file. |

---

## How it works

### Visual
- The chip itself is **unchanged** when no suggestion exists.
- When a suggestion exists, a small **✦ sparkle badge** appears at the top-right of the chip (purely decorative — gentle pulse animation).
- Hovering the chip reveals the existing `•••` button (unchanged).
- Clicking `•••` opens the menu.

### Menu structure
The menu is the same component as before, but with **conditional sections** at the top:

1. **If a suggestion exists** (and isn't already accepted/dismissed):
   - `AI SUGGESTION` caption row (uppercase, 11px, `--text-3`)
   - `✓  Apply 한화토탈 에저스 김병국` — applies the suggestion
   - `✕  Dismiss suggestion` — hides it permanently
   - Divider
2. **If a suggestion was already accepted**:
   - `↶  Revert to Client 1` — undo
   - Divider
3. **Existing rows** (always shown):
   - `Rename…`
   - `Merge into another…`
   - `Filter by this speaker`

This means the menu *gracefully grows* from 3 rows → 5 rows + divider when there's a suggestion. Same chrome, same scroll-free height.

### State
Three flags per speaker id:
- `accepted: boolean` — chip label switches to the suggested name
- `dismissed: boolean` — sparkle disappears, suggestion section hidden
- *(neither)* — sparkle visible, menu shows Apply / Dismiss

If `accepted` is true, hovering the chip shows the `Revert` action so the user can always back out.

---

## How to apply this

The change is local to two files in the prototype repo (likely your prod equivalents):
- `meeting-speaker-bar.jsx` — `SpeakerChipA` component
- `meeting-detail.jsx` — needs to thread two new handlers and read suggestion state

### Step 1 — extend the speaker data shape

Add an optional `suggestion` field to each speaker:
```ts
type Speaker = {
  id: string;
  label: string;
  role: 'client' | 'consultant';
  suggestion?: string;        // e.g. "한화토탈 에저스 김병국" — full one-liner
  suggestionAccepted?: boolean;
  suggestionDismissed?: boolean;
};
```

### Step 2 — add two handlers in `meeting-detail.jsx`

Alongside the existing `renameSpeaker`, `changeRole`, etc., add:
```jsx
const acceptSuggestion = (id) => {
  setSpeakers(prev => prev.map(s => s.id === id
    ? { ...s, label: s.suggestion, suggestionAccepted: true }
    : s));
};

const dismissSuggestion = (id) => {
  setSpeakers(prev => prev.map(s => s.id === id
    ? { ...s, suggestionDismissed: true }
    : s));
};

const revertSuggestion = (id) => {
  // Restore the original slot label. You'll need to keep the original
  // somewhere — either compute from index ("Client 1") or store as `originalLabel`.
  setSpeakers(prev => prev.map(s => s.id === id
    ? { ...s, label: s.originalLabel ?? s.label, suggestionAccepted: false }
    : s));
};
```

Pass them into `speakerProps`:
```jsx
const speakerProps = { ...existing, acceptSuggestion, dismissSuggestion, revertSuggestion };
```

### Step 3 — replace `SpeakerChipA`

Open `meeting-speaker-bar.jsx`. Replace the body of `SpeakerChipA` and the JSX of its hover menu with `SpeakerChip.snippet.jsx`. The diff is small:
- Add the sparkle badge JSX inside the chip wrapper.
- Add the suggestion + accepted-revert + divider blocks at the top of the menu.
- Pass `speaker.suggestion` and the three new handlers through.

The existing `MenuItem` component is reused as-is.

### Step 4 — confirm tokens

The snippet uses these existing CSS custom properties (already in your theme):
- `--surface`, `--surface-2`, `--border`, `--border-strong`, `--text`, `--text-2`, `--text-3`
- `--accent-2` for the sparkle badge background

No new tokens needed.

---

## Things to watch

- **Sparkle animation**: there's a gentle 2.4s pulse keyframe (`sparklePulse`). Drop it into your global stylesheet or scope it. If you have `prefers-reduced-motion` handling, respect it for this badge too.
- **Korean width**: `한화토탈 에저스 김병국` is ~13 visible glyphs. Menu `minWidth: 220` is sized for this. If suggestions can be much longer, the menu will grow; that's fine.
- **Multiple chips with suggestions**: nothing prevents multiple sparkles at once. They animate in sync (all use the same keyframe), which reads as intentional.
- **Order**: the `Apply` row is the FIRST thing in the menu — primary action, primary position. Don't reorder below `Rename`.

---

## Open questions for you

1. Does "Apply" text or "Use this name" or just "한화토탈 에저스 김병국" (no verb) read better? Current: `Apply 한화토탈 에저스 김병국`.
2. Should `Dismiss` be a destructive (red) action, or neutral as it is now? I left it neutral.
3. Should accepting also auto-fill the role (e.g. if "한화토탈" implies client)? Out of scope here.
