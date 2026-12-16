import Link from 'next/link';
import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { EmptyState } from '@components/content/EmptyState';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { Tag } from '@components/govuk/Tag';
import { formatDate } from '@lib/format';
import { listUsers, requireAdmin } from '@lib/admin';

export const metadata = pageMetadata({
  title: 'Nutzer',
  description: 'Nutzer',
  path: '/admin/nutzer',
  noindex: true,
});

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; gespeichert?: string }>;
}) {
  const { supabase } = await requireAdmin('/admin/nutzer');
  const { q = '', gespeichert } = await searchParams;
  const query = q.trim().toLowerCase();
  const users = (await listUsers(supabase)).filter(
    (user) =>
      !query ||
      (user.full_name ?? '').toLowerCase().includes(query) ||
      (user.email ?? '').toLowerCase().includes(query)
  );

  return (
    <PageShell
      width="full"
      breadcrumbs={[
        { label: 'Startseite', href: '/' },
        { label: 'Verwaltung', href: '/admin' },
      ]}
    >
      {gespeichert && (
        <NotificationBanner variant="success" title="Erfolgreich">
          <p className="govuk-notification-banner__heading">
            Der Nutzer wurde gelöscht.
          </p>
        </NotificationBanner>
      )}
      <h1 className="govuk-heading-xl">Nutzer</h1>
      <form method="get" role="search">
        <div className="govuk-form-group">
          <label className="govuk-label govuk-label--s" htmlFor="q">
            Name oder E-Mail suchen
          </label>
          <input
            className="govuk-input govuk-input--width-20"
            id="q"
            name="q"
            type="search"
            defaultValue={q}
            spellCheck={false}
          />
        </div>
        <button
          type="submit"
          className="govuk-button govuk-button--secondary"
          data-module="govuk-button"
        >
          Suchen
        </button>
      </form>
      {users.length === 0 ? (
        <EmptyState
          link={
            query
              ? { href: '/admin/nutzer', label: 'Alle Nutzer anzeigen' }
              : undefined
          }
        >
          {query
            ? 'Zu dieser Suche gibt es keine Nutzer. Ändern Sie den Suchbegriff.'
            : 'Zurzeit gibt es keine Nutzer.'}
        </EmptyState>
      ) : (
        <table className="govuk-table">
          <caption className="govuk-table__caption govuk-table__caption--m">
            Nutzer ({users.length})
          </caption>
          <thead className="govuk-table__head">
            <tr className="govuk-table__row">
              <th scope="col" className="govuk-table__header">
                Name
              </th>
              <th scope="col" className="govuk-table__header">
                E-Mail
              </th>
              <th scope="col" className="govuk-table__header">
                Registriert am
              </th>
              <th
                scope="col"
                className="govuk-table__header govuk-table__header--numeric"
              >
                Anmeldungen
              </th>
              <th scope="col" className="govuk-table__header">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="govuk-table__body">
            {users.map((user) => (
              <tr key={user.id} className="govuk-table__row">
                <th scope="row" className="govuk-table__header">
                  <Link
                    className="govuk-link"
                    href={`/admin/nutzer/${user.id}`}
                  >
                    {user.full_name || user.email || 'Ohne Namen'}
                  </Link>
                </th>
                <td className="govuk-table__cell">{user.email}</td>
                <td className="govuk-table__cell">
                  {formatDate(user.created_at)}
                </td>
                <td className="govuk-table__cell govuk-table__cell--numeric">
                  {user.registration_count}
                </td>
                <td className="govuk-table__cell">
                  {user.is_admin && <Tag colour="purple">Admin</Tag>}
                  {!user.email_confirmed && (
                    <Tag colour="orange">Unbestätigt</Tag>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </PageShell>
  );
}
