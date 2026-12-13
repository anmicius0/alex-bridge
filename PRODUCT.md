# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two equal audiences: newcomers in Germany looking to learn Bridge (finding courses, dates, how to sign up), and existing Bridge players following Alexander's results, blog posts, holiday trips and quizzes.

## Product Purpose
Personal website of Alexander Bridge, a Bridge champion and teacher. Courses, trips, blog, files and quizzes support his teaching brand. Success is people trusting Alexander as a teacher and engaging with what he offers.

## Positioning
A personal teaching brand: a titled Bridge player who also teaches, with courses, holiday trips and learning material in one place.

## Operating Context
Next.js App Router site on GOV.UK Frontend, Dart Sass and bun. Content is agent-managed Markdown in `src/content/` (blog, holiday, file, quiz) with no CMS; see CONTENT.md. Courses live under `/kurse`.

## Capabilities and Constraints
- GOV.UK Frontend stays as the base; DESIGN.md is the binding visual spec and must be updated with any visual change.
- All copy is German.
- Content stays in Markdown files, no CMS.

## Evidence on Hand
Real blog posts, holiday trips, files and quizzes in `src/content/`. No testimonials or pricing were confirmed during init; do not fabricate them.

## Product Principles
- Alexander's credibility and teaching come first.
- Serve newcomers and players equally.
- Clear, readable German over decoration.
- Content is edited as Markdown; design must not require a CMS.

## Accessibility & Inclusion
Meet WCAG AA: readable, keyboard-friendly, high contrast, suited to an older audience.
