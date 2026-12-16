import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { EmptyState } from '@components/content/EmptyState';
import Link from 'next/link';
import { getRoutableQuizzes } from '@lib/collections';
import { Suits } from '@components/content/Suits';
const description = 'Tägliche Rätsel für Reizung und Spiel';
export const metadata = pageMetadata({
  title: 'Quiz',
  description:
    'Bridge-Quiz mit Alexander Smirnov: tägliche Rätsel zu Reizung und Spielführung. Testen Sie Ihr Wissen und lernen Sie mit ausführlichen Erklärungen.',
  path: '/quiz',
});
export default async function QuizPage() {
  const entries = await getRoutableQuizzes();
  return (
    <PageShell
      width="full"
      headerBand={{ title: 'Quiz mit Alexander', description }}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      {entries.length ? (
        <>
          <h2 className="govuk-heading-m app-cards__heading--underline">
            Quizfragen
          </h2>
          <ul className="app-card-list">
            {entries.map((e, index) => (
              <li className="app-card-list__item" key={e.id}>
                <p className="govuk-body-s govuk-!-margin-bottom-1">
                  #{entries.length - index}
                </p>
                <h3 className="govuk-heading-s app-cards__heading">
                  <Link className="govuk-link" href={`/quiz/${e.id}`}>
                    <Suits text={e.data.title} />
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
