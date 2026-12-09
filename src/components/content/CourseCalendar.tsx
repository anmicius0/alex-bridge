import Link from 'next/link';

export type AgendaEntry = {
  date: string;
  time: string;
  title: string;
  shortTopic?: string;
  href?: string;
  part?: string;
  format: string;
  formatType?: 'online' | 'in-person';
};

const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

function getCalendarWeeks(month: string) {
  const firstOfMonth = new Date(`${month}-01T00:00:00Z`);
  const year = firstOfMonth.getUTCFullYear();
  const monthNumber = firstOfMonth.getUTCMonth() + 1;
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const firstDay = firstOfMonth.getUTCDay();
  const leadingCells = (firstDay + 6) % 7;
  const weekCount = Math.ceil((leadingCells + daysInMonth) / 7);

  return Array.from({ length: weekCount }, (_, weekIndex) =>
    Array.from({ length: 7 }, (_, weekdayIndex) => {
      const day = weekIndex * 7 + weekdayIndex - leadingCells + 1;
      return day >= 1 && day <= daysInMonth ? day : null;
    })
  );
}

const formatShortDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('de-DE', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

export function CourseCalendar({
  entries,
  month,
  monthLabel,
  selectedDay,
  selectedFormat,
  today,
}: {
  entries: AgendaEntry[];
  month: string;
  monthLabel: string;
  selectedDay?: string;
  selectedFormat: string;
  today: string;
}) {
  const entriesByDay = new Map<string, AgendaEntry[]>();
  for (const entry of entries) {
    const dayEntries = entriesByDay.get(entry.date) ?? [];
    dayEntries.push(entry);
    entriesByDay.set(entry.date, dayEntries);
  }

  const markedDays = Array.from(entriesByDay.entries()).sort(([a], [b]) =>
    a.localeCompare(b)
  );
  const weekdays: Array<[string, string]> = [
    ['Mo', 'Montag'],
    ['Di', 'Dienstag'],
    ['Mi', 'Mittwoch'],
    ['Do', 'Donnerstag'],
    ['Fr', 'Freitag'],
    ['Sa', 'Samstag'],
    ['So', 'Sonntag'],
  ];

  return (
    <>
      <table className="govuk-table app-course-calendar">
        <caption className="govuk-table__caption govuk-table__caption--m">
          {monthLabel}
        </caption>
        <thead className="govuk-table__head">
          <tr className="govuk-table__row">
            {weekdays.map(([shortName, fullName]) => (
              <th
                scope="col"
                aria-label={fullName}
                className="govuk-table__header govuk-!-padding-1 govuk-!-text-align-centre app-course-calendar__weekday"
                key={fullName}
              >
                <span aria-hidden="true" translate="no">
                  {shortName}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="govuk-table__body">
          {getCalendarWeeks(month).map((week, weekIndex) => (
            <tr className="govuk-table__row" key={weekIndex}>
              {week.map((day, weekdayIndex) => {
                if (day === null) {
                  return (
                    <td
                      className="govuk-table__cell govuk-!-padding-1 app-course-calendar__empty-cell"
                      key={weekdayIndex}
                    />
                  );
                }

                const date = month + '-' + String(day).padStart(2, '0');
                const dayEntries = entriesByDay.get(date) ?? [];
                const count = dayEntries.length;
                const isSelected = selectedDay === date;
                const isToday = today === date;
                const dateLabel = formatDate(date);
                const topics = dayEntries.map(
                  (entry) => entry.shortTopic ?? entry.title
                );
                const href =
                  '/kurse?month=' +
                  month +
                  '&format=' +
                  selectedFormat +
                  '&day=' +
                  date;
                const accessibleLabel =
                  dateLabel +
                  ', ' +
                  count +
                  (count === 1 ? ' Termin' : ' Termine') +
                  (topics.length > 0 ? ', Themen: ' + topics.join(', ') : '') +
                  (isToday ? ', heute' : '') +
                  (isSelected ? ', ausgewählt' : '');

                return (
                  <td
                    className={
                      'govuk-table__cell govuk-!-padding-1 app-course-calendar__day' +
                      (isSelected ? ' app-course-calendar__day--selected' : '')
                    }
                    key={weekdayIndex}
                  >
                    {count > 0 ? (
                      <Link
                        className={
                          'govuk-link app-course-calendar__date-link' +
                          (isSelected || isToday
                            ? ' govuk-!-font-weight-bold'
                            : '') +
                          (isToday
                            ? ' app-course-calendar__date-link--today'
                            : '')
                        }
                        href={href}
                        scroll={false}
                        aria-current={
                          isToday ? 'date' : isSelected ? 'true' : undefined
                        }
                        aria-label={accessibleLabel}
                      >
                        <span aria-hidden="true">{day}</span>
                        <span
                          className="app-course-calendar__event-dot"
                          aria-hidden="true"
                        />
                      </Link>
                    ) : (
                      <time
                        dateTime={date}
                        aria-label={dateLabel + (isToday ? ', heute' : '')}
                        aria-current={isToday ? 'date' : undefined}
                        className={
                          isToday
                            ? 'govuk-!-font-weight-bold app-course-calendar__today'
                            : undefined
                        }
                      >
                        {day}
                      </time>
                    )}
                    {dayEntries.map((entry) => (
                      <span
                        className="govuk-body-s govuk-!-text-break-word app-course-calendar__topic--cell"
                        key={entry.date + '-' + entry.time + '-' + entry.title}
                      >
                        {entry.href ? (
                          <Link className="govuk-link" href={entry.href}>
                            {entry.shortTopic ?? entry.title}
                          </Link>
                        ) : (
                          (entry.shortTopic ?? entry.title)
                        )}
                      </span>
                    ))}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {!selectedDay && markedDays.length > 0 && (
        <div className="app-course-calendar__mobile-previews">
          {markedDays.map(([date, dayEntries]) => {
            const topics = dayEntries.map(
              (entry) => entry.shortTopic ?? entry.title
            );
            const count = dayEntries.length;
            const isToday = today === date;
            const isSelected = selectedDay === date;
            const label =
              formatDate(date) +
              ', ' +
              count +
              (count === 1 ? ' Termin' : ' Termine') +
              ', Themen: ' +
              topics.join(', ') +
              (isToday ? ', heute' : '') +
              (isSelected ? ', ausgewählt' : '');
            const href =
              '/kurse?month=' +
              month +
              '&format=' +
              selectedFormat +
              '&day=' +
              date;

            return (
              <p
                className="govuk-body-s govuk-!-margin-bottom-2 app-course-calendar__preview"
                key={date}
              >
                <Link
                  className="govuk-link"
                  href={href}
                  scroll={false}
                  aria-current={
                    isToday ? 'date' : isSelected ? 'true' : undefined
                  }
                  aria-label={label}
                >
                  {formatShortDate(date)}
                </Link>
                <span className="app-course-calendar__preview-topics">
                  {dayEntries.map((entry) => (
                    <span
                      className="app-course-calendar__preview-topic"
                      key={entry.date + '-' + entry.time + '-' + entry.title}
                    >
                      {entry.href ? (
                        <Link className="govuk-link" href={entry.href}>
                          {entry.shortTopic ?? entry.title}
                        </Link>
                      ) : (
                        (entry.shortTopic ?? entry.title)
                      )}
                    </span>
                  ))}
                </span>
              </p>
            );
          })}
        </div>
      )}
    </>
  );
}

export function SelectedDayAgenda({
  day,
  entries,
  today,
}: {
  day: string;
  entries: AgendaEntry[];
  today: string;
}) {
  return (
    <section
      id="terminplan-day"
      tabIndex={-1}
      aria-labelledby="terminplan-day-heading"
    >
      <h3
        id="terminplan-day-heading"
        className="govuk-heading-m govuk-!-margin-top-4"
      >
        Termine am {formatDate(day)}
      </h3>
      <ul className="govuk-list">
        {entries.map((entry) => {
          const startTime = entry.time.match(/\d{2}:\d{2}/)?.[0];
          return (
            <li
              className="govuk-!-margin-bottom-4"
              key={entry.date + '-' + entry.time + '-' + entry.title}
            >
              <p className="govuk-body govuk-!-margin-bottom-1">
                {entry.href ? (
                  <Link className="govuk-link" href={entry.href}>
                    {entry.title}
                  </Link>
                ) : (
                  entry.title
                )}
                {entry.part && ' · ' + entry.part}
              </p>
              <p className="govuk-body-s govuk-!-margin-bottom-1">
                <strong>
                  {startTime ? (
                    <time dateTime={entry.date + 'T' + startTime}>
                      {entry.time}
                    </time>
                  ) : (
                    entry.time
                  )}
                </strong>{' '}
                · {entry.format}
              </p>
              {entry.date < today && (
                <p className="govuk-body-s govuk-!-margin-bottom-0">
                  Vergangen
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
