# Design system

## Binding visual specification

This German Bridge-teaching site uses the official GOV.UK Design System through
`govuk-frontend` 6.6 or later. Render the GOV.UK component classes and Sass
tokens consistently across every route. The site is not a UK government
service, so it must not imply government affiliation.

### Branding and typography

- Use the GOV.UK Generic Header and footer patterns. The header uses the
  site's blue (`#1d70b8`) with white `Bridge mit Alexander` service text. Do
  not use the GOV.UK logotype, Crown or Coat of Arms, Crown copyright notice,
  OGL mark, or GDS Transport font.
- Use one 60px blue header bar at every viewport. Align the 24px type-scale
  wordmark on the left and a full-height `Menü` toggle on the right. On the
  homepage, separate the closed bar from the blue hero with a subtle white
  bottom rule.
- The `Menü` toggle opens an in-flow `#super-navigation-menu` drawer beneath
  the bar. Keep the drawer flush with the bar, with an `Angebote & Inhalte`
  section containing the six primary links and an `Aktuelle Kurse` section
  listing the four course pages. Use one link column on mobile and two on
  desktop. Support Escape, outside-click and route-change closing, and keep the
  full navigation available when JavaScript is disabled.
- Use a three-tier page template. Tier 1 (`/`) has the blue header, a full-width
  blue hero, quick links, a subtle phase-banner-
  style blog notice, and white content below. Tier 2 (`/kurse`, `/holiday`,
  `/blog`, `/file`, `/quiz`) uses the same header followed by light-blue
  (`govuk-colour('blue', $variant: 'tint-80')`, `#d2e2f1`) breadcrumb and title
  bands with standard dark text and breadcrumbs. Only the homepage has the
  subtle `rgba(255, 255, 255, 0.25)` bottom rule below its header bar, above
  the blue hero. Tier 3 detail pages use the white GOV.UK
  template: a width-container, parent breadcrumbs before the main wrapper,
  then a two-thirds content column and one-third RelatedContent sidebar where
  relevant.
- Breadcrumb trails stop at the parent page and never repeat the current page.
- Use the supplied New Transport AA Web Regular and Bold faces throughout the
  site, followed by Helvetica, Arial, sans-serif fallbacks. Keep GOV.UK
  typography weights and sizes, including the bold generic-header homepage
  link. Do not serve or use GDS Transport font files.
- Set the document language to German. All interface labels, errors, empty
  states, and navigation text must be German.
- Use official GOV.UK heading and body classes, spacing, grid, colours,
  responsive breakpoints, and component patterns. Avoid custom visual systems
  and one-off styling.
- Use GOV.UK Frontend's native button palette, shadows, hover and focus states.
  Do not override primary or secondary button colours in site Sass.

### Reverse-engineered GOV.UK page patterns

- Use site blue `#1d70b8`, white `#ffffff`, GOV.UK functional surface
  `#f4f8fb`, text `#0b0c0c`, and hairline borders from the GOV.UK functional
  border tokens.
  Use the Frontend functional Sass colours where available.
- Keep the navigation collapsed at every viewport. The full-height white menu
  toggle opens a functional-surface in-flow drawer with active-route styling,
  course links and comfortable touch targets. The open toggle shares the drawer
  surface without a separating rule. Preserve the GOV.UK yellow keyboard focus
  treatment. Without JavaScript, hide the toggle and show the drawer.
- Tier 1 follows the GOV.UK homepage rhythm: one blue Generic Header bar and a
  full-width blue hero without a CTA button. Follow the hero with a
  white quick-links section using ActionLink, then a quiet latest-blog strip.
  Lay out Alexander's profile and portrait, then the hobby card list and next
  trip, in two-thirds/one-third rows. Mark major rows with a 2px brand-blue top
  rule from desktop upward and 60px top padding. Below desktop, use 30px top
  padding and no rule. Keep the blog tag on one line on mobile.
- Tier 2 section hubs use full-width light-blue (`#d2e2f1`) breadcrumb and title
  bands with standard dark breadcrumbs and text, a parent breadcrumb, XL
  heading and large lead in a two-thirds column; the content below returns to
  white. Keep the bands adjacent, align breadcrumbs to the full grid, and put
  the title band at the start of `<main>` with no second main-wrapper top
  padding. Space the heading and lead closely, with more room before the heading
  and below the lead. Subtitles are concise phrases of 3–7 words without a trailing
  period. Indexes use a single-column topic list: a section heading with a
  bottom hairline, bold `govuk-heading-s` links, concise `govuk-body`
  descriptions, and 1px separators with generous vertical padding. Do not add
  row chevrons.
- Tier 3 pages stay white. Breadcrumbs appear before `<main>` and end at the
  parent section. Put reading content in a two-thirds column and related links
  in a one-third column when useful. Related content starts with a 2px blue
  top rule and uses 1px separators between groups.
- Course detail pages retain the standard PageShell, breadcrumbs, responsive
  grid, and unbranded header. Place a `Kursdetails` level-two heading above
  the facts summary. Render course topics with GOV.UK level-two headings and
  bulleted lists. Compare course dates and topics in a captioned GOV.UK table
  with row headers for dates. Keep registration on the page and avoid repeating
  the general-offers inset when those links are already in the sidebar.
