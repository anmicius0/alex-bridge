import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { NewsIndex } from '@components/content/NewsIndex';
import { getSortedFiles } from '@lib/collections';
export const metadata = pageMetadata({
  title: 'Unterlagen',
  description:
    'Bridge-Unterlagen zum Download: Skripte, Übungsblätter und Materialien zu den Kursen und Seminaren von Alexander Smirnov in Lübeck und online.',
  path: '/file',
});
export default async function FilesPage() {
  const entries = await getSortedFiles();
  return (
    <PageShell
      width="full"
      headerBand={{
        title: 'Unterlagen mit Alexander',
        description: 'Handouts und Materialien zum Herunterladen',
      }}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <NewsIndex
        sectionHeading="Materialien"
        entries={entries}
        emptyText="Zurzeit sind keine Unterlagen verfügbar."
        emptyLink={{ href: '/kurse', label: 'Kurse und Termine ansehen' }}
      />
    </PageShell>
  );
}
