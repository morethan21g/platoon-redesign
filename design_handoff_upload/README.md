# Handoff: Platoon — New Interview (Upload) page

## Overview

This is the **New Interview** screen for Platoon — the page where a user uploads an audio/video/text file representing an interview, fills in metadata (type, language, project, segment, expert details, etc.), and submits it. Once submitted, the row appears in the Interviews list with its processing status; the user does **not** land on the interview detail page after submitting.

The defining UX principle of this screen: **upload starts the moment a file is dropped, and proceeds in the background while the user fills in metadata.** The user can submit at any point — they never have to wait for transcription to finish before clicking Submit.

---

## About the design files

The HTML file in this bundle (`Platoon Upload B.html`) is a **design reference prototype** built in vanilla HTML + inline JSX (Babel). It is **not** production code to copy directly — it inlines styling, mocks data, and renders inside a single file for review purposes only.

Your task is to **recreate this design in the target codebase using its own conventions** — React + Tailwind on Next.js, the existing component primitives (Button, Input, Select, Toast, etc.), the existing routing/navigation, and the existing token system. Use the HTML as the visual + behavioral spec; lift exact pixel values, copy, and state machines from it.

Tailwind notes:
- The mock uses inline styles with `oklch()` color values and `var(--token)` references. Map these into your Tailwind theme (`tailwind.config.js`) under `theme.extend.colors` so the same tokens are available as utility classes.
- Use Tailwind's `dark:` variant — see [Theming](#theming) below.

---

## Fidelity

**High-fidelity (hifi).** Final colors, typography, spacing, copy, and interactions are all intentional. Recreate pixel-perfectly using your codebase's libraries and patterns.

---

## Screens included

There is **one main screen** (the upload form) with several visual states:

1. **Idle** — no file selected (`screenshots/01-upload-idle.png`)
2. **Uploading / transcribing** — file is processing in background (`screenshots/02-upload-uploading.png`)
3. **Ready to submit** — file fully processed, form filled (`screenshots/03-upload-ready-with-expert.png`)

There is also a transient **Uploading screen** (`UploadingScreen` component in source) shown after the user clicks Submit if processing isn't yet done — but this is currently bypassed in the flow (Submit immediately calls `onDone()` and returns to the list view).

---

## Layout

### Outer shell
- `width: 100vw; height: 100vh; display: flex` — sidebar + main column
- **Sidebar** (left, 240px wide, collapsible to 56px). Background `var(--sidebar)`. Contains: logo, project switcher, nav items (Home, Expert Sourcing, Interviews [active], Search, Question Tracker, Chat, Questionnaires, Executive Report, Project Settings), user footer.
- **Main column** (`flex: 1`, `min-width: 0`):
  - **Topbar** (52px tall) — search input, env switcher (Hybrid), settings icon, Admin link
  - **Page body** (`overflow: auto`, `padding: 24px 32px`)

### Page body — New Interview
Single column, max-width ~880px, centered with default left alignment.

