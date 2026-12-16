import { pageMetadata } from '@lib/seo';
import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';
import { ContentsList } from '@components/govuk/ContentsList';
import { Details } from '@components/govuk/Details';
import { Tag } from '@components/govuk/Tag';
import { DateDisplay } from '@components/content/DateDisplay';
import { EmptyState } from '@components/content/EmptyState';
import {
  formatDate,
  formatDateList,
  formatTime,
  getStartTime,
} from '@lib/format';
import {
  CourseCalendar,
  SelectedDayAgenda,
  type AgendaEntry,
} from '@components/content/CourseCalendar';
import {
  getBerlinToday,
  getSchedule,
  getSessionsFor,
} from '@features/calendar/calendar';
import {
  areTestCoursesEnabled,
  getDevelopmentTestCourses,
} from '@features/calendar/development-test-courses';

const description = 'Webinare, Seminare und Termine';
export const metadata = pageMetadata({
  title: 'Kurse',
  description:
    'Bridge-Kurse, Webinare und Seminare mit Alexander Smirnov in Lübeck und online: alle Termine im Kalender, mit Anmeldung per WhatsApp oder E-Mail.',
  path: '/kurse',
});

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
    format: 'Online-Webinar, Teilnahme über BBO',
    time: formatTime('09:30', '10:00'),
    cost: '10\u00a0€ pro Termin oder 35\u00a0€ für alle 4 Termine',
  },
  {
    id: 'wettbewerbsreizung',
    rhythm: 'Montags',
    title: 'Tipps für die Wettbewerbsreizung',
    href: '/kurse/wettbewerbsreizung',
    description: 'Weiterreizen, kontrieren oder passen: richtig entscheiden',
    formatType: 'online',
    format: 'Online-Webinar',
    time: formatTime('10:15', '11:05'),
    cost: '15\u00a0€ pro Termin oder 50\u00a0€ für alle 4 Termine',
  },
  {
    id: 'special-topics',
    rhythm: 'Samstags',
    title: 'Special Topics mit Alexander',
    href: '/kurse/special-topics',
    description: 'Ausgewählte Themen für ambitionierte Bridge-Spieler',
    formatType: 'online',
    format: 'Online-Webinar',
    time: formatTime('11:00', '13:00'),
    cost: '28\u00a0€ pro Termin oder 98\u00a0€ für alle 4 Termine',
  },
  {
    id: 'blattbewertung',
    title: 'Die Blattbewertung',
    href: '/kurse/blattbewertung',
    description: 'Hände realistisch und partnerschaftlich bewerten',
    formatType: 'online',
    format: 'Online-Webinar, Teilnahme über BBO',
    time: formatTime('17:00', '18:00'),
    cost: '15\u00a0€ pro Termin oder 50\u00a0€ für alle 4 Termine',
  },
  {
    id: 'grundprinzipien-gegenreizung',
    title: 'Grundprinzipien in der Gegenreizung',
    href: '/kurse/grundprinzipien-gegenreizung',
    description: 'Sicher in die Reizung der Gegenseite einsteigen',
    formatType: 'online',
    format: 'Online-Webinar',
    time: formatTime('11:15', '12:15'),
    cost: '15\u00a0€ pro Termin oder 50\u00a0€ für alle 4 Termine',
  },
  {
    id: 'sans-atout-luebeck',
    title: 'Keine Angst vor Sans-Atout',
    href: '/kurse/sans-atout-luebeck',
    description: 'Sans-Atout sicher und mit Plan spielen',
    formatType: 'in-person',
    format: 'Präsenz-Seminar, Gemeinschaftsraum, Lübeck',
    location: 'Kronsforder Allee 73D',
    time: formatTime('12:00', '16:00'),
    cost: '32\u00a0€ pro Teilnehmer, Unterlagen inklusive',
  },
  {
    id: 'ungestoerte-reizung',
    title: 'Verbessern Sie Ihre Reizung',
    href: '/kurse/ungestoerte-reizung',
    description: 'Reizungen verstehen und passende Antworten finden',
    formatType: 'online',
    format: 'Online-Webinar, Teilnahme über BBO',
    time: formatTime('10:00', '11:00'),
    cost: '15\u00a0€ pro Termin oder 50\u00a0€ für alle 4 Termine',
  },
];

type Course = CourseDefinition & { sessions: AgendaEntry[] };
type SearchParams = Promise<{
  month?: string | string[];
  format?: string | string[];
  day?: string | string[];
}>;

