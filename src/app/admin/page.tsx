import Link from 'next/link';
import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { SummaryList } from '@components/govuk/SummaryList';
import {
  groupByEvent,
  listRegistrations,
  listUsers,
  requireAdmin,
} from '@lib/admin';

export const metadata = pageMetadata({
  title: 'Verwaltung',
  description: 'Verwaltung',
  path: '/admin',
  noindex: true,
});

export default async function Page() {
  const { supabase } = await requireAdmin('/admin');
  const [users, registrations] = await Promise.all([
    listUsers(supabase),
    listRegistrations(supabase),
  ]);
  const upcoming = (await groupByEvent(registrations)).filter(
    (group) => group.upcoming
  );

  return (
    <PageShell
      title="Verwaltung"
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <SummaryList
        rows={[
          { key: 'Nutzer', value: users.length },
          { key: 'Anmeldungen', value: registrations.length },
          {
            key: 'Kommende Veranstaltungen mit Anmeldungen',
            value: upcoming.length,
          },
        ]}
      />
      <ul className="govuk-list">
        <li>
          <Link className="govuk-link" href="/admin/anmeldungen">
            Anmeldungen nach Veranstaltung
          </Link>
        </li>
        <li>
          <Link className="govuk-link" href="/admin/nutzer">
            Nutzer verwalten
          </Link>
        </li>
      </ul>
    </PageShell>
  );
}
