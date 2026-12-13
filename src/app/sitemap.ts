import type { MetadataRoute } from 'next';
import { getAllBlogPosts, getAllHolidays, getAllQuizzes } from '@lib/collections';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://bridge-mit-alexander.de';
  const staticRoutes = ['', '/blog', '/holiday', '/file', '/quiz', '/kurse', '/kurse/blitzseminare', '/kurse/wettbewerbsreizung', '/kurse/special-topics', '/kurse/blattbewertung', '/kurse/grundprinzipien-gegenreizung', '/kurse/sans-atout-luebeck', '/kurse/ungestoerte-reizung', '/ueber-mich', '/agb', '/datenschutz', '/design-system'];
  const entries = [...await getAllBlogPosts(), ...await getAllHolidays(), ...await getAllQuizzes()];
  return [...staticRoutes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() })), ...entries.map((entry) => ({ url: `${base}/${entry.collection}/${entry.id}`, lastModified: new Date() }))];
}
