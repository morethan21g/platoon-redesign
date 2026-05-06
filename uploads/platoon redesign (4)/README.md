# Handoff: Mobile Meeting Note (Interview Detail)

## Overview

This handoff covers the **mobile interview detail page** for the Platoon redesign — a phone-sized version of the desktop `interviews-v2/[id]` page. It surfaces a single completed interview as four tabs (Q&A Screening, Key Summary, Full Note, Transcript) plus a sticky audio player on the Transcript tab, with a slide-in side drawer for navigation and a light/dark theme toggle.

The desktop counterpart is **`interviews-v2/[id]`** in the production codebase. This mobile design must stay visually and behaviorally consistent with that page — same tokens, same typography ramp, same accent semantics, same data shape. Where this design adds something new (collapsing header, bottom audio player, side drawer), those patterns are documented in `spec.md`.

## About the Design Files

The files in `source/` are **design references** built as inline React (Babel standalone, single HTML page). They run for preview only and are not production code. Recreate them in the target stack — **Next.js + React** — using existing app shell, design tokens, and component library.

## Fidelity

**Pixel-perfect.** All colors, spacing, type scale, micro-interactions (header collapse curve, drawer slide, theme toggle thumb), and audio-player behavior are finalized. Match exactly.

## Target Stack

- **Framework:** Next.js (App Router assumed) + React
- **API:** existing FastAPI backend
- **Reference page:** `interviews-v2/[id]` — reuse its data fetcher, tokens, and any shared primitives (icons, buttons, type styles). This mobile view is a route or responsive variant of that same page.

## Scope

This handoff covers **one screen** with five distinct UI surfaces:

1. **App header** — Platoon mark + drawer trigger (hamburger). Sticky.
2. **Note header** — breadcrumb, title summary (one-line), meta row (date, duration, share). Collapses on scroll.
3. **Tab bar** — 4 tabs: `Q&A Scr..`, `Key Sum..`, `Full Note`, `Transcript`. Underline indicator slides on tab change.
4. **Tab body** — content area, scrolls independently. Each tab has its own component (see `source/mobile-meeting-detail.jsx`).
5. **Audio player** — sticky bottom bar, **only on Transcript tab**. Play/pause, scrubber, ±15s, speed (1x → 1.25x → 1.5x → 2x → 0.75x).

Plus:

- **Side drawer** — slides from left, ~84% width, contains nav items + footer with user info and theme toggle. Backdrop dims behind.
- **Light / Dark theme** — toggle in drawer footer; persisted in `localStorage('mm-theme')`.

## Files

```
design_handoff_mobile_meeting_note/
├── README.md                    ← you are here
├── spec.md                      ← detailed component / interaction spec
├── tokens.md                    ← color & type tokens (dark + light)
├── PROMPT.md                    ← copy-pasteable prompt for Claude
├── reference/                   ← screenshots
│   ├── 01-default-fullnote-dark.png
│   ├── 02-tab-qa-screening.png
│   ├── 03-tab-key-summary.png
│   ├── 04-tab-transcript.png
│   └── 05-light-mode.png
└── source/
    ├── Platoon Mobile Meeting Note.html   ← entry; loads the JSX files below
    ├── ios-frame.jsx                      ← IOSDevice frame (status bar, bezel)
    ├── mobile-meeting-data.jsx            ← MOBILE_NOTE sample data
    ├── mobile-meeting-shared.jsx          ← tokens + MmIcon + helpers
    ├── mobile-meeting-drawer.jsx          ← MmDrawer side menu
    └── mobile-meeting-detail.jsx          ← MmDetail (header, tabs, body, player)
```

## Quick start for the implementer

1. Read **`PROMPT.md`** — that's your starting prompt; everything else expands on it.
2. Open `source/Platoon Mobile Meeting Note.html` in a browser to feel the live behavior (header collapse, drawer slide, audio player, tab switching, theme toggle).
3. Pull tokens from **`tokens.md`** into the existing token system (or alias to `interviews-v2`'s tokens — they should match).
4. Recreate the structure in **`spec.md`** § "Component tree" using the existing app's primitives.
5. Wire data from the same FastAPI endpoint that powers `interviews-v2/[id]`.

## Open questions for the team

- Does this become a **new route** (`/m/interviews/[id]`) or a **responsive breakpoint** of `interviews-v2/[id]`? The design is breakpoint-agnostic but the audio player layout assumes ~390px width.
- Drawer nav targets — these are placeholders in the mockup; map to the real routes (Home, Projects, Settings, etc.).
- Share button action — system share sheet (`navigator.share`) or app-internal share modal?
- Q&A Screening / Key Summary tab visibility — always shown, or only when content exists for that interview?
