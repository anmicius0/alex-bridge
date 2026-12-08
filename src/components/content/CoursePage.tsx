import type { ReactNode } from 'react';
import { PageShell } from '@components/layout/PageShell';
import { CourseFacts } from '@components/content/CourseFacts';
import { RelatedContent } from '@components/govuk/RelatedContent';
import { PageHeader } from '@components/layout/PageHeader';

export function CoursePage({
  title,
  description,
  facts,
  currentHref,
  children,
}: {
  title: string;
  description: string;
  facts: { term: string; value: string }[];
  currentHref?: string;
  children: ReactNode;
}) {
  return (
    <PageShell
      width="two-thirds"
      sidebar={
        <RelatedContent
          title="Weitere Angebote"
          links={[
            { label: 'Alle Kurse', href: '/kurse' },
            { label: 'Die Blattbewertung', href: '/kurse/blattbewertung' },
            {
              label: 'Grundprinzipien in der Gegenreizung',
              href: '/kurse/grundprinzipien-gegenreizung',
            },
            {
              label: 'Keine Angst vor Sans-Atout',
              href: '/kurse/sans-atout-luebeck',
            },
            {
              label: 'Verbessern Sie Ihre Reizung',
              href: '/kurse/ungestoerte-reizung',
            },
            { label: 'Bridge-Reisen', href: '/holiday' },
            { label: 'Tägliches Quiz', href: '/quiz' },
          ].filter((link) => link.href !== currentHref)}
        />
      }
      breadcrumbs={[
        { label: 'Startseite', href: '/' },
        { label: 'Kurse', href: '/kurse' },
      ]}
    >
      <PageHeader
        title={title}
        description={description}
        caption="Kurs & Seminar"
      />
      <h2 className="govuk-heading-m">Kursdetails</h2>
      <CourseFacts facts={facts} />
      {children}
    </PageShell>
  );
}
