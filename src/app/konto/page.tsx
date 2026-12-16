import { pageMetadata } from '@lib/seo';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';
import { AccountForm } from '@components/konto/AccountForm';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { loginHref } from '@lib/account';
import { getPhoneCountries, splitPhone } from '@lib/phone';
import { createClient, getUser } from '@lib/supabase/server';
import { createSupabaseRegistrations } from '@lib/registrations.server';
import { cancelRegistrationForm, signOut, updateProfile } from './actions';

export const metadata = pageMetadata({
  title: 'Mein Konto',
  description: 'Mein Konto',
  path: '/konto',
  noindex: true,
});

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ passwort?: string }>;
}) {
  const user = await getUser();
  if (!user) redirect(loginHref('/konto'));
  const [{ passwort }, supabase] = await Promise.all([
    searchParams,
    createClient(),
  ]);
  const [{ data: profile }, registrations, { data: isAdmin }] =
    await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
      createSupabaseRegistrations(supabase)
        .listForUser(user.id)
        .catch(() => []),
      supabase.rpc('is_admin'),
    ]);

  return (
    <PageShell
      title="Mein Konto"
      lead={`Angemeldet als ${user.email}`}
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      {passwort && (
        <NotificationBanner variant="success" title="Erfolgreich">
          <p className="govuk-notification-banner__heading">
            Ihr Passwort wurde geändert.
          </p>
        </NotificationBanner>
      )}

      <h2 className="govuk-heading-m">Meine Anmeldungen</h2>
      {registrations.length > 0 ? (
        <ul className="govuk-list">
          {registrations.map((r) => (
            <li key={r.event_slug} className="govuk-!-margin-bottom-4">
              <Link className="govuk-link" href={`/${r.event_slug}`}>
                {r.event_title}
              </Link>
              <form action={cancelRegistrationForm}>
                <input type="hidden" name="eventSlug" value={r.event_slug} />
                <button
                  type="submit"
                  className="govuk-button govuk-button--secondary govuk-!-margin-top-2 govuk-!-margin-bottom-0"
                  data-module="govuk-button"
                >
                  Abmelden
                  <span className="govuk-visually-hidden">
                    {' '}
                    von {r.event_title}
                  </span>
                </button>
              </form>
            </li>
          ))}
        </ul>
      ) : (
        <p className="govuk-body">
          Sie sind zurzeit zu keiner Veranstaltung angemeldet.{' '}
          <Link className="govuk-link" href="/kurse">
            Kurse ansehen
          </Link>
        </p>
      )}

      <h2 className="govuk-heading-m">Meine Daten</h2>
      <AccountForm
        action={updateProfile}
        phoneCountries={getPhoneCountries()}
        submitLabel="Daten speichern"
        defaults={{
          fullName: profile?.full_name ?? '',
          ...splitPhone(profile?.phone),
          dbvNumber: profile?.dbv_number ?? '',
        }}
        fields={[
          {
            name: 'fullName',
            label: 'Vor- und Nachname',
            autoComplete: 'name',
          },
          {
            name: 'phone',
            label: 'Telefonnummer',
            type: 'phone',
          },
          {
            name: 'dbvNumber',
            label: 'DBV-Nummer (optional)',
            hint: 'Ihre Mitgliedsnummer beim Deutschen Bridge-Verband.',
          },
        ]}
      />

      <h2 className="govuk-heading-m">Weitere Aktionen</h2>
      <ul className="govuk-list">
        {isAdmin === true && (
          <li>
            <Link className="govuk-link" href="/admin">
              Verwaltung
            </Link>
          </li>
        )}
        <li>
          {/* Route handler (file download), not a page */}
          <a className="govuk-link" href="/konto/daten" download>
            Meine Daten herunterladen
          </a>
        </li>
        <li>
          <Link className="govuk-link" href="/konto/passwort-neu">
            Passwort ändern
          </Link>
        </li>
        <li>
          <Link className="govuk-link" href="/konto/loeschen">
            Konto löschen
          </Link>
        </li>
      </ul>
      <form action={signOut}>
        <button
          type="submit"
          className="govuk-button govuk-button--secondary"
          data-module="govuk-button"
        >
          Vom Konto abmelden
        </button>
      </form>
    </PageShell>
  );
}