- Blog, travel, and quiz detail sidebars name their collection destination
  explicitly as `Alle Blogbeiträge`, `Alle Bridge-Reisen`, or `Alle Quizfragen`.
  Do not repeat the travel or quiz destination in the cross-links. Keep related
  blog entries. Collection detail dates belong to the semantic page header.
- Markdown body headings on detail pages start at level two beneath the page
  title, with level-three headings for subsections.
- Balance detail-page titles and Markdown headings, and use pretty wrapping for
  prose paragraphs and course fact values. Keep multiline Markdown photo
  credits at readable 1.5 line-height. Article photos use display-sized WebP
  assets up to 1600px on the long edge with embedded metadata preserved.
- After a valid quiz submission, move keyboard focus to a named result group
  while retaining the existing success panel, feedback banner, validation
  focus, and next-question flow.
- Use the GOV.UK type scale and spacing rhythm (16px body-small, 19px body,
  24px body-large; standard heading classes). Unclassed Markdown headings use
  the GOV.UK long-form scale beneath the page title: 36px `h2`, 24px `h3`, and
  19px `h4`. Keep reading measures within the two-thirds layout and use
  responsive GOV.UK grid gutters.
- The footer uses the GOV.UK functional surface with a 10px brand-blue top edge. Keep
  its site links and copyright in German and use no Crown or OGL marks.
- Icons are inline SVG with restrained geometry and `aria-hidden="true"` when
  decorative. Do not use emoji or icon fonts in interface chrome.

### Components and accessibility

#### Which page template to use

- Homepage: `/`. Use the blue hero, white quick-links section,
  latest-content strip, profile and portrait, hobby card list, and upcoming-trip
  summary. Do not reuse the section title band or add a redundant primary-nav
  sidebar.
- Section landing: `/kurse`, `/holiday`, `/blog`, `/file`, and `/quiz`. Use the
  full-width light-blue (`#d2e2f1`) breadcrumb and title bands with standard dark
  breadcrumbs and text, a parent breadcrumb, XL title, and optional concise
  lead in a two-thirds column. Put the collection or task
  list in the white single-column topic-list layout; add related content when
  it helps users reach a useful sibling destination.
- Editorial detail: blog posts, travel entries, and quiz questions under
  `/<collection>/<slug>`. Use the white detail layout, breadcrumbs that stop at
  the collection, a semantic date where available, a two-thirds prose column,
  and a one-third related-links column when relevant.
- Course detail: `/kurse/<slug>`. Use the white detail layout with course
  facts, topics, schedule comparison table, and registration action. Related
  links belong in the sidebar when useful; keep registration in the reading
  content.
- Utility and legal: `/datenschutz`, `/agb`, and other explanatory pages. Use
  the white detail layout with breadcrumbs and a two-thirds reading column.
  Omit the decorative title band and sidebar unless the content needs them.
- Error: not-found and recoverable error pages. Use the white detail layout, a
  concise heading, a clear recovery action, and no collection title band.

- Use GOV.UK Frontend classes for links, buttons, forms, radios, tables,
  summary lists, tags, breadcrumbs, back links, inset text, warning text,
  notification banners, and error summaries.
- Keep prose and index pages within a two-thirds GOV.UK grid column where
  useful. Use breadcrumbs on subpages. The home page uses quick links and
  two-thirds/one-third content rows without a duplicate primary-navigation
  sidebar.
- Present course offerings, quiz indexes, and content indexes as single-column
  topic lists with GOV.UK border colours. Card list
  items use 1px bottom hairlines, heading-s links and body descriptions.
- Use ActionLink for prominent related destinations and GOV.UK block Pagination
  for sequential collection navigation. Keep pagination labels in German.
- Keep keyboard focus highly visible with the GOV.UK yellow focus treatment.
- Use semantic headings, landmarks, labels, accessible names, and status roles.
- All visible product copy is German. Content frontmatter and code identifiers
  remain English where required by the content model.

### Markdown and imagery

- Render generated Markdown inside `.app-prose`, styled with GOV.UK type,
  spacing, links, lists, tables, blockquotes, and responsive images.
- Keep Markdown blockquote borders subtle (1px GOV.UK border colour) so they
  remain distinct from the GOV.UK inset-text callout.
- Keep images responsive and preserve their intrinsic proportions.
- Use GOV.UK spacing and colour tokens for custom layout around official
  components. `surface-background` is `#f4f8fb` in Frontend 6.6.0; borders use
  `$govuk-border-colour` or `govuk-functional-colour(border)`.

### Non-GOV.UK branding restrictions

The domain is `alex-bridge.com`, not `*.gov.uk`. Never include the Crown or
Coat of Arms SVG, GOV.UK logotype, Crown copyright, Open Government Licence
logo, or GDS Transport font. Use the site name “Bridge mit Alexander” in the
generic header and site copyright only in the footer.