```
┌─────────────────────────────────────────┐
│ Breadcrumb: Interviews / Default / New  │
│ Interview                               │
│                                         │
│ # New Interview                         │
│ Drop a file — we'll start processing    │
│ right away while you fill in the rest.  │
│                                         │
│ ┌─ Dropzone (idle) ─────────────────┐  │
│ │   ↑                                │  │
│ │   Drop your file to start          │  │
│ │   Uploading begins immediately…    │  │
│ │   MP3 · WAV · M4A · FLAC | TXT…    │  │
│ └────────────────────────────────────┘  │
│                                         │
│ ┌─ Form card ───────────────────────┐  │
│ │ Type *           [Expert][Client]…│  │
│ │ Summary Lang. *  [English ▾]      │  │
│ │ Project *        [Default ▾]      │  │
│ │ Segment          [Select… ▾]      │  │
│ │ ▸ Advanced options                │  │
│ │                                    │  │
│ │ ── Expert details (when type=     │  │
│ │    expert) ──                      │  │
│ │ Name (e.g. John Smith)            │  │
│ │ [Title]   [Company]               │  │
│ │ [Network] [Cost]                  │  │
│ │ [Bio…]                            │  │
│ │                                    │  │
│ │ Key Questions  — drives Q&A script│  │
│ │ [textarea]                        │  │
│ │                                    │  │
│ │ ── Submit bar ──                  │  │
│ │ {status text}        [Submit ▸]   │  │
│ └────────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### Dropzone
- Card: full width, dashed `1.5px var(--border-strong)` border, `border-radius: 14px`, padding `48px 24px`, background `var(--surface)`. Drag-over state: solid `var(--accent)` border, background tinted `color-mix(in oklch, var(--accent) 5%, var(--surface))`.
- Icon: 48×48 circle, `background: color-mix(in oklch, var(--accent) 14%, transparent)`, contains arrow-up icon in `var(--accent)`.
- Heading: 16px / 600 weight / `var(--text)`, copy: "Drop your file to start"
- Subtext: 13px / 450 weight / `var(--text-2)`, copy: "Uploading begins immediately. Fill in details while it processes."
- Format chips row (12px text, `var(--text-3)`): `MP3 · WAV · M4A · FLAC | TXT · DOCX · PDF · VTT`

### Active file row (replaces dropzone once file dropped)
- Card: surface bg, `border: 1px solid var(--border)`, `border-radius: 12px`, padding `16px 20px`
- Left: 40×40 file icon tile (rounded, `var(--surface-2)` bg)
- Middle: filename (14px / 550 weight) + meta line "MP3 · 1.9 MB · {phase}" where phase is one of:
  - `Uploading…` (with spinning loader, color `var(--accent)`)
  - `Transcribing audio…` (loader, `var(--accent)`)
  - `Ready — processed in background` (check icon, `var(--success)` green)
  - `Upload failed` (`var(--danger)` red)
- Right: × close button (clears file)
- Below row: 4px-tall progress bar — `var(--surface-2)` track, fill is `linear-gradient(90deg, var(--accent), var(--accent-2))`, transitions to solid `var(--success)` when ready. Width animates with `width 260ms ease-out`.

### Form card
- Background `var(--surface)`, `border: 1px solid var(--border)`, `border-radius: 14px`, padding `20px 24px`.
- Each row uses a 2-column grid: `gridTemplateColumns: '160px 1fr'`, `gap: 24px`, `marginBottom: 18px`.
- Left column: label (12.5px / 550 weight / `var(--text)`) + optional asterisk `*` in `var(--accent)` if required + optional hint (11.5px / `var(--text-3)`, line-height 1.5).
- Right column: control.

#### Type segmented control
- Three options: **Expert Interview**, **Client Weekly**, **General**
- Inline pill segmented control, height ~30px, surface-2 background, active segment has surface bg + border.
- Below the control: helper text (12px / `var(--text-2)`) describing the selected type:
  - Expert Interview → "External or client expert. Generates Q&A script, summary, and note."
  - Client Weekly → (similar weekly-meeting-specific copy)
  - General → (catch-all copy)

#### Select inputs (Summary Language, Project, Segment)
- Custom dropdown, height 36–40px, `var(--surface)` bg, `var(--border)` border, 8px radius, padding `0 10px`.
- Caret icon on right (`var(--text-3)`).
- Language select shows flag emoji prefix.

#### Expert details section (visible only when Type = Expert Interview)
- Section header: small uppercase label "Expert details" (10.5px / 600 / letter-spacing 0.6px / `var(--text-3)`)
- Vertical stack with `gap: 10px`:
  - Single full-width input: placeholder "Name (e.g. John Smith)" — **optional** (was previously required, no longer is)
  - 2-col grid: Title | Company
  - 2-col grid: Network | Cost
  - Full-width textarea: "Bio (a few sentences)…", min-height ~72px

All inputs share `inputStyle`:
- height 36px (textarea: auto), padding `0 10px`, border `1px solid var(--border)`, radius 8px, bg `var(--surface)`, font 13px, color `var(--text)`. Focus: `border-color: var(--accent)`, `box-shadow: 0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)`.

#### Key Questions
- Section header + helper microcopy: "Key Questions  — drives the Q&A script"
- Full-width textarea, ~5 rows.

#### Advanced options
- Collapsed disclosure ("▸ Advanced options"). When expanded, exposes dev-mode-style fields. Default collapsed.

### Submit bar (bottom of form card)
- `marginTop: 20px`, `display: flex`, `alignItems: center`, `gap: 12px`.
- **Status text** (left, `flex: 1`, 12px / `var(--text-3)`):
  - `idle`: "Drop a file to enable submit."
  - `uploading` / `transcribing`: "Processing will continue in the background — submit anytime."
  - `ready`: ✓ "File ready — submit to add to your library" (in `var(--success)`, 12px / 550)
- **Submit button** (right):
  - height 44px, padding `0 24px`, radius 10px, no border
  - bg `var(--accent)` when enabled, `var(--surface-3)` when disabled
  - text `#fff` enabled, `var(--text-3)` disabled
  - 13.5px / 600 weight, letter-spacing -0.1px
  - shadow when enabled: `0 1px 4px color-mix(in oklch, var(--accent) 40%, transparent)`
  - active state: `transform: translateY(1px)` on mousedown
  - chevron-right icon (14px) on right
  - **Label states:**
    - `submitting` → "Finishing…"
    - `idle` or `ready` → "Submit"
    - `uploading` / `transcribing` → "Submit & keep processing"
  - **Disabled when:** no file selected, OR upload phase is `error`. (Expert name is **not** required — even when Type = Expert.)

