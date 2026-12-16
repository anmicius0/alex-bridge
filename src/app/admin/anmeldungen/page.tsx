import Link from 'next/link';
import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { EmptyState } from '@components/content/EmptyState';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { formatDate } from '@lib/format';
import {
  groupByEvent,
  listRegistrations,
  listUsers,
  requireAdmin,
} from '@lib/admin';
import { cancelRegistration } from '../actions';

export const metadata = pageMetadata({
  title: 'Anmeldungen',
  description: 'Anmeldungen',
  path: '/admin/anmeldungen',
  noindex: true,
});

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    event?: string;
    gespeichert?: string;
    fehler?: string;
  }>;
}) {
  const { supabase } = await requireAdmin('/admin/anmeldungen');
  const { event, gespeichert, fehler } = await searchParams;
  const [users, registrations] = await Promise.all([
    listUsers(supabase),
    listRegistrations(supabase),
  ]);
  const people = new Map(users.map((user) => [user.id, user]));
  const groups = (await groupByEvent(registrations)).filter(
    (group) => !event || group.slug === event
  );
  const next = event
    ? `/admin/anmeldungen?event=${encodeURIComponent(event)}`
    : '/admin/anmeldungen';

  return (
    <PageShell
      width="full"
      breadcrumbs={[
        { label: 'Startseite', href: '/' },
        { label: 'Verwaltung', href: '/admin' },
      ]}
    >
      {fehler && (
        <ErrorSummary
          errors={[
            {
              href: '#main-content',
              text: 'Die Abmeldung ist fehlgeschlagen. Versuchen Sie es erneut',
            },
          ]}
        />
      )}
      {gespeichert && (
        <NotificationBanner variant="success" title="Erfolgreich">
          <p className="govuk-notification-banner__heading">
            Die Person wurde abgemeldet.
          </p>
        </NotificationBanner>
      )}
      <h1 className="govuk-heading-xl">Anmeldungen</h1>
      <p className="govuk-body">
        {/* Route handler (file download), not a page */}
        <a className="govuk-link" href="/admin/anmeldungen/export" download>
          CSV herunterladen
        </a>
        {event && (
          <>
            {' · '}
            <Link className="govuk-link" href="/admin/anmeldungen">
              Alle Veranstaltungen anzeigen
            </Link>
          </>
        )}
      </p>
      {groups.length === 0 && (
        <EmptyState>Zurzeit gibt es keine Anmeldungen.</EmptyState>
      )}
      {groups.map((group) => (
        <table key={group.slug} className="govuk-table">
          <caption className="govuk-table__caption govuk-table__caption--m">
            <Link
              className="govuk-link"
              href={`/admin/anmeldungen?event=${encodeURIComponent(group.slug)}`}
            >
              {group.title}
            </Link>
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
                Telefon
              </th>
              <th scope="col" className="govuk-table__header">
                Angemeldet am
              </th>
              <th scope="col" className="govuk-table__header">
                <span className="govuk-visually-hidden">Aktion</span>
              </th>
            </tr>
          </thead>
          <tbody className="govuk-table__body">
            {group.registrations.map((row) => {
              const person = people.get(row.user_id);
              const name = person?.full_name || person?.email || 'Unbekannt';
              return (
                <tr key={row.id} className="govuk-table__row">
                  <th scope="row" className="govuk-table__header">
                    <Link
                      className="govuk-link"
                      href={`/admin/nutzer/${row.user_id}`}
                    >
                      {name}
                    </Link>
                  </th>
                  <td className="govuk-table__cell">{person?.email}</td>
                  <td className="govuk-table__cell">{person?.phone}</td>
                  <td className="govuk-table__cell">
                    {formatDate(row.created_at)}
                  </td>
                  <td className="govuk-table__cell">
                    <form action={cancelRegistration}>
                      <input type="hidden" name="id" value={row.id} />
                      <input type="hidden" name="next" value={next} />
                      <button
                        type="submit"
                        className="govuk-button govuk-button--secondary govuk-!-margin-bottom-0"
                        data-module="govuk-button"
                      >
                        Abmelden
                        <span className="govuk-visually-hidden">
                          {' '}
                          {name} von {group.title}
                        </span>
                      </button>
                    </form>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ))}
    </PageShell>
  );
}
