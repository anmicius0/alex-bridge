import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';
import { ContentsList } from '@components/govuk/ContentsList';
import { Details } from '@components/govuk/Details';
import { InsetText } from '@components/govuk/InsetText';
import {
  CourseCalendar,
  SelectedDayAgenda,
  type AgendaEntry,
} from '@components/content/CourseCalendar';
import { schedule } from '@features/calendar/schedule';
import {
  areTestCoursesEnabled,
  getBerlinToday,
  getDevelopmentTestCourses,
} from '@features/calendar/development-test-courses';

const description = 'Webinare, Seminare und Termine';
export const metadata = { title: 'Kurse - Alexander Bridge', description };

type CourseFormat = 'online' | 'in-person';
type CourseDefinition = {
  id: string;
  /** `weekly` = fixed weekday, time and place; only the topic changes */
  kind?: 'weekly' | 'course';
  /** Short rhythm label, e.g. `Jeden Dienstag` */
  rhythm?: string;
  title: string;
  href?: string;
  description: string;
  formatType: CourseFormat;
  format: string;
  location?: string;
  time: string;
  cost: string;
};

const courseDefinitions: CourseDefinition[] = [
  {
    id: 'blitzseminare',
    kind: 'weekly',
    rhythm: 'Jeden Dienstag',
    title: 'Bridge-Blitzseminare 2027',
    href: '/kurse/blitzseminare',
    description: 'Wissen to go: 30 Minuten, ein Thema, 100 % Fokus',
    formatType: 'online',
    format: 'Online-Webinar · Teilnahme über BBO',
    time: '09:30–10:00 Uhr',
    cost: '10 € pro Termin · 35 € für alle 4 Termine',
  },
  {
    id: 'wettbewerbsreizung',
    rhythm: 'Montags',
    title: 'Tipps für die Wettbewerbsreizung',
    href: '/kurse/wettbewerbsreizung',
    description: 'Weiterreizen, kontrieren oder passen: richtig entscheiden',
    formatType: 'online',
    format: 'Online-Webinar',
    time: '10:15–11:05 Uhr',
    cost: '15 € pro Termin · 50 € für alle 4 Termine',
  },
  {
    id: 'special-topics',
    rhythm: 'Samstags',
    title: 'Special Topics mit Alexander',
    href: '/kurse/special-topics',
    description: 'Ausgewählte Themen für ambitionierte Bridge-Spieler',
    formatType: 'online',
    format: 'Online-Webinar',
    time: '11:00–13:00 Uhr',
    cost: '28 € pro Termin · 98 € für alle 4 Termine',
  },
  {
    id: 'blattbewertung',
    title: 'Die Blattbewertung',
    href: '/kurse/blattbewertung',
    description: 'Hände realistisch und partnerschaftlich bewerten',
    formatType: 'online',
    format: 'Online-Webinar · Teilnahme über BBO',
    time: '17:00–18:00 Uhr',
    cost: '15 € pro Termin · 50 € für alle 4 Termine',
  },
  {
    id: 'grundprinzipien-gegenreizung',
    title: 'Grundprinzipien in der Gegenreizung',
    href: '/kurse/grundprinzipien-gegenreizung',
    description: 'Sicher in die Reizung der Gegenseite einsteigen',
    formatType: 'online',
    format: 'Online-Webinar',
    time: '11:15–12:15 Uhr',
    cost: '15 € pro Termin · 50 € für alle 4 Termine',
  },
  {
    id: 'sans-atout-luebeck',
    title: 'Keine Angst vor Sans-Atout',
    href: '/kurse/sans-atout-luebeck',
    description: 'Sans-Atout sicher und mit Plan spielen',
    formatType: 'in-person',
    format: 'Präsenz-Seminar · Gemeinschaftsraum, Lübeck',
    location: 'Kronsforder Allee 73D',
    time: '12:00–16:00 Uhr',
    cost: '32 € pro Teilnehmer · Unterlagen inklusive',
  },
  {
    id: 'ungestoerte-reizung',
    title: 'Verbessern Sie Ihre Reizung',
    href: '/kurse/ungestoerte-reizung',
    description: 'Reizungen verstehen und passende Antworten finden',
    formatType: 'online',
    format: 'Online-Webinar · Teilnahme über BBO',
    time: '10:00–11:00 Uhr',
    cost: '15 € pro Termin · 50 € für alle 4 Termine',
  },
];

