import { PageShell } from '@components/layout/PageShell';
import { NewsIndex } from '@components/content/NewsIndex';
import { getHolidayGroups } from '@lib/collections';
export const metadata = {
  title: 'Reisen - Alexander Bridge',
  description: 'Entdecken Sie unsere geplanten Bridge-Reisen',
};
export default async function HolidayPage() {
  const { upcoming, past } = await getHolidayGroups();
  return (
    <PageShell
      width="full"
      headerBand={{
        title: 'Reisen',
        description: 'Begleitete Reisen mit Bridge-Unterricht',
      }}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <NewsIndex
        sectionHeading="Kommende Reisen"
        entries={upcoming}
        emptyText="Momentan keine Reisen geplant — schauen Sie bald wieder vorbei!"
        archiveHeading="Vergangene Reisen"
        archiveEntries={past}
      />
    </PageShell>
  );
}
