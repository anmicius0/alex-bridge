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
  date: string;
  topic: string;
};

export function CourseSchedule({
  weekday,
  items,
}: {
  weekday: string;
  items: CourseScheduleItem[];
}) {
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
                {weekday}, {date}
              </th>
              <td className="govuk-table__cell">{topic}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