type Course = CourseDefinition & { sessions: AgendaEntry[] };
type SearchParams = Promise<{
  month?: string | string[];
  format?: string | string[];
  day?: string | string[];
}>;

const formatMonthLabel = (month: string) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString('de-DE', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

const supplementalPublishedSessions: AgendaEntry[] = [
  {
    date: '2026-10-07',
    time: '17:00–18:00 Uhr',
    title: 'Online-Webinar: Blattbewertung — Einstieg',
    shortTopic: 'Blattbewertung',
    href: '/kurse/blattbewertung',
    format: 'Online-Webinar · Teilnahme über BBO',
    formatType: 'online',
  },
];

function createPublishedCourses(): Course[] {
  return courseDefinitions.map((definition) => {
    const scheduledSessions = schedule
      .filter((entry) => definition.href && entry.href === definition.href)
      .map((entry) => {
        const sharedStartTime = entry.time;
        const courseStartTime = definition.time.match(/\d{2}:\d{2}/)?.[0];

        return {
          date: entry.date,
          time:
            sharedStartTime && sharedStartTime === courseStartTime
              ? definition.time
              : sharedStartTime
                ? sharedStartTime + ' Uhr'
                : definition.time,
          title: entry.title,
          shortTopic:
            entry.shortTopic ??
            entry.title.replace(/^(Online-Webinar|Bridge-Seminar):\s*/, ''),
          href: definition.href,
          part: entry.part,
          format: definition.format,
          formatType: definition.formatType,
        };
      });
    const extraSessions = supplementalPublishedSessions.filter(
      (entry) => entry.href === definition.href
    );
    const sessions = [...scheduledSessions, ...extraSessions].sort(
      (a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)
    );

    return { ...definition, sessions };
  });
}

const publishedCourses = createPublishedCourses();

function getStandaloneScheduleEntries(courseRecords: Course[]): AgendaEntry[] {
  return schedule
    .filter(
      (entry) =>
        !courseRecords.some(
          (course) => course.href && course.href === entry.href
        )
    )
    .map((entry) => {
      const formatType = entry.title.includes('Online-Webinar')
        ? 'online'
        : entry.title.includes('Bridge-Seminar')
          ? 'in-person'
          : undefined;

      return {
        date: entry.date,
        time: entry.time ? entry.time + ' Uhr' : 'Uhrzeit nicht angegeben',
        title: entry.title,
        shortTopic:
          entry.shortTopic ??
          entry.title.replace(/^(Online-Webinar|Bridge-Seminar):\s*/, ''),
        href: entry.href,
        part: entry.part,
        format:
          formatType === 'online'
            ? 'Online-Webinar'
            : formatType === 'in-person'
              ? 'Präsenz-Seminar'
              : 'Format nicht angegeben',
        formatType,
      };
    });
}

function getAgendaEntries(courseRecords: Course[]): AgendaEntry[] {
  return [
    ...courseRecords.flatMap((course) => course.sessions),
    ...getStandaloneScheduleEntries(courseRecords),
  ];
}

const formatShortDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'UTC',
  });

