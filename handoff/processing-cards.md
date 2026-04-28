# Processing Cards — Handoff for Claude Code

Add the **transcribing** and **note-generating** processing UI from the **Platoon Upload B** prototype to the interview detail page. Reference implementation: `Platoon Upload B.html` → components `ProcessingFull`, `ProcessingStageRow`, `ProcessingTabPlaceholder`.

The core idea: **one card shell for every processing surface in the app**, so the user sees a single, consistent visual language as work moves from audio → transcript → notes.

---

## Scope

Two processing states on the interview detail page:

| State | When | Where the card appears |
|---|---|---|
| **`transcribing`** | Audio uploaded; transcript not yet produced | **Full-width** — replaces the whole split view (transcript + notes panes hidden, audio player hidden) |
| **`generating-notes`** | Transcript ready; one or more notes (Q&A / Summary / Full Note) still being drafted | **Inline inside each unfinished tab** — split view + transcript + audio player all visible; only the notes pane shows the card per tab |

Both use the **same card component** (`ProcessingFull`) with a `phase` prop.

---

## State Machine

```
idle → uploading → transcribing → generating-notes → ready
                       │                  │
                       │                  ├─ qa: done   (real Q&A script renders)
                       │                  ├─ summary: active   (card in tab)
                       │                  └─ fullnote: active  (card in tab)
                       │
                       └─ both panes empty → full-width card
```

Notes generate **in parallel** — there is no queued state. Once a tab finishes, that tab renders the real note immediately while the others keep showing the card.

`processingState` lives at the page level (`InterviewDetailA` prop). Per-tab status during `generating-notes` is decided locally:

```js
const tabStatus = processingState === 'generating-notes'
  ? ({ qa: 'done', summary: 'active', fullnote: 'active' }[tab])
  : 'done';
```

(For the prototype we hardcode Q&A as `done` first to demonstrate the partial-completion case. In production, drive this off the actual job-status payload — each note has its own status.)

---

## Visual Spec (shared card)

**Outer wrapper**
- `phase = 'transcribing'`: full-width, centered, `padding: 40px 32px`, replaces the split view
- `phase = 'generating-notes'` or `phase = 'note'`: inline inside the tab content area, left-aligned, `padding: 8px 0 24px`

**Card**
- Width: `100%`, `max-width: 640px`
- Background: `--surface`
- Border: `1px solid --border`
- Border radius: `14px`
- Padding: `24px 26px`
- Shadow: `0 1px 0 color-mix(in oklch, var(--border) 60%, transparent)`

**Header row** (`flex; gap: 14px; margin-bottom: 18px`)
- Icon box: `38×38, border-radius: 10px, background: color-mix(in oklch, var(--accent) 14%, transparent), color: --accent`
  - Icon `mic` (size 17) for transcribing
  - Icon `sparkles` (size 17) for any generating-notes state
- Title block:
  - Title: `font-size: 14.5px; font-weight: 600; letter-spacing: -0.1px; color: --text`
  - Hint: `font-size: 12.5px; color: --text-2; line-height: 1.5`

**Stage rows** (between top + bottom `1px solid --border`, `padding: 14px 0`, `gap: 12px` between rows)

Two rows always present, in order: `Transcribing audio`, then `Generating <X>`.

Use `ProcessingStageRow` with `state ∈ {'active', 'pending', 'done'}`:

| `state` | Dot | Label color | Label weight | Trailing dots animation | Right column |
|---|---|---|---|---|---|
| `active` | `8px, --accent`, with pulsing `box-shadow: 0 0 0 4px color-mix(--accent 18%)` (animation `procPulse 1.6s`) | `--text` | 600 | three `·` fading via `procDot 1.4s` | clock + ETA |
| `done` | `8px, --success` (no pulse) | `--text` | 500 | none | none |
| `pending` | `8px, --text-3` (no pulse) | `--text-3` | 500 | none | none |

Each row also has a `12px, --text-3` hint line below the label.

**Footer hint** (`margin-top: 14px; font-size: 12px; color: --text-3`)
- Left: contextual text (see Copy below)
- Right: optional **Back to list** link button (`color: --accent, font-weight: 500, font-size: 12px`) — shown only on the full-width transcribing card

---

## Phase-by-phase Behavior

### Phase A — `phase = 'transcribing'`

- **Where:** full-width, replaces split view + hides audio player
- **Header icon:** `mic`
- **Header title:** `Transcribing audio`
- **Header hint:** `Working on <filename>. Notes will start once the transcript is ready.`
  - `<filename>` rendered with `color: --text, font-weight: 500`
- **Stage rows:**
  1. `Transcribing audio` — `state: active`, hint `This usually takes about 3 minutes`, right ETA `~3 min`
  2. `Generating notes` — `state: pending`, hint `Q&A Script, Key Summary, Full Note`, right empty
- **Footer:** `You can safely leave this page — we'll notify you by email when ready.` + **Back to list**

### Phase B — `phase = 'note'` (per-tab card during `generating-notes`)

- **Where:** inline inside an unfinished notes tab (split view stays intact, transcript + audio visible)
- **Header icon:** `sparkles`
- **Header title:** depends on `tab` prop:
  - `qa` → `Generating Q&A script`
  - `summary` → `Generating key summary`
  - `fullnote` → `Generating full note`
- **Header hint:** `Transcript is ready. <per-note hint>.`
  - `qa` → `Pulling questions and answers from your transcript`
  - `summary` → `Identifying the most important takeaways`
  - `fullnote` → `Structuring sections and drafting the full note`
