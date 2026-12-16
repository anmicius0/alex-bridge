import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { NewsIndex } from '@components/content/NewsIndex';
import { getHolidayGroups } from '@lib/collections';
export const metadata = pageMetadata({
  title: 'Reisen',
  description:
    'Begleitete Bridge-Reisen mit Alexander Smirnov: gemeinsam spielen, lernen und entspannen. Kommende Reisen und Rückblick auf vergangene Reisen.',
  path: '/holiday',
});
export default async function HolidayPage() {
  const { upcoming, past } = await getHolidayGroups();
  return (
    <PageShell
      width="full"
      headerBand={{
        title: 'Reisen mit Alexander',
        description: 'Begleitete Reisen mit Bridge-Unterricht',
      }}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <NewsIndex
        sectionHeading="Kommende Reisen"
        entries={upcoming}
        emptyText="Zurzeit sind keine Reisen geplant."
        emptyLink={{ href: '/kurse', label: 'Kurse und Termine ansehen' }}
        archiveHeading="Vergangene Reisen"
        archiveEntries={past}
      />
    </PageShell>
  );
}