function CourseFacts({
  course,
  nextSession,
}: {
  course: Course;
  nextSession?: AgendaEntry;
}) {
  const first = course.sessions[0];
  const last = course.sessions[course.sessions.length - 1];
  const firstTime = first?.time;
  const hasSharedTime =
    course.sessions.length > 1 &&
    course.sessions.every((session) => session.time === firstTime);
  const year = last?.date.slice(0, 4);

  return (
    <dl className="app-course-facts">
      <div className="app-course-facts__row">
        <dt>Termine</dt>
        <dd>
          {course.rhythm && course.sessions.length > 1 && (
            <>{course.rhythm} · </>
          )}
          {course.sessions.map((session, index) => (
            <span key={session.date + '-' + session.title}>
              {index > 0 ? ' · ' : ''}
              <time dateTime={session.date}>
                {formatShortDate(session.date)}
                {index === course.sessions.length - 1 ? year : ''}
              </time>
              {course.sessions.length === 1 && ' · ' + session.time}
            </span>
          ))}
          {nextSession &&
            course.sessions.some((s) => s.date < nextSession.date) && (
              <strong className="govuk-tag govuk-tag--blue app-course-facts__tag">
                Nächster: {formatShortDate(nextSession.date)}
              </strong>
            )}
        </dd>
      </div>
      {hasSharedTime && (
        <div className="app-course-facts__row">
          <dt>Uhrzeit</dt>
          <dd>{firstTime}</dd>
        </div>
      )}
      <div className="app-course-facts__row">
        <dt>{course.formatType === 'online' ? 'Format' : 'Ort'}</dt>
        <dd>
          {course.format}
          {course.location && ' · ' + course.location}
        </dd>
      </div>
      <div className="app-course-facts__row">
        <dt>Kosten</dt>
        <dd>{course.cost}</dd>
      </div>
    </dl>
  );
}

function CourseListing({
  course,
  nextSession,
}: {
  course: Course;
  nextSession?: AgendaEntry;
}) {
  return (
    <li className="app-card-list__item">
      <h3 className="govuk-heading-s app-cards__heading">
        {course.href ? (
          <Link className="govuk-link" href={course.href}>
            {course.title}
          </Link>
        ) : (
          course.title
        )}
      </h3>
      <p className="govuk-body app-card-list__description govuk-!-margin-bottom-2">
        {course.description}
      </p>
      <CourseFacts course={course} nextSession={nextSession} />
    </li>
  );
}

