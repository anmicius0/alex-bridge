# alex-bridge — agent entrypoint

German-language Bridge-teaching site (Astro + Tailwind v4, `bun`). The user
judges polish against Apple/Meta/Anthropic official sites; the visual anchor
is anthropic.com itself, inspected live.

## Workflow

For straightforward, bounded coding tasks that do not need extended or
long-term planning, delegate implementation to the `builder` subagent. The
main agent provides a concise, agreed scope, then reviews the builder's
changes and reports the result. Keep substantial, ambiguous, or long-term
planning in the main agent; delegate implementation to `builder` once the
plan is clear.

## Conventions

- DESIGN.md is the binding visual spec. Any visual change must update
  DESIGN.md in the same edit. Never restyle toward a different system without
  user approval.
- User writes English, gives terse corrections. Verify each correction
  against evidence, then apply decisively.

## Doc index — load on demand

Do NOT read everything up front. Load the file that matches the task:

| File | Load when … |
| ---- | ----------- |
| `DESIGN.md` | Any visual/styling change (binding spec; must be updated in the same edit) |
| `docs/css.md` | Touching styles, tokens, cascade/specificity questions |
| `docs/motion.md` | Animation, reveals, transitions |
| `docs/qa.md` | Verifying pages visually (screenshots, captures) |
| `docs/workflow.md` | Build/test/verify commands, dev-server checks, image assets |
| `CONTENT.md` | Adding or editing Markdown content (blog, holiday, quiz, files) |
