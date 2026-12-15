import { getAllBlogPosts, getAllHolidays, getSortedQuizzes } from '@lib/collections';
import { ogContentType, ogSize, renderOgImage } from '@lib/og';
import { siteName } from '@lib/site';

export const alt = siteName;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ collection: string; slug: string }>;
}) {
  const { collection, slug } = await params;
  const entries =
    collection === 'blog'
      ? await getAllBlogPosts()
      : collection === 'holiday'
        ? await getAllHolidays()
        : await getSortedQuizzes({ includeFuture: true });
  const entry = entries.find((e) => e.id === slug);
  return renderOgImage({
    title: entry?.data.title ?? siteName,
  });
}
