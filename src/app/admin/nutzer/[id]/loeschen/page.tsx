import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { WarningText } from '@components/govuk/WarningText';
import { listUsers, requireAdmin } from '@lib/admin';
import { deleteUser } from '../../../actions';

export const metadata = pageMetadata({
  title: 'Nutzer löschen',
  description: 'Nutzer löschen',
  path: '/admin/nutzer',
  noindex: true,
});

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ fehler?: string }>;
}) {
  const { id } = await params;
  const { supabase, user: me } = await requireAdmin(
    `/admin/nutzer/${id}/loeschen`
  );
  if (id === me.id) redirect(`/admin/nutzer/${id}`);
  const { fehler } = await searchParams;
  const user = (await listUsers(supabase)).find((entry) => entry.id === id);
  if (!user) notFound();
  const name = user.full_name || user.email || 'Ohne Namen';

  return (
    <PageShell
      title="Nutzer löschen"
      breadcrumbs={[
        { label: 'Startseite', href: '/' },
        { label: 'Verwaltung', href: '/admin' },
        { label: 'Nutzer', href: '/admin/nutzer' },
        { label: name, href: `/admin/nutzer/${id}` },
      ]}
    >
      {fehler && (
        <ErrorSummary
          errors={[
            {
              href: '#loeschen',
              text: 'Der Nutzer konnte nicht gelöscht werden. Versuchen Sie es erneut',
            },
          ]}
        />
      )}
      <p className="govuk-body">
        Möchten Sie das Konto von {name} ({user.email}) wirklich löschen? Das
        Profil und alle Anmeldungen werden unwiderruflich entfernt.
      </p>
      <WarningText>
        Diese Aktion kann nicht rückgängig gemacht werden.
      </WarningText>
      <form action={deleteUser} className="govuk-button-group">
        <input type="hidden" name="id" value={id} />
        <button
          id="loeschen"
          type="submit"
          className="govuk-button govuk-button--warning"
          data-module="govuk-button"
        >
          Nutzer endgültig löschen
        </button>
        <Link className="govuk-link" href={`/admin/nutzer/${id}`}>
          Abbrechen
        </Link>
      </form>
    </PageShell>
  );
}
