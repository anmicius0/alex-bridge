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

/** `+01:00` / `+02:00`: Europe/Berlin offset at the given wall-clock time. */
function berlinOffset(date: string, time: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const [h, min] = time.split(':').map(Number);
  const instant = new Date(Date.UTC(y!, m! - 1, d!, h!, min!));
  const zone = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Berlin',
    timeZoneName: 'longOffset',
  })
    .formatToParts(instant)
    .find((part) => part.type === 'timeZoneName')?.value;
  const match = zone?.match(/GMT([+-]\d{2}:\d{2})/);
  return match?.[1] ?? '+01:00';
}

/** ISO 8601 date-time with the correct Europe/Berlin offset. */
function berlinDateTime(date: string, time: string): string {
  return `${date}T${time}:00${berlinOffset(date, time)}`;
}

/** schema.org Events: one per session of a course page. */
export function courseEventsJsonLd(input: {
  courseTitle: string;
  description: string;
  href: string;
  /** Raw start/end as `HH:MM`; sessions without a start are skipped */
  end?: string;
  start?: string;
  formatType: 'online' | 'in-person';
  location?: string;
  /** Free-text price, e.g. `15 € pro Termin oder 50 € für alle 4 Termine` */
  cost?: string;
  sessions: readonly {
    date: string;
    time?: string;
    title: string;
    shortTopic?: string;
  }[];
}) {
  const url = `${siteUrl}${input.href}`;
  const price = input.cost?.match(/(\d+(?:[.,]\d+)?)\s*(?:\u00a0)?€/)?.[1];
  const online = input.formatType === 'online';
  const person = { '@id': `${siteUrl}/#alexander`, name: authorName };

  return input.sessions.flatMap((session) => {
    const start = session.time ?? input.start;
    if (!start) return [];
    const topic =
      session.shortTopic ??
      session.title.replace(/^(Online-Webinar|Bridge-Seminar):\s*/, '');
    const sameStart = !session.time || session.time === input.start;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: `${input.courseTitle}: ${topic}`,
        description: input.description,
        url,
        startDate: berlinDateTime(session.date, start),
        ...(input.end &&
          sameStart && { endDate: berlinDateTime(session.date, input.end) }),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: online
          ? 'https://schema.org/OnlineEventAttendanceMode'
          : 'https://schema.org/OfflineEventAttendanceMode',
        location: online
          ? { '@type': 'VirtualLocation', url }
          : {
              '@type': 'Place',
              name: input.location,
              address: {
                '@type': 'PostalAddress',
                ...(input.location && { streetAddress: input.location }),
                addressLocality: 'Lübeck',
                addressCountry: 'DE',
              },
            },
        organizer: { '@type': 'Person', ...person },
        performer: { '@type': 'Person', ...person },
        inLanguage: 'de-DE',
        ...(price && {
          offers: {
            '@type': 'Offer',
            price: price.replace(',', '.'),
            priceCurrency: 'EUR',
            url,
            availability: 'https://schema.org/InStock',
          },
        }),
      },
    ];
  });
}
