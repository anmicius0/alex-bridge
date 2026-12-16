import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { AccountForm } from '@components/konto/AccountForm';
import { EmptyState } from '@components/content/EmptyState';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { SummaryList } from '@components/govuk/SummaryList';
import { Tag } from '@components/govuk/Tag';
import { formatDate } from '@lib/format';
import { getPhoneCountries, splitPhone } from '@lib/phone';
import {
  getKnownEvents,
  listRegistrations,
  listUsers,
  requireAdmin,
} from '@lib/admin';
import {
  cancelRegistration,
  registerUser,
  setAdminRole,
  updateUserProfile,
} from '../../actions';

export const metadata = pageMetadata({
  title: 'Nutzer',
  description: 'Nutzer',
  path: '/admin/nutzer',
  noindex: true,
});

const success: Record<string, string> = {
  angemeldet: 'Die Person wurde angemeldet.',
  abgemeldet: 'Die Person wurde abgemeldet.',
  admin: 'Die Admin-Rechte wurden vergeben.',
  'kein-admin': 'Die Admin-Rechte wurden entzogen.',
};

const failure: Record<string, { href: string; text: string }> = {
  doppelt: {
    href: '#eventSlug',
    text: 'Die Person ist bereits zu dieser Veranstaltung angemeldet',
  },
  veranstaltung: {
    href: '#eventSlug',
    text: 'Wählen Sie eine Veranstaltung aus',
  },
  anmelden: {
    href: '#eventSlug',
    text: 'Die Anmeldung ist fehlgeschlagen. Versuchen Sie es erneut',
  },
  abmelden: {
    href: '#registrations',
    text: 'Die Abmeldung ist fehlgeschlagen. Versuchen Sie es erneut',
  },
  rechte: {
    href: '#admin-rechte',
    text: 'Die Admin-Rechte konnten nicht geändert werden. Versuchen Sie es erneut',
  },
  selbst: {
    href: '#admin-rechte',
    text: 'Sie können sich Ihre eigenen Admin-Rechte nicht entziehen',
  },
};

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ gespeichert?: string; fehler?: string }>;
}) {
  const { id } = await params;
  const { supabase, user: me } = await requireAdmin(`/admin/nutzer/${id}`);
  const { gespeichert, fehler } = await searchParams;
  const [users, registrations, events] = await Promise.all([
    listUsers(supabase),
    listRegistrations(supabase, id).catch(() => []),
    getKnownEvents(),
  ]);
  const user = users.find((entry) => entry.id === id);
  if (!user) notFound();
  const isSelf = user.id === me.id;
  const error = fehler ? failure[fehler] : undefined;
  const message = gespeichert ? success[gespeichert] : undefined;
  const name = user.full_name || user.email || 'Ohne Namen';
  const next = `/admin/nutzer/${id}`;
  const openEvents = events.filter(
    (event) => !registrations.some((row) => row.event_slug === event.slug)
  );

  return (
    <PageShell
      width="full"
      breadcrumbs={[
        { label: 'Startseite', href: '/' },
        { label: 'Verwaltung', href: '/admin' },
        { label: 'Nutzer', href: '/admin/nutzer' },
      ]}
    >
      {error && <ErrorSummary errors={[error]} />}
      {message && (
        <NotificationBanner variant="success" title="Erfolgreich">
          <p className="govuk-notification-banner__heading">{message}</p>
        </NotificationBanner>
      )}
      <h1 className="govuk-heading-xl">{name}</h1>
      <div className="govuk-grid-row">
        <div className="govuk-grid-column-two-thirds">
          <h2 className="govuk-heading-m">Konto</h2>
          <SummaryList
            rows={[
              { key: 'E-Mail', value: user.email },
              {
                key: 'Status',
                value: (
                  <>
                    {user.is_admin && <Tag colour="purple">Admin</Tag>}{' '}
                    {!user.email_confirmed && (
                      <Tag colour="orange">Unbestätigt</Tag>
                    )}
                    {user.is_admin || !user.email_confirmed ? null : 'Nutzer'}
                  </>
                ),
              },
              { key: 'Registriert am', value: formatDate(user.created_at) },
              {
                key: 'Letzte Anmeldung',
                value: user.last_sign_in_at
                  ? formatDate(user.last_sign_in_at)
                  : 'Noch nie',
              },
            ]}
          />

          <h2 className="govuk-heading-m">Daten bearbeiten</h2>
          <AccountForm
            action={updateUserProfile}
            phoneCountries={getPhoneCountries()}
            submitLabel="Daten speichern"
            hidden={{ id }}
            defaults={{
              fullName: user.full_name ?? '',
              ...splitPhone(user.phone),
              dbvNumber: user.dbv_number ?? '',
            }}
            fields={[
              { name: 'fullName', label: 'Vor- und Nachname' },
              { name: 'phone', label: 'Telefonnummer', type: 'phone' },
              { name: 'dbvNumber', label: 'DBV-Nummer (optional)' },
            ]}
          />
        </div>
      </div>

      <h2 className="govuk-heading-m" id="registrations">
        Anmeldungen
      </h2>
      {registrations.length > 0 ? (
        <table className="govuk-table">
          <caption className="govuk-table__caption govuk-visually-hidden">
            Anmeldungen von {name}
          </caption>
          <thead className="govuk-table__head">
            <tr className="govuk-table__row">
              <th scope="col" className="govuk-table__header">
                Veranstaltung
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
            {registrations.map((row) => (
              <tr key={row.id} className="govuk-table__row">
                <th scope="row" className="govuk-table__header">
                  <Link
                    className="govuk-link"
                    href={`/admin/anmeldungen?event=${encodeURIComponent(row.event_slug)}`}
                  >
                    {row.event_title}
                  </Link>
                </th>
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
                        von {row.event_title}
                      </span>
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <EmptyState>
          Die Person ist zu keiner Veranstaltung angemeldet.
        </EmptyState>
      )}

      <div className="govuk-grid-row">
        <div className="govuk-grid-column-two-thirds">
          <h2 className="govuk-heading-m">Zu Veranstaltung anmelden</h2>
          {openEvents.length > 0 ? (
            <form action={registerUser}>
              <input type="hidden" name="id" value={id} />
              <div
                className={`govuk-form-group${fehler === 'doppelt' ? ' govuk-form-group--error' : ''}`}
              >
                <label
                  className="govuk-label govuk-label--s"
                  htmlFor="eventSlug"
                >
                  Veranstaltung
                </label>
                {fehler === 'doppelt' && (
                  <p id="eventSlug-error" className="govuk-error-message">
                    <span className="govuk-visually-hidden">Fehler: </span>
                    {failure.doppelt?.text}
                  </p>
                )}
                <select
                  className={`govuk-select${fehler === 'doppelt' ? ' govuk-select--error' : ''}`}
                  id="eventSlug"
                  name="eventSlug"
                  aria-describedby={
                    fehler === 'doppelt' ? 'eventSlug-error' : undefined
                  }
                >
                  {openEvents.map((event) => (
                    <option key={event.slug} value={event.slug}>
                      {event.title}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="govuk-button"
                data-module="govuk-button"
              >
                Anmelden
              </button>
            </form>
          ) : (
            <EmptyState>
              Zurzeit gibt es keine weiteren Veranstaltungen zur Anmeldung.
            </EmptyState>
          )}

          <h2 className="govuk-heading-m" id="admin-rechte">
            Verwaltung
          </h2>
          <div className="govuk-button-group">
            {(!user.is_admin || !isSelf) && (
              <form action={setAdminRole}>
                <input type="hidden" name="id" value={id} />
                <input
                  type="hidden"
                  name="makeAdmin"
                  value={user.is_admin ? '0' : '1'}
                />
                <button
                  type="submit"
                  className="govuk-button govuk-button--secondary"
                  data-module="govuk-button"
                >
                  {user.is_admin
                    ? 'Admin-Rechte entziehen'
                    : 'Admin-Rechte vergeben'}
                </button>
              </form>
            )}
            {!isSelf && (
              <Link
                className="govuk-link"
                href={`/admin/nutzer/${id}/loeschen`}
              >
                Nutzer löschen
              </Link>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
