import { PageShell } from '@components/layout/PageShell';
import { NewsIndex } from '@components/content/NewsIndex';
import { getSortedFiles } from '@lib/collections';
export const metadata = {
  title: 'Unterlagen',
  description: 'Laden Sie Ihre Bridge-Materialien herunter',
};
export default async function FilesPage() {
  const entries = await getSortedFiles();
  return (
    <PageShell
      width="full"
      headerBand={{
        title: 'Unterlagen',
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
