import { PageShell } from '@components/layout/PageShell';
import Link from 'next/link';
import { getSortedQuizzes } from '@lib/collections';
export const metadata = {
  title: 'Quiz - Alexander Bridge',
  description: 'Tägliche Rätsel für Reizung und Spiel',
};
export default async function QuizPage() {
  const entries = await getSortedQuizzes();
  const fmt = new Intl.DateTimeFormat('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  return (
    <PageShell
      width="full"
      headerBand={{ title: 'Quiz', description: metadata.description }}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      {entries.length ? (
        <>
          <h2 className="govuk-heading-m app-cards__heading--underline">
            Quizfragen
          </h2>
          <ul className="app-card-list">
            {entries.map((e) => (
              <li className="app-card-list__item" key={e.id}>
                {e.data.date && (
                  <p className="govuk-body-s govuk-!-margin-bottom-1">
                    {fmt.format(e.data.date)}
                  </p>
                )}
                <h3 className="govuk-heading-s app-cards__heading">
                  <Link className="govuk-link" href={`/quiz/${e.id}`}>
                    {e.data.title}
                  </Link>
                </h3>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="govuk-body">Momentan keine Quizfragen.</p>
      )}
    </PageShell>
  );
}