- **Stage rows:**
  1. `Transcribing audio` — `state: done`, hint `Transcript ready`, right empty
  2. `Generating <noun>` — `state: active`, hint same as header per-note hint, right ETA per-note:
     - `qa` → `~1 min`
     - `summary` → `~1 min`
     - `fullnote` → `~2 min`
- **Footer:** `You can read the transcript on the right while we draft this.` (no Back button — they're already inside the page)

### Phase C — `phase = 'generating-notes'` (deprecated full-width form)

We initially considered showing one card for the whole page during note generation, but **per-tab cards are correct** — the transcript should always be visible once it's ready, and each note has its own status. **Don't ship a full-width generating-notes card.** Use `phase: 'note'` per tab instead.

---

## Tab labels during `generating-notes`

In the notes pane tab strip, when `processingState === 'generating-notes'`, each tab label gets a **shimmer text effect** applied to the label `<span>` itself — no spinner, no dot, no badge. The motion is just the gradient sweeping through the text.

```jsx
<span className={isGenerating ? 'shimmer-text' : ''}>{lbl}</span>
```

Once a tab finishes (e.g., Q&A becomes `done`), drop the shimmer class on that tab. Selected-tab underline behavior is unchanged.

CSS for `.shimmer-text` (already in the prototype):

```css
@keyframes procTextShimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
.shimmer-text {
  background: linear-gradient(
    90deg,
    var(--text-3) 0%,
    var(--text) 50%,
    var(--text-3) 100%
  );
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: procTextShimmer 2.4s linear infinite;
}
```

---

## Tokens used

| Token | Where |
|---|---|
| `--surface` | card background |
| `--border` | card border, divider lines |
| `--accent` | active dot, active dot pulse, icon box, icon color, footer link, shimmer mid-stop |
| `--success` | done dot |
| `--text` | titles, active labels |
| `--text-2` | header hint |
| `--text-3` | secondary hints, ETA, pending labels, shimmer end-stops |

All colors use the existing theme variables — no new tokens needed.

---

## Animations

Add these keyframes if they aren't already present:

```css
@keyframes procPulse {
  0%, 100% { box-shadow: 0 0 0 4px color-mix(in oklch, var(--accent) 18%, transparent); }
  50%      { box-shadow: 0 0 0 7px color-mix(in oklch, var(--accent) 8%,  transparent); }
}
@keyframes procDot {
  0%, 80%, 100% { opacity: 0.25; }
  40%           { opacity: 1; }
}
@keyframes procTextShimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

`procPulse` runs at `1.6s ease-in-out infinite` on the active stage dot.
`procDot` runs at `1.4s ease-in-out infinite` on each of the 3 trailing dots (with `0`, `0.18s`, `0.36s` delays).
`procTextShimmer` runs at `2.4s linear infinite` on tab labels in the notes pane during `generating-notes`.

Respect `prefers-reduced-motion` if your codebase has a global guard for it — disable all three.

---

## Behavior notes

- **No skeleton lines, no progress bars inside the card.** The card communicates progress through the active stage row's pulsing dot + dots animation. Earlier drafts had skeleton lines and a sweeping bar — both were removed in favor of a single coherent card across phases.
- **Audio player visibility:** hide during `transcribing` (no audio player while still ingesting), show during `generating-notes` (transcript + audio are usable, only notes are pending).
- **Transcript pane during `generating-notes`:** always visible, behaves exactly like the `ready` state. No special styling.
- **Tab content during `generating-notes`:** if `tabStatus === 'done'`, render the real component (`QAScriptA` / `SummaryA` / `FullNoteA`); otherwise render `<ProcessingFull phase="note" tab={tab}/>`.
- The card is **not interactive** — it has no buttons (apart from the optional **Back to list** on the transcribing card). Don't add cancel/retry affordances here; those belong elsewhere if at all.
- Don't add per-note status indicators (spinner, dot, badge) to the tab labels. Shimmer-on-text is the only signal.

---

## Acceptance criteria

1. With `processingState === 'transcribing'`:
   - Split view is replaced by a centered full-width card. Audio player is hidden.
   - Card matches the spec: `mic` icon, "Transcribing audio" title, two stage rows (active + pending), footer with "Back to list".
2. With `processingState === 'generating-notes'`, with Q&A done and Summary/Full Note still in progress:
   - Split view is intact: tabs + active tab content on the left, transcript on the right, audio player visible.
   - Tab labels for Summary and Full Note shimmer; Q&A does not.
   - Clicking the Q&A tab shows the real Q&A script.
   - Clicking Summary or Full Note shows the same card shell with the matching title/hint/ETA. The first stage row reads `Transcribing audio · Transcript ready` with a green done dot; the second row is active with the per-note copy.
3. With `processingState === 'ready'`: no cards, no shimmer, everything renders normally.
4. The card visual language is **identical** between transcribing (full-width) and per-note (inline) — same paddings, same header layout, same stage row component, same footer style. Only the wrapper's outer padding/justification differs.

---

## Reference files

- `Platoon Upload B.html` — search for:
  - `const ProcessingFull` (the shared card)
  - `const ProcessingStageRow` (the stage row primitive)
  - `const ProcessingTabPlaceholder` (the per-note wrapper — just calls `ProcessingFull` with `phase="note"`)
  - `processingState === 'transcribing'` in `InterviewDetailA` (full-width swap)
  - `'shimmer-text'` (tab label shimmer)
