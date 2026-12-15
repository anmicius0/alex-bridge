import { findEntry } from '@lib/collections';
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
  const entry = await findEntry(collection, slug);
  return renderOgImage({
    title: entry?.data.title ?? siteName,
  });
}
