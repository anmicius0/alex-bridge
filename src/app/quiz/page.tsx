import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { EmptyState } from '@components/content/EmptyState';
import Link from 'next/link';
import { getRoutableQuizzes } from '@lib/collections';
import { Suits } from '@components/content/Suits';
import { Tag } from '@components/govuk/Tag';
import { getUser, createClient } from '@lib/supabase/server';
import { createSupabaseQuizAnswers } from '@lib/quiz-progress.server';
import { loginHref } from '@lib/account';
const description = 'Tägliche Rätsel für Reizung und Spiel';
export const metadata = pageMetadata({
  title: 'Quiz',
  description:
    'Bridge-Quiz mit Alexander Smirnov: tägliche Rätsel zu Reizung und Spielführung. Testen Sie Ihr Wissen und lernen Sie mit ausführlichen Erklärungen.',
  path: '/quiz',
});
export default async function QuizPage() {
  const entries = await getRoutableQuizzes();
  const user = await getUser();
  const answers = new Map<string, boolean>();
  if (user) {
    try {
      const rows = await createSupabaseQuizAnswers(
        await createClient()
      ).listForUser(user.id);
      for (const row of rows) answers.set(row.quiz_id, row.is_correct);
    } catch {
      // Progress is optional; show the list without it.
    }
  }
  const answered = entries.filter((e) => answers.has(e.id));
  const correct = answered.filter((e) => answers.get(e.id)).length;
  return (
    <PageShell
      width="full"
      headerBand={{ title: 'Quiz mit Alexander', description }}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      {entries.length ? (
        <>
          {user ? (
            <p className="govuk-body">
              Sie haben {answered.length} von {entries.length} Quizfragen
              beantwortet, {correct} davon richtig.
            </p>
          ) : (
            <p className="govuk-body">
              <Link className="govuk-link" href={loginHref('/quiz')}>
                Melden Sie sich an
              </Link>
              , um Ihren Fortschritt zu speichern.
            </p>
          )}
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
                {answers.has(e.id) && (
                  <p className="govuk-body-s govuk-!-margin-bottom-0">
                    <Tag colour={answers.get(e.id) ? 'green' : 'red'}>
                      {answers.get(e.id) ? 'Richtig' : 'Falsch'}
                    </Tag>
                  </p>
                )}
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