---

## Interactions & behavior

### Upload state machine

```
uploadPhase: 'idle' | 'uploading' | 'transcribing' | 'ready' | 'error'
```

- File dropped or selected → `uploadPhase = 'uploading'`, progress = 0, kicks off interval timer (mock: increments by 3–9% every 280ms).
- Progress crosses 60% → `uploadPhase = 'transcribing'`.
- Progress reaches 100% → `uploadPhase = 'ready'`, interval cleared.
- File cleared (× button) → reset to `idle`, progress = 0.

In production this should be wired to your real upload + transcription pipeline (e.g. `tus` or signed S3 PUT for upload, then a job queue for transcription) — the design just expresses the **states** the UI should reflect.

### Submit behavior
- **Always allowed** as long as a file exists and `uploadPhase !== 'error'`. Specifically: the user does NOT have to wait for upload/transcription to complete.
- On click:
  - `submitting = true` (button shows "Finishing…", disabled)
  - If `uploadPhase === 'ready'`, wait 300ms then navigate.
  - Otherwise, wait 800ms then navigate.
  - Calls `onDone()` which navigates back to the **Interviews list** view (NOT to the interview detail page). The new row appears at the top, showing its processing status (Uploading / Transcribing / Ready). Users can click into it from the list once it's ready.
- Backend should accept the submit even if upload/transcription are still in progress, persist the metadata, and continue background processing.

### Form validation
- Required fields (marked with `*`): Type, Summary Language, Project.
- All other fields, including Expert Name, are optional. Users can backfill metadata from the interview detail view later.

### Hover / focus / active states
- Inputs: focus = accent border + 3px accent-tinted ring (see `inputStyle` above).
- Buttons (Submit): hover keeps current bg; active = `translateY(1px)`.
- Sidebar nav item hover: `background: var(--surface-2)`.
- Dropzone hover/drag-over: solid accent border + tinted bg.

### Animations / transitions
- Progress bar width: `transition: width 260ms ease-out, background 300ms`.
- Buttons & nav: `transition: background 120ms, transform 120ms`.
- Sidebar collapse: `transition: width 240ms cubic-bezier(.2,.8,.2,1)`.
- Stepper indicator: `transition: background 160ms, color 160ms`.

### Loading spinner (used in file row + submit)
Inline SVG, 10–12px, `<path d="M21 12a9 9 0 1 1-6.2-8.6"/>`, `stroke-width: 3`, `animation: spin 1s linear infinite`. Define `@keyframes spin { to { transform: rotate(360deg) } }` once globally.

---

## State management

State variables for the upload page (all local to `UploadFlowA` in the mock — adapt to your store/form library):

```ts
type UploadPhase = 'idle' | 'uploading' | 'transcribing' | 'ready' | 'error';

interface UploadFormState {
  // File
  file: File | null;
  uploadPhase: UploadPhase;
  progress: number; // 0–100

  // Required metadata
  type: 'expert' | 'client-weekly' | 'general';
  language: string;          // ISO code or display label
  project: string;           // project id

  // Optional metadata
  segment: string;
  keyQuestions: string;

  // Expert details (only relevant when type === 'expert', all optional)
  expertName: string;
  expertTitle: string;
  expertCompany: string;
  network: string;
  cost: string;
  bio: string;

  // Submit lifecycle
  submitting: boolean;
}
```

