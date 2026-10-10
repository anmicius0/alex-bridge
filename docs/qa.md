# Visual QA (screenshot verification)

- Headless captures need: forced `prefers-color-scheme: light`, dev-toolbar
  removal (dev-only artifact, never in production), a full-page instant scroll
  sweep to trigger reveals, and a normal-height viewport (tall viewports +
  `body min-h-screen justify-between` fabricate giant voids).
- Known non-bugs: sticky header appearing mid-frame in stitched captures,
  footers looking cut in stitched captures — verify with measured element
  boxes (`getBoundingClientRect` + scrollHeight accounting) before treating
  pixels as truth.
