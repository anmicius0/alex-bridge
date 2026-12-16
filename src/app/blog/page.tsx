import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { NewsIndex } from '@components/content/NewsIndex';
import { getSortedBlogPosts } from '@lib/collections';
export const metadata = pageMetadata({
  title: 'Blog',
  description:
    'Bridge-Tipps und Neuigkeiten von Alexander Smirnov: Beiträge zu Reizung, Alleinspiel und Gegenspiel, Berichte von Turnieren und Hinweise zu Kursen.',
  path: '/blog',
});
export default async function BlogPage() {
  const entries = await getSortedBlogPosts();
  return (
    <PageShell
      width="full"
      headerBand={{
        title: 'Blog mit Alexander',
        description: 'Turnierberichte, Tipps und Neuigkeiten',
      }}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <NewsIndex
        sectionHeading="Blogbeiträge"
        entries={entries}
        emptyText="Zurzeit gibt es keine Blogbeiträge."
      />
    </PageShell>
  );
}