Suggested approach in Next.js + React:
- **Form state**: `react-hook-form` with `zod` schema. `expertName` and friends are `.optional()`.
- **Upload state**: separate hook (`useFileUpload`) that owns `file`, `uploadPhase`, `progress` and exposes a clean status interface. Keep it independent of the form so an in-flight upload survives form re-renders.
- **Submit handler**: posts the metadata + an upload-id (returned by the upload hook the moment the upload starts) to your `/api/interviews` endpoint. Server creates the row immediately with status reflecting upload phase. Then `router.push('/interviews')`.
- Toast on success ("Interview added — processing in background").

### Data fetching needs
- Project list (for Project select)
- Segment list (for Segment select; can lazy-load on focus)
- Language list (small, static — keep client-side)

---

## Theming

The mock supports **light** and **dark** themes via CSS custom properties on a wrapping element (`themeVars`). **Light is the default**; dark is opt-in (Tweaks panel in the mock; in production this is `prefers-color-scheme` + a user setting).

### Light tokens
| Token | Value |
|---|---|
| `--bg` | `oklch(98.5% 0.003 260)` |
| `--surface` | `oklch(100% 0 0)` |
| `--surface-2` | `oklch(96% 0.004 260)` |
| `--surface-3` | `oklch(93% 0.005 260)` |
| `--sidebar` | `oklch(97% 0.003 260)` |
| `--border` | `oklch(90% 0.005 260)` |
| `--border-strong` | `oklch(82% 0.005 260)` |
| `--text` | `oklch(22% 0.01 260)` |
| `--text-2` | `oklch(44% 0.008 260)` |
| `--text-3` | `oklch(60% 0.006 260)` |
| `--chip-bg` | `oklch(94% 0.004 260)` |
| `--chip-fg` | `oklch(35% 0.01 260)` |
| `--success` | `oklch(62% 0.14 150)` |
| `--warning` | `oklch(70% 0.14 70)` |
| `--danger` | `oklch(58% 0.18 25)` |

### Dark tokens
| Token | Value |
|---|---|
| `--bg` | `oklch(16% 0.008 260)` |
| `--surface` | `oklch(19% 0.01 260)` |
| `--surface-2` | `oklch(22% 0.01 260)` |
| `--surface-3` | `oklch(26% 0.012 260)` |
| `--sidebar` | `oklch(14% 0.008 260)` |
| `--border` | `oklch(26% 0.01 260)` |
| `--border-strong` | `oklch(34% 0.012 260)` |
| `--text` | `oklch(95% 0.005 260)` |
| `--text-2` | `oklch(72% 0.008 260)` |
| `--text-3` | `oklch(55% 0.01 260)` |
| `--chip-bg` | `oklch(26% 0.01 260)` |
| `--chip-fg` | `oklch(78% 0.01 260)` |
| `--success` | `oklch(72% 0.14 150)` |
| `--warning` | `oklch(78% 0.14 70)` |
| `--danger` | `oklch(68% 0.18 25)` |

### Accent (Platoon blue, default)
| Token | Value |
|---|---|
| `--accent` | `oklch(65% 0.16 245)` |
| `--accent-2` | `oklch(70% 0.14 230)` |
| `--accent-hover` | `oklch(58% 0.17 245)` |

(Other accents — violet, emerald, amber, indigo, graphite — exist in the mock for theming exploration; ship blue for now.)

### Tailwind config snippet

```js
// tailwind.config.js — theme.extend.colors
colors: {
  bg: 'var(--bg)',
  surface: { DEFAULT: 'var(--surface)', 2: 'var(--surface-2)', 3: 'var(--surface-3)' },
  sidebar: 'var(--sidebar)',
  border: { DEFAULT: 'var(--border)', strong: 'var(--border-strong)' },
  text: { DEFAULT: 'var(--text)', 2: 'var(--text-2)', 3: 'var(--text-3)' },
  accent: { DEFAULT: 'var(--accent)', 2: 'var(--accent-2)', hover: 'var(--accent-hover)' },
  success: 'var(--success)',
  warning: 'var(--warning)',
  danger: 'var(--danger)',
},
```

Then drive light/dark via a `data-theme` attribute on `<html>` (or `next-themes`) that swaps the `--*` values.

---

## Typography

