import Link from 'next/link';
import { DateDisplay } from '@components/content/DateDisplay';
import { EventSignup, type SignupSession } from '@components/konto/EventSignup';
import { contact, whatsappRegistrationUrl } from '@lib/site';

type CourseSectionProps = {
  title: string;
  items: string[];
};

export function CourseSection({ title, items }: CourseSectionProps) {
  return (
    <section className="govuk-!-margin-bottom-6 app-prose">
      <h2 className="govuk-heading-m">{title}</h2>
      <ul className="govuk-list govuk-list--bullet">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export type CourseScheduleItem = {
  /** ISO date; the weekday is derived from it */
  date: string;
  topic: string;
};

export function CourseSchedule({ items }: { items: CourseScheduleItem[] }) {
  return (
    <section className="govuk-!-margin-bottom-6 app-prose">
      <table className="govuk-table">
        <caption className="govuk-table__caption govuk-table__caption--m">
          Termine und Themen
        </caption>
        <thead className="govuk-table__head">
          <tr className="govuk-table__row">
            <th scope="col" className="govuk-table__header">
              Termin
            </th>
            <th scope="col" className="govuk-table__header">
              Thema
            </th>
          </tr>
        </thead>
        <tbody className="govuk-table__body">
          {items.map(({ date, topic }) => (
            <tr className="govuk-table__row" key={date}>
              <th
                scope="row"
                className="govuk-table__header govuk-!-font-tabular-numbers"
              >
                <DateDisplay date={date} style="weekday" />
              </th>
              <td className="govuk-table__cell">{topic}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export function CourseRegistration({
  course,
  slug,
  title,
  sessions,
}: {
  course: string;
  /** Stable event id, e.g. `kurse/blitzseminare` or `holiday/<id>` */
  slug: string;
  title: string;
  /** Weekly series: lets signed-in users pick single sessions */
  sessions?: SignupSession[];
}) {
  return (
    <section id="anmeldung" aria-labelledby="anmeldung-heading">
      <h2 className="govuk-heading-m" id="anmeldung-heading">
        Anmeldung
      </h2>
      <EventSignup slug={slug} title={title} sessions={sessions} />
      <p className="govuk-body">
        Sie können sich auch per{' '}
        <a className="govuk-link" href={whatsappRegistrationUrl(course)}>
          WhatsApp
        </a>{' '}
        ({contact.whatsappLabel.replaceAll(' ', '\u00a0')}) oder per E-Mail an{' '}
        <a className="govuk-link" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>{' '}
        anmelden.
      </p>
    </section>
  );
}

/** Replaces registration once the last session is over. */
export function CourseEnded() {
  return (
    <section aria-labelledby="anmeldung-heading">
      <h2 className="govuk-heading-m" id="anmeldung-heading">
        Anmeldung
      </h2>
      <p className="govuk-body">
        Dieser Kurs ist beendet. Eine Anmeldung ist nicht mehr möglich.
      </p>
      <p className="govuk-body">
        <Link className="govuk-link" href="/kurse">
          Aktuelle Kurse ansehen
        </Link>
      </p>
    </section>
  );
}
