import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@components/layout/PageShell';
import { DateDisplay } from '@components/content/DateDisplay';
import { QuizQuestion } from '@features/quiz/components/QuizQuestion';
import { RelatedContent } from '@components/govuk/RelatedContent';
import { PageHeader } from '@components/layout/PageHeader';
import {
  getAllBlogPosts,
  getAllHolidays,
  getSortedQuizzes,
  getSortedBlogPosts,
} from '@lib/collections';
import { getBodyImages, getEntryDate } from '@lib/content';
import { renderMarkdown } from '@lib/markdown';

export const dynamicParams = false;
export async function generateStaticParams() {
  const [blog, holidays, quizzes] = await Promise.all([
    getAllBlogPosts(),
    getAllHolidays(),
    getSortedQuizzes({ includeFuture: true }),
  ]);
  return [...blog, ...holidays, ...quizzes].map(({ collection, id }) => ({
    collection,
    slug: id,
  }));
}
type Props = { params: Promise<{ collection: string; slug: string }> };
async function findEntry(collection: string, slug: string) {
  if (collection === 'blog')
    return (await getAllBlogPosts()).find((entry) => entry.id === slug);
  if (collection === 'holiday')
    return (await getAllHolidays()).find((entry) => entry.id === slug);
  if (collection === 'quiz')
    return (await getSortedQuizzes({ includeFuture: true })).find(
      (entry) => entry.id === slug
    );
  return undefined;
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { collection, slug } = await props.params;
  const entry = await findEntry(collection, slug);
  if (!entry) return {};
  const image = getBodyImages(entry.body)[0];
  return {
    title: entry.data.title,
    description: entry.data.title,
    openGraph: image ? { images: [image] } : undefined,
  };
}
export default async function ContentPage(props: Props) {
  const { collection, slug } = await props.params;
  const entry = await findEntry(collection, slug);
  if (!entry) notFound();
  const content = await renderMarkdown(entry.body);
  const category = { blog: 'Blog', holiday: 'Reisen', quiz: 'Quiz' }[
    entry.collection
  ];
  const articleDate = getEntryDate(entry);
  const quizzes =
    entry.collection === 'quiz'
      ? await getSortedQuizzes({ includeFuture: true })
      : [];
  const quizIndex =
    entry.collection === 'quiz'
      ? quizzes.findIndex((quiz) => quiz.id === entry.id)
      : -1;
  const nextQuiz = quizIndex >= 0 ? quizzes[quizIndex + 1] : undefined;
  const related =
    entry.collection === 'blog'
      ? (await getSortedBlogPosts())
          .filter((post) => post.id !== slug)
          .slice(0, 3)
      : [];
  const collectionLabel = {
    blog: 'Alle Blogbeiträge',
    holiday: 'Alle Bridge-Reisen',
    quiz: 'Alle Quizfragen',
  }[entry.collection];
  const collectionLinks = [
    { label: 'Bridge-Kurse', href: '/kurse' },
    { label: 'Bridge-Reisen', href: '/holiday' },
    { label: 'Tägliches Quiz', href: '/quiz' },
  ].filter((link) => link.href !== `/${entry.collection}`);

  return (
    <PageShell
      width="two-thirds"
      sidebar={
        <RelatedContent
          title="Weiterlesen"
          links={[
            { label: collectionLabel, href: `/${entry.collection}` },
            ...collectionLinks,
          ]}
          sections={
            related.length > 0
              ? [
                  {
                    title: 'Weitere Beiträge',
                    links: related.map((post) => ({
                      label: post.data.title,
                      href: `/blog/${post.id}`,
                    })),
                  },
                ]
              : []
          }
        />
      }
      breadcrumbs={[
        { label: 'Startseite', href: '/' },
        { label: category, href: `/${entry.collection}` },
      ]}
    >
      <article className="app-content-detail">
        <header>
          <PageHeader title={entry.data.title} caption={category} />
          {articleDate && (
            <p className="govuk-body-s">
              <DateDisplay date={articleDate} />
            </p>
          )}
        </header>
        <div className="app-prose">{content}</div>
        {entry.collection === 'quiz' && (
          <QuizQuestion
            choices={entry.data.choices}
            explanation={entry.data.explanation}
            nextQuestionUrl={nextQuiz ? `/quiz/${nextQuiz.id}` : undefined}
          />
        )}
      </article>
    </PageShell>
  );
}
