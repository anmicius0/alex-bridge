import type { MetadataRoute } from 'next';
import {
  getAllBlogPosts,
  getAllHolidays,
  getAllQuizzes,
} from '@lib/collections';
import { getEntryDate } from '@lib/content';
import { siteUrl } from '@lib/seo';

const staticRoutes = [
  '',
  '/blog',
  '/holiday',
  '/file',
  '/quiz',
  '/kurse',
  '/kurse/blitzseminare',
  '/kurse/wettbewerbsreizung',
  '/kurse/special-topics',
  '/kurse/blattbewertung',
  '/kurse/grundprinzipien-gegenreizung',
  '/kurse/sans-atout-luebeck',
  '/kurse/ungestoerte-reizung',
  '/agb',
  '/datenschutz',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = [
    ...(await getAllBlogPosts()),
    ...(await getAllHolidays()),
    ...(await getAllQuizzes()),
  ];
  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: new Date(),
    })),
    ...entries.map((entry) => ({
      url: `${siteUrl}/${entry.collection}/${entry.id}`,
      lastModified: getEntryDate(entry) ?? new Date(),
    })),
  ];
}
