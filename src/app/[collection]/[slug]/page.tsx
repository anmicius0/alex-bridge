import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageShell } from '@components/layout/PageShell';
import { DateDisplay } from '@components/content/DateDisplay';
import { QuizQuestion } from '@features/quiz/components/QuizQuestion';
import { Suits } from '@components/content/Suits';
import { RelatedContent } from '@components/govuk/RelatedContent';
import { CourseRegistration } from '@components/content/CourseSections';
import {
  findEntry,
  getRoutableEntries,
  getRoutableQuizzes,
  getSortedBlogPosts,
} from '@lib/collections';
import { getBerlinToday } from '@features/calendar/calendar';
import { getBodyExcerpt, getEntryDate, getEntryExcerpt } from '@lib/content';
import { blogPostingJsonLd, jsonLdString, pageMetadata } from '@lib/seo';
import { renderMarkdown } from '@lib/markdown';

export const dynamicParams = false;
// Re-render hourly so "is this trip still upcoming?" uses a current date,
// not the date of the last deploy.
export const revalidate = 3600;
export async function generateStaticParams() {
  return (await getRoutableEntries()).map(({ collection, id }) => ({
    collection,
    slug: id,
  }));
}
type Props = { params: Promise<{ collection: string; slug: string }> };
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
  const content = await renderMarkdown(entry.body);
  const category = { blog: 'Blog', holiday: 'Reisen', quiz: 'Quiz' }[
    entry.collection
  ];
  const articleDate = getEntryDate(entry);
  const quizzes = entry.collection === 'quiz' ? await getRoutableQuizzes() : [];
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

  const today = getBerlinToday();
  return (
    <PageShell
      width="two-thirds"
      title={<Suits text={entry.data.title} />}
      meta={
        entry.collection === 'quiz' ? (
          <p className="govuk-body-s">#{quizzes.length - quizIndex}</p>
        ) : (
          articleDate && (
            <p className="govuk-body-s">
              <DateDisplay date={articleDate} />
            </p>
          )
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
            quizId={entry.id}
            choices={entry.data.choices}
            explanation={entry.data.explanation}
            nextQuestionUrl={nextQuiz ? `/quiz/${nextQuiz.id}` : undefined}
            nextQuestionLabel={`Frage ${quizIndex + 2} von ${quizzes.length}`}
          />
        )}
      </article>
      {entry.collection === 'holiday' &&
        getBerlinToday(entry.data.time) >= today && (
          <CourseRegistration
            course={`die Reise „${entry.data.title}“`}
            slug={`holiday/${entry.id}`}
            title={entry.data.title}
          />
        )}
    </PageShell>
  );
}
