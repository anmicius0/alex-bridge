import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';
import { Details } from '@components/govuk/Details';
import { InsetText } from '@components/govuk/InsetText';
import {
  formatScheduleDate,
  getUpcomingSchedule,
  schedule,
} from '@features/calendar/schedule';

const description = 'Webinare, Seminare und Termine';
export const metadata = { title: 'Kurse - Alexander Bridge', description };

const courses = [
  {
    title: 'Die Blattbewertung',
    href: '/kurse/blattbewertung',
    description: 'Hände realistisch und partnerschaftlich bewerten',
    metadata: 'Online-Webinar · 4 Termine · 15 € / 50 €',
  },
  {
    title: 'Grundprinzipien in der Gegenreizung',
    href: '/kurse/grundprinzipien-gegenreizung',
    description: 'Sicher in die Reizung der Gegenseite einsteigen',
    metadata: 'Online-Webinar · 4 Termine · 15 € / 50 €',
  },
  {
    title: 'Keine Angst vor Sans-Atout',
    href: '/kurse/sans-atout-luebeck',
    description: 'Sans-Atout sicher und mit Plan spielen',
    metadata: 'Präsenz-Seminar · Lübeck · 32 €',
  },
  {
    title: 'Verbessern Sie Ihre Reizung',
    href: '/kurse/ungestoerte-reizung',
    description: 'Reizungen verstehen und passende Antworten finden',
    metadata: 'Online-Webinar · 4 Termine · 15 € / 50 €',
  },
];

function ScheduleTable({ entries }: { entries: typeof schedule }) {
  return (
    <table className="govuk-table">
      <thead className="govuk-table__head">
        <tr className="govuk-table__row">
          <th scope="col" className="govuk-table__header">
            Datum
          </th>
          <th scope="col" className="govuk-table__header">
            Uhrzeit
          </th>
          <th scope="col" className="govuk-table__header">
            Thema
          </th>
        </tr>
      </thead>
      <tbody className="govuk-table__body">
        {entries.map((entry) => (
          <tr
            className="govuk-table__row"
            key={`${entry.date}-${entry.time}-${entry.title}`}
          >
            <td className="govuk-table__cell govuk-!-font-tabular-numbers">
              {formatScheduleDate(entry.date)}
            </td>
            <td className="govuk-table__cell govuk-!-font-tabular-numbers">
              {entry.time ? `${entry.time} Uhr` : '—'}
            </td>
            <td className="govuk-table__cell">
              {entry.href ? (
                <Link className="govuk-link" href={entry.href}>
                  {entry.title}
                </Link>
              ) : (
                entry.title
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function CoursesPage() {
  const upcoming = getUpcomingSchedule();
  return (
    <PageShell
      width="full"
      headerBand={{ title: 'Kurse', description }}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <h2 className="govuk-heading-m app-cards__heading--underline">
        Kursangebote
      </h2>
      <ul className="app-card-list">
        {courses.map((course) => (
          <li className="app-card-list__item" key={course.href}>
            <h3 className="govuk-heading-s app-cards__heading">
              <Link className="govuk-link" href={course.href}>
                {course.title}
              </Link>
            </h3>
            <p className="govuk-body app-card-list__description">
              {course.description}
            </p>
            <p className="govuk-body-s govuk-!-margin-bottom-0">
              {course.metadata}
            </p>
          </li>
        ))}
      </ul>
      <h2 className="govuk-heading-l govuk-!-margin-top-8">Terminplan</h2>
      {upcoming.length ? (
        <ScheduleTable entries={upcoming} />
      ) : (
        <>
          <InsetText>
            <p className="govuk-body">
              Aktuell stehen keine kommenden Einzeltermine bevor. Neue Termine
              werden hier veröffentlicht.
            </p>
          </InsetText>
          <Details summary="Vergangene Termine anzeigen">
            <ScheduleTable entries={schedule} />
          </Details>
        </>
      )}
    </PageShell>
  );
}
