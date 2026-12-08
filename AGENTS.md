# alex-bridge — agent entrypoint

German-language Bridge-teaching site (Next.js App Router + GOV.UK Frontend,
Dart Sass, and `bun`). `DESIGN.md` is the binding visual specification.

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

## Web search

- Use Keenable's `search_web_pages` for anything that needs the web.
- Follow a search with `fetch_page_content` to read the sources you cite.
- For current library and framework documentation, search for and read the
  official documentation before writing code.

## Doc index — load on demand

Do NOT read everything up front. Load the file that matches the task:

| File               | Load when …                                                                |
| ------------------ | -------------------------------------------------------------------------- |
| `DESIGN.md`        | Any visual/styling change (binding spec; must be updated in the same edit) |
| `docs/css.md`      | Touching styles, tokens, cascade/specificity questions                     |
| `docs/motion.md`   | Animation, reveals, transitions                                            |
| `docs/qa.md`       | Verifying pages visually (screenshots, captures)                           |
| `docs/workflow.md` | Build/test/verify commands, dev-server checks, image assets                |
| `CONTENT.md`       | Adding or editing Markdown content (blog, holiday, quiz, files)            |

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
