# PROMPT.md — Implementation prompt for Claude

Copy-paste the block below into Claude (Claude Code or chat) along with the contents of the `design_handoff_mobile_meeting_note/` folder. Adjust the route and import paths to your codebase.

---

## Prompt

> You are implementing the **mobile interview detail page** for Platoon. A complete design handoff is provided at `design_handoff_mobile_meeting_note/`. Read the entire folder before starting:
>
> - `README.md` — overview, scope, fidelity expectations
> - `spec.md` — component-by-component spec (component tree, data model, behaviors, edge cases)
> - `tokens.md` — color, type, spacing, motion tokens (dark + light)
> - `reference/*.png` — pixel-accurate screenshots of every state
> - `source/` — runnable HTML/JSX prototype that demonstrates all interactions live; open `Platoon Mobile Meeting Note.html` in a browser to feel header collapse, drawer, audio player, theme toggle, tab switching
>
> ### Stack
>
> - **Next.js (App Router) + React** — production codebase
> - **FastAPI** backend, already implemented
> - The desktop counterpart is **`interviews-v2/[id]`** — reuse its tokens, data fetcher, and shared primitives wherever possible. This mobile design must stay consistent with that page (same accent semantics, same speaker color logic, same data shape).
>
> ### Fidelity
>
> **Pixel-perfect.** Match the screenshots exactly. Spacing, type scale, micro-interactions, and motion curves are finalized in `tokens.md` and `spec.md`.
>
> ### Scope
>
> Build one screen — the mobile interview detail page — with these surfaces:
>
> 1. App header (Platoon mark + drawer trigger)
> 2. Note header that **collapses on scroll** (breadcrumb + subtitle + meta row → collapsed shows only breadcrumb + share button)
> 3. Tab bar with 4 tabs: `Q&A Scr..`, `Key Sum..`, `Full Note`, `Transcript`
> 4. Tab body — distinct layouts per tab (see `spec.md` § 4)
> 5. Sticky audio player at bottom — **only on Transcript tab** (play/pause, scrubber, ±15s, speed cycle)
> 6. Side drawer from the left with nav + theme toggle (light/dark, persisted in `localStorage('mm-theme')`)
>
> ### Implementation steps
>
> 1. **Tokens first.** Pull values from `tokens.md`. If desktop `interviews-v2/[id]` already defines these, alias to those — do not redeclare. If not, add to the same token system at the same level. OKLCH values must be preserved (Tailwind v3.3+ / v4 supports OKLCH natively).
>
> 2. **Data layer.** Reuse the existing FastAPI endpoint that powers `interviews-v2/[id]`. Map its response to the shape in `spec.md` § "Data model". The `MOBILE_NOTE` constant in `source/mobile-meeting-data.jsx` shows the expected shape with realistic content.
>
> 3. **Routing.** Decide with the team: a new route (`/m/interviews/[id]`) or a responsive variant of the existing `interviews-v2/[id]` route. See README "Open questions". Default to **responsive variant** unless the team says otherwise — share the data fetcher, branch the layout below `768px` (or whatever the existing breakpoint is).
>
> 4. **Component structure.** Use the tree in `spec.md` § "Component tree". Split into files matching that tree. Reuse existing primitives from the codebase (Button, Icon, Sheet/Drawer, etc.) — only build new components for the mobile-specific patterns (collapsing note header, mobile audio player, tab bar with truncated labels).
>
> 5. **Header collapse.** Implement using the formula in `spec.md` § 2: `collapse = clamp(scrollTop / 80, 0, 1)`. Listen to scroll on the tab body container, not on `window`. All transforms use the transitions specified there. Verify against `reference/01-default-fullnote-dark.png` (expanded) and the live prototype's collapsed state.
>
> 6. **Audio player.** Wire to an `<audio>` element. Persist `currentTime` in `localStorage` keyed by interview id so a refresh resumes where the user left off. The active transcript line highlight is computed each frame from `audio.currentTime` (or `requestAnimationFrame` polled state) — no DB state.
>
> 7. **Theme.** Apply tokens by setting CSS variables on a root container. Wrap defaults with the `localStorage` hydration pattern the codebase already uses. Transition all color/border properties with `280ms ease`.
>
> 8. **Drawer.** Use the codebase's existing Sheet/Drawer primitive if available. Theme toggle inside the footer is a custom segmented control — see `source/mobile-meeting-drawer.jsx` for the exact thumb animation (`cubic-bezier(.34,1.56,.64,1) 220ms`).
>
> 9. **A11y.** Tabs as `role="tablist"`, audio player scrubber as `<input type="range">` with `aria-label`, drawer close as `aria-label="Close menu"`, theme toggle as `role="switch"`. Keyboard nav per `spec.md` § 8.
>
> 10. **Verify.** Open the page on a 390×844 viewport (iPhone 14/15 Pro). Compare side-by-side with each screenshot in `reference/`. Specifically check:
>     - Header in collapsed state matches (only breadcrumb + small share button visible)
>     - Tab underline insets 14px from each side of the active tab
>     - Q&A "Q" badge is `accent-soft` background with `accent` text
>     - Key Summary numbered badges (1, 2, 3) styled identically to Q&A "Q" badge
>     - Active transcript line has full-width `accent-soft` background
>     - Audio player: 38px play button, 999px radius, scrubber thumb is 14×14 white circle with 1px accent border
>     - Light mode: backgrounds become near-white, but accents and speaker colors retain similar perceived contrast
>
> ### Do not
>
> - Don't invent visual variations not shown in screenshots.
> - Don't add filler nav items, badges, or info chrome — only what's spec'd.
> - Don't change the accent hue or speaker colors. They are deliberate.
> - Don't reimplement icons from scratch — map `MmIcon` names to the codebase's existing icon set (lucide-react likely).
> - Don't omit the header collapse — it's the page's signature interaction.
>
> ### When you're done
>
> Push a draft PR. In the description, link each screenshot in `reference/` to the corresponding rendered state in your implementation, plus a Loom of the live interactions (header collapse, tab swap, drawer + theme toggle, audio playback with active-line highlight).

---

## Tips for the human handing this off

- **Bundle the folder.** When sending to Claude Code, bundle `design_handoff_mobile_meeting_note/` (incl. screenshots) and grant access to the existing repo. Claude Code reads PNGs natively.
- **Run the prototype.** Before kicking off implementation, open `source/Platoon Mobile Meeting Note.html` once in a browser — the static screenshots can't show the collapse curve, drawer slide, or theme toggle bounce. Record a quick Loom and attach it to the prompt for highest fidelity.
- **Confirm the open questions** in `README.md` § "Open questions" before Claude starts — they affect routing and component decomposition.
- **Iterate visually.** Pixel-perfect QA is faster with overlay diffs. After Claude's first pass, screenshot the implementation at 390×844 and overlay against `reference/` images at 50% opacity.
