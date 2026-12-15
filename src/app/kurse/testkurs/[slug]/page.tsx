import { pageMetadata } from '@lib/seo';
import { notFound } from 'next/navigation';
import { CoursePage } from '@components/content/CoursePage';
import { CourseSection } from '@components/content/CourseSections';
import { DateDisplay } from '@components/content/DateDisplay';
import { getStartTime } from '@lib/format';
import { getBerlinToday } from '@features/calendar/calendar';
import {
  areTestCoursesEnabled,
  getDevelopmentTestCourses,
} from '@features/calendar/development-test-courses';

export const metadata = pageMetadata({
  title: 'Testkurs',
  description: 'Demo-Kursseite zur Prüfung der Kursdarstellung.',
  path: '/kurse/testkurs',
  noindex: true,
});

export default async function DevelopmentTestCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!areTestCoursesEnabled()) {
    notFound();
  }

  const { slug } = await params;
  const course = getDevelopmentTestCourses(getBerlinToday()).find(
    (item) => item.slug === slug
  );

  if (!course) {
    notFound();
  }

  const facts = [
    { term: 'Format', value: course.format },
    ...(course.location ? [{ term: 'Ort', value: course.location }] : []),
    { term: 'Kosten', value: course.cost },
    { term: 'Anmeldung', value: course.registration },
  ];

  return (
    <CoursePage
      title={course.title}
      description={course.description}
      facts={facts}
      currentHref={course.href}
    >
      <section className="govuk-!-margin-bottom-6 app-prose">
        <h2 className="govuk-heading-m">Über den Testkurs</h2>
        <p>{course.about}</p>
        <p>
          Alle Inhalte und Angaben auf dieser Seite dienen nur als Demo. Es ist
          keine Anmeldung, Kontaktaufnahme oder Zahlung erforderlich.
        </p>
      </section>
      <CourseSection title="Voraussetzungen" items={course.prerequisites} />
      <section className="govuk-!-margin-bottom-6">
        <table className="govuk-table">
          <caption className="govuk-table__caption govuk-table__caption--m">
            Testtermine und Themen
          </caption>
          <thead className="govuk-table__head">
            <tr className="govuk-table__row">
              <th scope="col" className="govuk-table__header">
                Datum und Uhrzeit
              </th>
              <th scope="col" className="govuk-table__header">
                Thema
              </th>
            </tr>
          </thead>
          <tbody className="govuk-table__body">
            {course.sessions.map((session) => (
              <tr
                className="govuk-table__row"
                key={session.date + '-' + session.time}
              >
                <th scope="row" className="govuk-table__header">
                  <DateDisplay date={session.date} style="full" />
                  <br />
                  <time
                    dateTime={session.date + 'T' + getStartTime(session.time)}
                  >
                    {session.time}
                  </time>
                </th>
                <td className="govuk-table__cell">{session.topic}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </CoursePage>
  );
}
