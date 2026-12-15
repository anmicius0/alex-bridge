import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@components/layout/PageShell';
import { DateDisplay } from '@components/content/DateDisplay';
import { QuizQuestion } from '@features/quiz/components/QuizQuestion';
import { RelatedContent } from '@components/govuk/RelatedContent';
import { CourseRegistration } from '@components/content/CourseSections';
import {
  getAllBlogPosts,
  getAllHolidays,
  getSortedQuizzes,
  getSortedBlogPosts,
} from '@lib/collections';
import { getBodyExcerpt, getEntryDate, getEntryExcerpt } from '@lib/content';
import { blogPostingJsonLd, jsonLdString, pageMetadata } from '@lib/seo';
import { renderMarkdown } from '@lib/markdown';

export const dynamicParams = false;
// Re-render hourly so "is this trip still upcoming?" uses a current date,
// not the date of the last deploy.
export const revalidate = 3600;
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

  const description =
    getEntryExcerpt(entry, 155) ??
    getBodyExcerpt(entry.body, 155) ??
    entry.data.title;
  const isBlog = entry.collection === 'blog';
  return pageMetadata({
    title: entry.data.title,
    description,
    path: `/${collection}/${slug}`,
    image: false,
    type: isBlog ? 'article' : 'website',
    publishedTime: isBlog ? getEntryDate(entry) : undefined,
  });
}
export default async function ContentPage(props: Props) {
  const { collection, slug } = await props.params;
  const entry = await findEntry(collection, slug);
  if (!entry) notFound();
  const content = await renderMarkdown(entry.body, {
    colourSuits: entry.collection === 'quiz',
  });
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

  const startOfToday = new Date(new Date().setHours(0, 0, 0, 0));
  return (
    <PageShell
      width="two-thirds"
      title={entry.data.title}
      meta={
        articleDate && (
          <p className="govuk-body-s">
            <DateDisplay date={articleDate} />
          </p>
        )
      }
      sidebar={
        <RelatedContent
          title="Weiterlesen"
          links={[{ label: collectionLabel, href: `/${entry.collection}` }]}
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
        {entry.collection === 'blog' && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: jsonLdString(
                blogPostingJsonLd({
                  headline: entry.data.title,
                  description: getEntryExcerpt(entry, 155) ?? entry.data.title,
                  path: `/blog/${entry.id}`,
                  datePublished: articleDate,
                })
              ),
            }}
          />
        )}
        <div className="app-prose">{content}</div>
        {entry.collection === 'quiz' && (
          <QuizQuestion
            choices={entry.data.choices}
            explanation={entry.data.explanation}
            nextQuestionUrl={nextQuiz ? `/quiz/${nextQuiz.id}` : undefined}
            nextQuestionLabel={`Frage ${quizIndex + 2} von ${quizzes.length}`}
          />
        )}
      </article>
      {entry.collection === 'holiday' && entry.data.time >= startOfToday && (
        <CourseRegistration
          course={`die Reise „${entry.data.title}“`}
          slug={`holiday/${entry.id}`}
          title={entry.data.title}
        />
      )}
    </PageShell>
  );
}
