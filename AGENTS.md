# Agent workflow

For straightforward, bounded coding tasks that do not need extended or long-term planning, delegate implementation to the `builder` subagent. The main agent should provide a concise, agreed scope, then review the builder's changes and report the result. Keep substantial, ambiguous, or long-term planning in the main agent; delegate implementation to `builder` once the plan is clear.

# Project rules (alex-bridge)

## Source of truth
- DESIGN.md is the binding visual spec (Anthropic-derived system, v2). Any visual change must update DESIGN.md in the same edit. Never restyle toward a different system without user approval — the user judges polish against Apple/Meta/Anthropic official sites.
- User writes English, gives terse corrections. Verify each correction against evidence, then apply decisively.

## Environment
- Package manager is bun (`bun run build`). Dev server runs on port 4321 and listens on IPv6 localhost — verify with `http://localhost:4321`, not 127.0.0.1.
- After every change: `bun run build` must pass and the affected route must return 200.

## CSS architecture (Tailwind v4 + Astro)
- Global tokens live in `src/styles/global.css` (`:root` vars + `@theme`). Component `<style>` blocks are Astro-SCOPED: a selector referencing an ancestor outside the component (e.g. `.page-content-section .cta-room` inside CtaRoom.astro) is rewritten and silently never matches. Cross-component rules belong in global.css.
- Specificity: scoped component selectors carry an extra attribute selector. A global override must beat them — e.g. `main .page-content-section section.cta-room`, not a tied-specificity selector that loses on source order (component styles inject later).
- Theme: the site always opens in light ivory, like anthropic.com. Dark is strictly opt-in via the header toggle (persisted in localStorage). Never reintroduce `prefers-color-scheme` auto-darkening in CSS or JS.

## Motion
- Reveal system: `.reveal` + IntersectionObserver (threshold 0.15) in Layout.astro adds `.is-in`. `prefers-reduced-motion` disables reveals. Unrevealed elements are invisible — any screenshot/QA harness must scroll the full page (instant behavior, smooth-scroll fights scripted sweeps) before capturing.
- Deliberately absent: scroll-expand hero (measured from Anthropic, user opted out — stays a static card), image hover zoom (forbidden), logo marquee and mega-dropdown timing (no such components).

## Visual QA
- Headless captures need: forced `prefers-color-scheme: light`, dev-toolbar removal (dev-only artifact, never in production), a full-page instant scroll sweep to trigger reveals, and a normal-height viewport (tall viewports + `body min-h-screen justify-between` fabricate giant voids).
- Known non-bugs: sticky header appearing mid-frame in stitched captures, footers looking cut in stitched captures — verify with measured element boxes (`getBoundingClientRect` + scrollHeight accounting) before treating pixels as truth.

## Content notes
- Quiz/holiday/blog content is agent-managed Markdown (see CONTENT.md) — date mismatches between badges and titles (e.g. Lissabon) are content fixes, not layout bugs. Flag them; don't restyle around them.
