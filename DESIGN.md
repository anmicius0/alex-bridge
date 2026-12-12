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
  listing the current course pages. Use one link column on mobile and two on
  desktop. Support Escape, outside-click and route-change closing, and keep the
  full navigation available when JavaScript is disabled.
- Use a three-tier page template. Tier 1 (`/`) has the blue header, a full-width
  blue hero, quick links, a standard GOV.UK notification
  banner (`Neu im Blog`, linked latest post) with `govuk-spacing(6)` below it before
  the content rule, and white content below. Tier 2 (`/kurse`, `/holiday`,
  `/blog`, `/file`, `/quiz`) uses the same header followed by light-blue
  (`govuk-colour('blue', $variant: 'tint-80')`, `#d2e2f1`) breadcrumb and title
  bands with standard dark text and breadcrumbs. Only the homepage has the
  subtle `rgba(255, 255, 255, 0.25)` bottom rule below its header bar, above
  the blue hero. Tier 3 detail pages use the white GOV.UK
  template: a width-container, parent breadcrumbs before the main wrapper,
  then a two-thirds content column and one-third RelatedContent sidebar where
  relevant.
- The `/kurse` index has three sections under a `ContentsList` (see Table of contents):
  `Dienstags-Reihe`, `Weitere Kurse und Seminare` and `Terminplan`, each with a
  `govuk-heading-l` and a thin underline. The Dienstags-Reihe presents
  fixed-slot weekly series like an episode guide: a 5px brand-blue left rule,
  a bold kicker with weekday and time, the linked title, one line of
  description, Wo/Kosten fact rows and a GOV.UK table of date and topic, with a
  blue `Nächster Termin` tag on the next topic. Weitere Kurse lists each other
  course once as a card (linked title, description, then Termine, Uhrzeit,
  Format or Ort, Kosten as bold-label fact rows), sorted by next date, with
  entirely past courses in a collapsed GOV.UK Details section labelled
  `Vergangene Kurse anzeigen`.
  Highlight the next session for series already underway.
  Demo courses appear only outside production (or with `SHOW_TEST_COURSES=true`
  for staging); production never lists or serves them.
  The Terminplan has shareable month and format filters. Offer the current month
  and every published month, including past months. Use the same course
  sessions for the course listings and the calendar. Show the selected
  month in a seven-column GOV.UK table from Monday to Sunday. Keep the weekday
  headers short visually and provide full accessible names. Link dates with
  sessions and give each date link an accessible date, count, and topic label.
  Let the date link fill the whole day cell so users can open its schedule by
  selecting anywhere in that cell. Keep course topic links above the date
  target so they still open their course page.
  Link each short topic to its course page when one exists.
  Use thin full-cell borders, a muted weekday header and empty cells, and a
  subtle selected-day tint. Keep desktop week rows at least five rem tall, with
  rows growing to fit linked topics stacked below the date. Highlight today
  clearly. On mobile, show centered dates and event dots in a compact grid with
  at least 44-pixel date links. List each event-bearing date once below the grid
  with its linked topics, without repeating event counts. Hide that preview list
  when a day is selected. Show only the selected day's full session details
  below the calendar, with the topic before its time and format. Label past
  months and elapsed sessions. Separate multiple topics on the same day with a
  thin mid-grey divider and a small gap in the desktop cells and mobile preview.
  Keep the past-course archive collapsed.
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
  trip, in two-thirds/one-third rows. Structure the profile as a level-two
  heading, one `govuk-body-l` lead, and short `govuk-heading-m` level-three
  sections, with a bulleted list for online teaching and the summary list for
  the offer. Mark major rows with a 2px brand-blue top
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
  descriptions, and the GOV.UK document-list rhythm (observed on
  gov.uk/guidance/the-highway-code): each item has a 1px top rule, 25px above
  and 10px of padding below the rule, with no rule on the first item. Do not add
  row chevrons.
- Tier 3 content pages follow the GOV.UK answer-page template (observed on
  gov.uk/debt-advice): white page, breadcrumbs before `<main>` ending at the
  parent section, then a title row with only the `govuk-heading-xl` H1
  (`govuk-!-margin-bottom-6`, no caption). Below it, one grid row: a
  two-thirds reading column that opens with the lead as a plain `govuk-body`
  paragraph, and a one-third related-content column that starts level with that
  first paragraph (never beside the H1). Related content has a 2px blue top rule,
  a bold 19px heading, 19px links and 15px spacing. Section headings in the
  reading column are 24px bold (`govuk-heading-m`) with 20px below.
  Key facts (format, dates, cost, registration) are a `contact` block: a 1px
  grey left rule, 15px left padding, bold label then value, 30px below.
  On mobile the sidebar follows the content. Keep pages on topic: no
  cross-section link lists (such as `Mehr entdecken`); related content lists
  only siblings of the same section, and course sidebars link to current
  courses, not past ones.
- Course detail pages use this template with a `Kursdetails` level-two heading
  above one contact block of facts. Render course topics with GOV.UK level-two
  headings and bulleted lists. Compare course dates and topics in a captioned
  GOV.UK table with row headers for dates. Keep registration on the page and
  avoid repeating the general-offers inset when those links are already in the
  sidebar.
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
  the GOV.UK answer-page scale beneath the page title: 24px `h2` and 19px bold `h3`/`h4`. Keep reading measures within the two-thirds layout and use
  responsive GOV.UK grid gutters.
- The footer uses the GOV.UK functional surface with a 10px brand-blue top edge. Keep
  its site links and copyright in German and use no Crown or OGL marks.
- Icons are inline SVG with restrained geometry and `aria-hidden="true"` when
  decorative. Do not use emoji or icon fonts in interface chrome.

### Components and accessibility

#### Table of contents

- `ContentsList` follows the GOV.UK guide contents list: a 16px regular
  `Inhalt` label, then a 16px list with a 7.5px-to-10px gap between items and
  an em-dash prefix in a 25px left gutter. Links use the standard link style;
  the current part is plain text with `aria-current`. Give the nav a specific
  accessible name and 40px (`govuk-!-margin-bottom-8`) space below. Place it
  directly under the page title on long single-page references such as
  `/design-system`, linking to each section heading's id.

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
- Error: not-found and recoverable error pages follow gov.uk's "Page not found"
  (two-thirds column, `govuk-heading-xl` with 40px below, short `govuk-body`
  guidance, links to the homepage and `/kurse`, and a small `Status: 404` line).
  Recoverable errors keep the same heading and a primary retry button. No title
  band or sidebar.
- Start-page action: course registration follows the gov.uk start page. An
  `Anmeldung` level-two heading, one `StartButton` (WhatsApp) and an e-mail
  link in a body paragraph, rather than two side-by-side buttons.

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
