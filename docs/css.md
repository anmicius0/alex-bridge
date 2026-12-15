# Styling with GOV.UK Frontend

## Source of truth

- `DESIGN.md` is the binding visual specification.
- `src/styles/govuk.scss` imports the official GOV.UK Frontend Sass and extends
  it with a small set of site patterns: `.app-prose`, `.app-image`,
  `.app-related-items`, `.app-page-header`, `.app-breadcrumb-band`,
  `.app-card-list`, `.app-cards`, `.app-home-cards__link`,
  `.app-border-top-blue`, and the collapsible `.app-nav-header`.
- Use GOV.UK component classes and Sass tokens for all interface styling.
  Site-level `$app-*` tokens sit at the top of `govuk.scss` (see DESIGN.md,
  Design tokens); add a token there instead of a literal value.
- Do not override GOV.UK button colours, shadows, hover states, or focus states.
- Do not add Tailwind, shadcn, CSS Modules, bespoke component styles, or remote
  fonts.

## Assets and Sass

`scripts/copy-govuk-assets.mjs` copies package assets except the GOV.UK
`assets/fonts` directory to the ignored, generated `public/govuk-assets/`
directory. The package scripts run it after installation and before
development and production builds. Because Turbopack's CSS parser rejects a
GOV.UK media query, `scripts/build-govuk-css.mjs` compiles Sass to the ignored
`src/app/govuk-compiled.css` before development and production builds.

The GOV.UK Generic Header pattern and footer are used without government
branding. The site navigation is a custom collapsible drawer. New Transport AA Web Regular and Bold WOFF2 files are
the site's local font faces and lead the GOV.UK typography stack, followed by
Helvetica, Arial, sans-serif. The same stack applies to print. Default GOV.UK
font faces are disabled, and GDS Transport assets are excluded from the
generated public asset directory.

## Markdown

Wrap rendered Markdown output in `.app-prose`. Columns marked `--:` are
right-aligned with tabular numbers, for prices. It applies GOV.UK typography,
spacing, links, lists, tables, blockquotes, and responsive image rules to
generated HTML.
