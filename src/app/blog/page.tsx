import { PageShell } from '@components/layout/PageShell';
import { NewsIndex } from '@components/content/NewsIndex';
import { getSortedBlogPosts } from '@lib/collections';
export const metadata = {
  title: 'Blog',
  description: 'Bridge-Tipps und Neuigkeiten',
};
export default async function BlogPage() {
  const entries = await getSortedBlogPosts();
  return (
    <PageShell
      width="full"
      headerBand={{
        title: 'Blog',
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
