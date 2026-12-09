import type { ReactNode } from 'react';
import { PageShell } from '@components/layout/PageShell';
import { CourseFacts } from '@components/content/CourseFacts';
import { RelatedContent } from '@components/govuk/RelatedContent';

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
  const currentCourses = [
    { label: 'Bridge-Blitzseminare 2027', href: '/kurse/blitzseminare' },
    {
      label: 'Tipps für die Wettbewerbsreizung',
      href: '/kurse/wettbewerbsreizung',
    },
    { label: 'Special Topics', href: '/kurse/special-topics' },
  ].filter((link) => link.href !== currentHref);

  return (
    <PageShell
      width="two-thirds"
      title={title}
      lead={description}
      sidebar={
        <RelatedContent
          title="Verwandte Inhalte"
          links={[{ label: 'Alle Kurse', href: '/kurse' }, ...currentCourses]}
        />
      }
      breadcrumbs={[
        { label: 'Startseite', href: '/' },
        { label: 'Kurse', href: '/kurse' },
      ]}
    >
      <h2 className="govuk-heading-m">Kursdetails</h2>
      <CourseFacts facts={facts} />
      {children}
    </PageShell>
  );
}
