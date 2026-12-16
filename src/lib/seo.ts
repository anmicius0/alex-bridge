import type { Metadata } from 'next';
import { siteName } from '@lib/site';

export const siteUrl = 'https://bridge-mit-alexander.de';
export const authorName = 'Alexander Smirnov';

interface PageMetadataInput {
  title: string;
  description: string;
  /** Site-relative path, e.g. `/blog`; resolved against `metadataBase`. */
  path: string;
  type?: 'website' | 'article';
  publishedTime?: Date;
  noindex?: boolean;
  /** Fallback site image; pass `false` where a segment-level opengraph-image exists. */
  image?: string | false;
}

/**
 * Next does not merge nested `openGraph`, so every page sets its own.
 * A page-level `openGraph` drops the parent's file-convention images, so
 * pages without their own `opengraph-image` point at the root one.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  noindex,
  image = '/opengraph-image',
}: PageMetadataInput): Metadata {
  const openGraph: NonNullable<Metadata['openGraph']> =
    type === 'article'
      ? {
          type: 'article',
          title,
          description,
          url: path,
          siteName,
          locale: 'de_DE',
          ...(publishedTime && { publishedTime: publishedTime.toISOString() }),
        }
      : {
          type: 'website',
          title,
          description,
          url: path,
          siteName,
          locale: 'de_DE',
        };
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex && { robots: { index: false, follow: false } }),
    openGraph: { ...openGraph, ...(image && { images: [image] }) },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image && { images: [image] }),
    },
  };
}

/** Serialises JSON-LD for a script tag; `<` is escaped to prevent XSS. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#alexander`,
    name: authorName,
    jobTitle: 'Bridge-Lehrer',
    url: siteUrl,
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    inLanguage: 'de-DE',
    publisher: { '@id': `${siteUrl}/#alexander` },
  };
}

export function blogPostingJsonLd(input: {
  headline: string;
  description: string;
  path: string;
  datePublished?: Date;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.headline,
    description: input.description,
    ...(input.datePublished && {
      datePublished: input.datePublished.toISOString(),
    }),
    author: { '@type': 'Person', name: authorName, url: siteUrl },
    url: `${siteUrl}${input.path}`,
    mainEntityOfPage: `${siteUrl}${input.path}`,
    inLanguage: 'de-DE',
  };
}