const compareStartTime = (a: AgendaEntry, b: AgendaEntry) =>
  (getStartTime(a.time) ?? '').localeCompare(getStartTime(b.time) ?? '');

const supplementalPublishedSessions: AgendaEntry[] = [
  {
    date: '2026-10-07',
    time: formatTime('17:00', '18:00'),
    title: 'Online-Webinar: Blattbewertung — Einstieg',
    shortTopic: 'Blattbewertung',
    href: '/kurse/blattbewertung',
    format: 'Online-Webinar, Teilnahme über BBO',
    formatType: 'online',
  },
];

function createPublishedCourses(): Course[] {
  return courseDefinitions.map((definition) => {
    const scheduledSessions = (
      definition.href ? getSessionsFor(definition.href) : []
    ).map((entry) => {
      const sharedStartTime = entry.time;
      const courseStartTime = getStartTime(definition.time);

      return {
        date: entry.date,
        time:
          sharedStartTime && sharedStartTime === courseStartTime
            ? definition.time
            : sharedStartTime
              ? formatTime(sharedStartTime)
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
      (a, b) => a.date.localeCompare(b.date) || compareStartTime(a, b)
    );

    return { ...definition, sessions };
  });
}

const publishedCourses = createPublishedCourses();

function getStandaloneScheduleEntries(courseRecords: Course[]): AgendaEntry[] {
  return getSchedule()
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
        time: entry.time ? formatTime(entry.time) : 'Uhrzeit nicht angegeben',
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

function CourseFacts({
  course,
  nextSession,
}: {
  course: Course;
  nextSession?: AgendaEntry;
}) {
  const first = course.sessions[0];
  const firstTime = first?.time;
  const hasSharedTime =
    course.sessions.length > 1 &&
    course.sessions.every((session) => session.time === firstTime);

  return (
    <dl className="app-course-facts">
      <div className="app-course-facts__row">
        <dt>Termine</dt>
        <dd>
          {course.rhythm && course.sessions.length > 1 && `${course.rhythm}, `}
          {formatDateList(course.sessions.map((session) => session.date))}
          {course.sessions.length === 1 && `, ${firstTime}`}
        </dd>
      </div>
      {nextSession &&
        course.sessions.some((session) => session.date < nextSession.date) && (
          <div className="app-course-facts__row">
            <dt>Nächster Termin</dt>
            <dd>
              <DateDisplay date={nextSession.date} style="full" />
            </dd>
          </div>
        )}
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
          {course.location && ', ' + course.location}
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
        {course.rhythm}, {course.time}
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
                <DateDisplay date={session.date} style="day" />
              </th>
              <td className="govuk-table__cell">
                {session.title.replace(/^[^:]+:\s*/, '')}
                {nextSession?.date === session.date && (
                  <Tag colour="blue" className="app-course-facts__tag">
                    Nächster Termin
                  </Tag>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  );
}

type CourseWithNext = { course: Course; nextSession: AgendaEntry };

/** Courses with a session today or later, soonest first. */
function getUpcomingCourses(
  courses: Course[],
  today: string
): CourseWithNext[] {
  return courses
    .flatMap((course) => {
      const nextSession = course.sessions.find(
        (session) => session.date >= today
      );
      return nextSession ? [{ course, nextSession }] : [];
    })
    .sort((a, b) => a.nextSession.date.localeCompare(b.nextSession.date));
}

/** Courses whose sessions are all over, oldest first. */
function getPastCourses(courses: Course[], today: string): Course[] {
  return courses
    .filter(
      (course) =>
        course.sessions.length > 0 &&
        course.sessions.every((session) => session.date < today)
    )
    .sort((a, b) =>
      (a.sessions[0]?.date ?? '').localeCompare(b.sessions[0]?.date ?? '')
    );
}

type CalendarFormat = 'all' | 'online' | 'in-person';

const firstString = (value: string | string[] | undefined) =>
  typeof value === 'string' ? value : undefined;

/** Reads the shareable month, format and day filters from the URL. */
function readCalendarFilters(
  params: Awaited<SearchParams>,
  agenda: AgendaEntry[],
  today: string
) {
  const currentMonth = today.slice(0, 7);
  const monthOptions = Array.from(
    new Set([currentMonth, ...agenda.map((entry) => entry.date.slice(0, 7))])
  ).sort();
  const requestedMonth = firstString(params.month) ?? currentMonth;
  const selectedMonth = monthOptions.includes(requestedMonth)
    ? requestedMonth
    : currentMonth;
  const requestedFormat = firstString(params.format);
  const selectedFormat: CalendarFormat =
    requestedFormat === 'online' || requestedFormat === 'in-person'
      ? requestedFormat
      : 'all';
  const filteredEntries = agenda.filter(
    (entry) =>
      entry.date.startsWith(selectedMonth) &&
      (selectedFormat === 'all' || entry.formatType === selectedFormat)
  );
  const requestedDay = firstString(params.day);
  const selectedEntries = filteredEntries.filter(
    (entry) => entry.date === requestedDay
  );
  return {
    monthOptions,
    selectedMonth,
    selectedFormat,
    monthLabel: formatDate(selectedMonth, 'month'),
    isPastMonth: selectedMonth < currentMonth,
    filteredEntries,
    selectedEntries,
    selectedDay: selectedEntries[0]?.date,
  };
}

function emptyAgendaMessage(
  monthLabel: string,
  isPastMonth: boolean,
  selectedFormat: CalendarFormat
) {
  const anyFormat = selectedFormat === 'all';
  return `Für ${monthLabel} sind keine${isPastMonth ? ' vergangenen' : ''} Termine${
    anyFormat ? '' : ' mit diesem Format'
  } eingetragen. Wählen Sie einen anderen Monat${
    anyFormat ? '' : ' oder das Format „Alle“'
  }.`;
}

function WeeklySection({
  weeklyCourses,
  today,
}: {
  weeklyCourses: CourseWithNext[];
  today: string;
}) {
  return (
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
        <EmptyState>
          Die nächste Themenreihe am Dienstag wird hier angekündigt.
        </EmptyState>
      )}
    </section>
  );
}

function OtherCoursesSection({
  otherCourses,
  pastCourses,
}: {
  otherCourses: CourseWithNext[];
  pastCourses: Course[];
}) {
  return (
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
        <EmptyState>
          Zurzeit sind keine weiteren Kurse geplant. Neue Termine werden hier
          veröffentlicht.
        </EmptyState>
      )}
      {pastCourses.length > 0 && (
        <Details summary="Vergangene Kurse anzeigen">
          <ul className="app-card-list">
            {pastCourses.map((course) => (
              <CourseListing course={course} key={course.id} />
            ))}
          </ul>
        </Details>
      )}
    </section>
  );
}

function CalendarSection({
  agenda,
  params,
  today,
}: {
  agenda: AgendaEntry[];
  params: Awaited<SearchParams>;
  today: string;
}) {
  const {
    monthOptions,
    selectedMonth,
    selectedFormat,
    monthLabel,
    isPastMonth,
    filteredEntries,
    selectedEntries,
    selectedDay,
  } = readCalendarFilters(params, agenda, today);

  return (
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
                {formatDate(month, 'month')}
              </option>
            ))}
          </select>
        </div>
        <div className="govuk-form-group">
          <fieldset className="govuk-fieldset">
            <legend className="govuk-fieldset__legend">Format</legend>
            <div
              className="govuk-radios govuk-radios--small"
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
        </div>
        <button
          className="govuk-button"
          type="submit"
          data-module="govuk-button"
        >
          Termine anzeigen
        </button>
      </form>

      <CourseCalendar
        entries={filteredEntries}
        month={selectedMonth}
        monthLabel={`${monthLabel}${isPastMonth ? ' (vergangene Termine)' : ''}`}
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
        <EmptyState>
          {emptyAgendaMessage(monthLabel, isPastMonth, selectedFormat)}
        </EmptyState>
      )}
    </section>
  );
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const today = getBerlinToday();
  const testCourses = areTestCoursesEnabled()
    ? getDevelopmentTestCourses(today)
    : [];
  const courses: Course[] = [...publishedCourses, ...testCourses];
  const agenda = getAgendaEntries(courses).sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      compareStartTime(a, b) ||
      a.title.localeCompare(b.title)
  );
  const upcomingCourses = getUpcomingCourses(courses, today);

  return (
    <PageShell
      width="full"
      headerBand={{ title: 'Kurse mit Alexander', description }}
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
      <WeeklySection
        weeklyCourses={upcomingCourses.filter(
          ({ course }) => course.kind === 'weekly'
        )}
        today={today}
      />
      <OtherCoursesSection
        otherCourses={upcomingCourses.filter(
          ({ course }) => course.kind !== 'weekly'
        )}
        pastCourses={getPastCourses(courses, today)}
      />
      <CalendarSection agenda={agenda} params={params} today={today} />
    </PageShell>
  );
}