/** Fixed-slot series: same weekday, time and place, only the topic changes. */
function WeeklySeries({ course, today }: { course: Course; today: string }) {
  const nextSession = course.sessions.find((session) => session.date >= today);

  return (
    <article className="app-weekly-series">
      <p className="govuk-body-s app-weekly-series__kicker">
        {course.rhythm} · {course.time}
      </p>
      <h3 className="govuk-heading-m app-weekly-series__title">
        {course.href ? (
          <Link className="govuk-link" href={course.href}>
            {course.title}
          </Link>
        ) : (
          course.title
        )}
      </h3>
      <p className="govuk-body">{course.description}</p>
      <dl className="app-course-facts app-course-facts--inline">
        <div className="app-course-facts__row">
          <dt>Wo</dt>
          <dd>{course.format}</dd>
        </div>
        <div className="app-course-facts__row">
          <dt>Kosten</dt>
          <dd>{course.cost}</dd>
        </div>
      </dl>
      <table className="govuk-table app-weekly-series__table">
        <caption className="govuk-table__caption govuk-table__caption--s">
          Themen der Reihe
        </caption>
        <thead className="govuk-table__head">
          <tr className="govuk-table__row">
            <th scope="col" className="govuk-table__header">
              Datum
            </th>
            <th scope="col" className="govuk-table__header">
              Thema
            </th>
          </tr>
        </thead>
        <tbody className="govuk-table__body">
          {course.sessions.map((session) => (
            <tr className="govuk-table__row" key={session.date}>
              <th
                scope="row"
                className="govuk-table__header govuk-!-font-tabular-numbers"
              >
                <time dateTime={session.date}>
                  {formatShortDate(session.date)}
                </time>
              </th>
              <td className="govuk-table__cell">
                {session.title.replace(/^[^:]+:\s*/, '')}
                {nextSession?.date === session.date && (
                  <strong className="govuk-tag govuk-tag--blue app-course-facts__tag">
                    Nächster Termin
                  </strong>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const today = getBerlinToday();
  const currentMonth = today.slice(0, 7);
  const testCourses = areTestCoursesEnabled()
    ? getDevelopmentTestCourses(today)
    : [];
  const courses: Course[] = [...publishedCourses, ...testCourses];
  const agenda = [...getAgendaEntries(courses)].sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      a.time.localeCompare(b.time) ||
      a.title.localeCompare(b.title)
  );
  const monthOptions = Array.from(
    new Set([currentMonth, ...agenda.map((entry) => entry.date.slice(0, 7))])
  ).sort();
  const requestedMonth =
    typeof params.month === 'string' ? params.month : currentMonth;
  const selectedMonth = monthOptions.includes(requestedMonth)
    ? requestedMonth
    : currentMonth;
  const requestedFormat =
    typeof params.format === 'string' ? params.format : 'all';
  const selectedFormat =
    requestedFormat === 'online' || requestedFormat === 'in-person'
      ? requestedFormat
      : 'all';
  const monthLabel = formatMonthLabel(selectedMonth);
  const isPastMonth = selectedMonth < currentMonth;
  const filteredEntries = agenda.filter(
    (entry) =>
      entry.date.startsWith(selectedMonth) &&
      (selectedFormat === 'all' || entry.formatType === selectedFormat)
  );
  const requestedDay = typeof params.day === 'string' ? params.day : undefined;
  const selectedEntries = filteredEntries.filter(
    (entry) => entry.date === requestedDay
  );
  const selectedDay = selectedEntries[0]?.date;
  const upcomingCourses = courses
    .flatMap((course) => {
      const nextSession = course.sessions.find(
        (session) => session.date >= today
      );
      return nextSession ? [{ course, nextSession }] : [];
    })
    .sort((a, b) => a.nextSession.date.localeCompare(b.nextSession.date));
  const weeklyCourses = upcomingCourses.filter(
    ({ course }) => course.kind === 'weekly'
  );
  const otherCourses = upcomingCourses.filter(
    ({ course }) => course.kind !== 'weekly'
  );
  const pastCourses = courses
    .filter(
      (course) =>
        course.sessions.length > 0 &&
        course.sessions.every((session) => session.date < today)
    )
    .sort((a, b) =>
      (a.sessions[0]?.date ?? '').localeCompare(b.sessions[0]?.date ?? '')
    );

  return (
    <PageShell
      width="full"
      headerBand={{ title: 'Kurse', description }}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <ContentsList
        label="Abschnitte dieser Seite"
        items={[
          { label: 'Dienstags-Reihe', href: '#dienstag' },
          { label: 'Weitere Kurse und Seminare', href: '#weitere-kurse' },
          { label: 'Terminplan', href: '#terminplan' },
        ]}
      />

      <section id="dienstag" aria-labelledby="dienstag-heading">
        <h2
          id="dienstag-heading"
          className="govuk-heading-l app-cards__heading--underline"
        >
          Dienstags-Reihe
        </h2>
        <p className="govuk-body-l govuk-!-margin-top-4">
          Wie eine Serie: immer dienstags, immer zur gleichen Zeit, immer am
          gleichen Ort. Nur das Thema wechselt.
        </p>
        {weeklyCourses.length > 0 ? (
          weeklyCourses.map(({ course }) => (
            <WeeklySeries course={course} today={today} key={course.id} />
          ))
        ) : (
          <InsetText>
            <p className="govuk-body">
              Die nächste Themenreihe am Dienstag wird hier angekündigt.
            </p>
          </InsetText>
        )}
      </section>

      <section id="weitere-kurse" aria-labelledby="weitere-kurse-heading">
        <h2
          id="weitere-kurse-heading"
          className="govuk-heading-l app-cards__heading--underline govuk-!-margin-top-8"
        >
          Weitere Kurse und Seminare
        </h2>
        {otherCourses.length > 0 ? (
          <ul className="app-card-list">
            {otherCourses.map(({ course, nextSession }) => (
              <CourseListing
                course={course}
                nextSession={nextSession}
                key={course.id}
              />
            ))}
          </ul>
        ) : (
          <InsetText>
            <p className="govuk-body">
              Aktuell sind keine weiteren Kurse ausgeschrieben. Neue Termine
              werden hier veröffentlicht.
            </p>
          </InsetText>
        )}
        {pastCourses.length > 0 && (
          <Details summary="Vergangene Kurse anzeigen">
            <h2 className="govuk-heading-m govuk-!-margin-top-6">
              Vergangene Kurse
            </h2>
            <ul className="app-card-list">
              {pastCourses.map((course) => (
                <CourseListing course={course} key={course.id} />
              ))}
            </ul>
          </Details>
        )}
      </section>

      <section id="terminplan" aria-labelledby="terminplan-heading">
        <h2
          id="terminplan-heading"
          className="govuk-heading-l govuk-!-margin-top-8"
        >
          Terminplan
        </h2>
        <form action="/kurse#terminplan" method="get">
          <div className="govuk-form-group">
            <label className="govuk-label" htmlFor="month">
              Monat
            </label>
            <select
              className="govuk-select"
              id="month"
              name="month"
              defaultValue={selectedMonth}
            >
              {monthOptions.map((month) => (
                <option key={month} value={month}>
                  {formatMonthLabel(month)}
                </option>
              ))}
            </select>
          </div>
          <fieldset className="govuk-fieldset govuk-!-margin-bottom-4">
            <legend className="govuk-fieldset__legend">Format</legend>
            <div
              className="govuk-radios govuk-radios--inline govuk-radios--small"
              data-module="govuk-radios"
            >
              {[
                ['all', 'Alle'],
                ['online', 'Online'],
                ['in-person', 'Präsenz'],
              ].map(([value, label]) => (
                <div className="govuk-radios__item" key={value}>
                  <input
                    className="govuk-radios__input"
                    id={`format-${value}`}
                    name="format"
                    type="radio"
                    value={value}
                    defaultChecked={selectedFormat === value}
                  />
                  <label
                    className="govuk-label govuk-radios__label"
                    htmlFor={`format-${value}`}
                  >
                    {label}
                  </label>
                </div>
              ))}
            </div>
          </fieldset>
          <button
            className="govuk-button"
            type="submit"
            data-module="govuk-button"
          >
            Termine anzeigen
          </button>
        </form>

        {filteredEntries.length > 0 && !selectedDay && (
          <p className="govuk-body-s">
            Wählen Sie ein Datum für die Termindetails oder ein Thema für die
            Kursseite.
          </p>
        )}
        <CourseCalendar
          entries={filteredEntries}
          month={selectedMonth}
          monthLabel={`${monthLabel}${isPastMonth ? ' · vergangene Termine' : ''}`}
          selectedDay={selectedDay}
          selectedFormat={selectedFormat}
          today={today}
        />
        {selectedDay && (
          <SelectedDayAgenda
            day={selectedDay}
            entries={selectedEntries}
            today={today}
          />
        )}
        {filteredEntries.length === 0 && (
          <InsetText>
            <p className="govuk-body">
              {isPastMonth
                ? selectedFormat === 'all'
                  ? `Für ${monthLabel} sind keine vergangenen Termine eingetragen.`
                  : `Für ${monthLabel} sind keine vergangenen Termine mit diesem Format eingetragen.`
                : selectedFormat === 'all'
                  ? `Für ${monthLabel} sind keine Termine eingetragen.`
                  : `Für ${monthLabel} sind keine Termine mit diesem Format eingetragen.`}
            </p>
          </InsetText>
        )}
      </section>
    </PageShell>
  );
}
