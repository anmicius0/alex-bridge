import { PageShell } from '@components/layout/PageShell';
import { DateDisplay } from '@components/content/DateDisplay';
import { EmptyState } from '@components/content/EmptyState';
import Link from 'next/link';
import { getSortedQuizzes } from '@lib/collections';
export const metadata = {
  title: 'Quiz',
  description: 'Tägliche Rätsel für Reizung und Spiel',
};
export default async function QuizPage() {
  const entries = await getSortedQuizzes();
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
                    <DateDisplay date={e.data.date} style="full" />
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
        <EmptyState
          link={{ href: '/kurse', label: 'Kurse und Termine ansehen' }}
        >
          Zurzeit sind keine Quizfragen verfügbar.
        </EmptyState>
      )}
    </PageShell>
  );
}
