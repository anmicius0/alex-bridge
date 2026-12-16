import type { ReactNode } from 'react';
import { PageShell } from '@components/layout/PageShell';
import { CourseFacts, type CourseFact } from '@components/content/CourseFacts';
import {
  CourseEnded,
  CourseRegistration,
} from '@components/content/CourseSections';
import { getBerlinToday, getSessionsFor } from '@features/calendar/calendar';
import { RelatedContent } from '@components/govuk/RelatedContent';

const courseLinks = [
  { label: 'Bridge-Blitzseminare 2027', href: '/kurse/blitzseminare' },
  {
    label: 'Tipps für die Wettbewerbsreizung',
    href: '/kurse/wettbewerbsreizung',
  },
  { label: 'Special Topics', href: '/kurse/special-topics' },
];

export function CoursePage({
  title,
  description,
  facts,
  currentHref,
  registration,
  sessionSignup = false,
  children,
}: {
  title: string;
  description: string;
  facts: CourseFact[];
  currentHref?: string;
  /** Course name for the registration message, e.g. `die Webinarreihe …` */
  registration?: string;
  /** Let signed-in users pick single sessions (weekly series) */
  sessionSignup?: boolean;
  children: ReactNode;
}) {
  const currentCourses = courseLinks.filter(
    (link) => link.href !== currentHref
  );

  const sessions = currentHref ? getSessionsFor(currentHref) : [];
  const today = getBerlinToday();
  const hasEnded =
    sessions.length > 0 && sessions.every((entry) => entry.date < today);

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
      <CourseFacts
        facts={
          registration && !hasEnded
            ? [
                ...facts,
                {
                  term: 'Anmeldung',
                  value: (
                    <a className="govuk-link" href="#anmeldung">
                      Online oder per WhatsApp anmelden
                    </a>
                  ),
                },
              ]
            : facts
        }
      />
      {children}
      {registration &&
        (hasEnded ? (
          <CourseEnded />
        ) : (
          <CourseRegistration
            course={registration}
            slug={(currentHref ?? registration).replace(/^\//, '')}
            title={title}
            sessions={
              sessionSignup
                ? sessions.map(({ date, time, shortTopic }) => ({
                    date,
                    time,
                    shortTopic,
                  }))
                : undefined
            }
          />
        ))}
    </PageShell>
  );
}