```
font-family: "SF Pro Text", -apple-system, BlinkMacSystemFont, "Pretendard Variable", Pretendard, "Apple SD Gothic Neo", sans-serif;
font-feature-settings: "cv11", "ss01";
letter-spacing: -0.1px;
```

Use Pretendard for Korean fallback (Platoon supports Korean speakers). Confirm "SF Pro Text" via the system stack on macOS / iOS; on other platforms it falls through.

### Type scale used on this page
| Use | Size | Weight | Color |
|---|---|---|---|
| Page title (`h1`) | 22px | 600 | `--text` |
| Page subtitle | 13.5px | 450 | `--text-2` |
| Breadcrumb | 12.5px | 450 | `--text-3` (active item: `--text`) |
| Section header (uppercase) | 10.5px | 600, ls 0.6px | `--text-3` |
| Form field label | 12.5px | 550 | `--text` |
| Field hint | 11.5px | 450 | `--text-3` |
| Input value | 13px | 450 | `--text` |
| Helper / status | 12px | 450 | `--text-3` |
| Submit button | 13.5px | 600, ls -0.1px | `#fff` |
| File row title | 14px | 550 | `--text` |
| File row meta | 12px | 450 | `--text-2` |

---

## Spacing scale used

- Page horizontal padding: `32px`
- Page vertical padding: `24px`
- Card padding: `20px 24px`
- Form row vertical gap: `18px`
- Form row column gap: `24px`
- Between dropzone and form card: `16–20px`
- Submit bar `gap: 12px`, `marginTop: 20px` from form fields

## Border radius

| Use | Radius |
|---|---|
| Cards (form, dropzone) | 14px |
| File row, processing modal | 12px |
| Buttons (Submit) | 10px |
| Inputs / selects / segmented | 8px |
| Tags / chips | 5–7px |

## Shadows

- Submit button (enabled): `0 1px 4px color-mix(in oklch, var(--accent) 40%, transparent)`
- Focus ring: `0 0 0 3px color-mix(in oklch, var(--accent) 18%, transparent)` (used as `box-shadow` on inputs)
- Cards: no shadow — flat with 1px borders.

---

## Assets

The mock uses no external image assets. Icons are inline SVG (`Icon` component). Notable icon names referenced on this page: `arrow-up`, `chevron-right`, `chevron-down`, `check`, `x`, `search`, `mic`, `home`, `users`, `list`, `settings`, `file-audio`, `file-text`. Use your existing icon library (e.g. `lucide-react`) — names map naturally.

The Platoon mark logo is an inline SVG defined as `PlatoonMark` in the file (gradient from `--accent` to `--accent-2`). Replace with your real brand mark if available.

---

## Files in this bundle

- `Platoon Upload B.html` — the design reference. Open in a browser to interact with it. Default theme is light; toggle via the on-page "Tweaks" panel (bottom-right) to see dark.
- `screenshots/` — captured states:
  - `01-upload-idle.png` — idle / no file
  - `02-upload-uploading.png` — file uploading, progress bar in motion
  - `03-upload-ready-with-expert.png` — file ready, form card visible (Expert Interview type selected)
- `README.md` — this file.

### Source location of the upload component within the HTML

If you want to read the JSX directly:
- `UploadFlowA` — the main component for this screen (search the file for `const UploadFlowA = `, around line 1359).
- `Stepper` — the step indicator (search `const Stepper = `, around line 1851).
- `UploadingScreen` — the post-submit fullscreen processing view, currently bypassed (around line 2097).
- `themeA` — token map for light/dark + accents (around line 345).

---

## Open questions / decisions for the developer

1. **Step 2 / Stepper**: the mock's stepper shows "Basic Info" and "Interview Details" as two steps, but in this version step 2 is skipped (everything's on one page). Decide whether to ship as one page (recommended — simpler) or split. If one page, the `Stepper` component can be removed.
2. **Real upload pipeline**: the mock fakes upload progress with a `setInterval`. Wire this to your real upload mechanism (signed URL upload + transcription job).
3. **Optimistic list insertion**: when Submit is pressed, optimistically insert the row at the top of the Interviews list with the current upload phase, so the user sees their item immediately on landing.
4. **Toast / confirmation**: consider a toast on the list view confirming "Interview submitted — processing in background."
5. **Dark mode trigger**: the mock uses an in-page Tweak; in production tie it to `prefers-color-scheme` plus a user-setting override.
