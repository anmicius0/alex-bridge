# Motion

- Reveal system: `.reveal` + IntersectionObserver (threshold 0.15) in
  `src/hooks/use-motion.ts` (`initMotion`) adds `.is-in`. `prefers-reduced-motion` disables reveals.
  Home benefit cards carry no `.reveal` — they render static so the hero
  word-stagger stays the single orchestrated moment.
- Unrevealed elements are invisible — any screenshot/QA harness must scroll
  the full page (instant behavior, smooth-scroll fights scripted sweeps)
  before capturing.
- Deliberately absent: scroll-expand hero (measured from Anthropic, user opted
  out — stays a static card), image hover zoom (forbidden), logo marquee and
  mega-dropdown timing (no such components).
- Exact easing values live in DESIGN.md → Motion; use those, not generics.
