import { pageMetadata } from '@lib/seo';
import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';
import { AccountForm } from '@components/konto/AccountForm';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { safeNext } from '@lib/account';
import { signIn } from '../actions';

export const metadata = pageMetadata({
  title: 'Anmelden',
  description: 'Anmelden',
  path: '/konto/anmelden',
  noindex: true,
});

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; fehler?: string }>;
}) {
  const { next, fehler } = await searchParams;
  const nextPath = safeNext(next);
  const registerHref = '/konto/registrieren';

  return (
    <PageShell
      title="Anmelden"
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      {fehler && (
        <NotificationBanner title="Hinweis">
          <p className="govuk-notification-banner__heading">
            Der Bestätigungslink ist ungültig oder abgelaufen. Bitte melden Sie
            sich an oder fordern Sie einen neuen Link an.
          </p>
        </NotificationBanner>
      )}
      <AccountForm
        id="login"
        action={signIn}
        submitLabel="Anmelden"
        hidden={{ next: nextPath }}
        fields={[
          {
            name: 'email',
            label: 'E-Mail-Adresse',
            type: 'email',
            autoComplete: 'username',
          },
          {
            name: 'password',
            label: 'Passwort',
            type: 'password',
            autoComplete: 'current-password',
          },
        ]}
      >
        <p className="govuk-body">
          <Link className="govuk-link" href="/konto/passwort-vergessen">
            Passwort vergessen?
          </Link>
        </p>
        <p className="govuk-body">
          Noch kein Konto?{' '}
          <Link className="govuk-link" href={registerHref}>
            Konto erstellen
          </Link>
        </p>
      </AccountForm>
    </PageShell>
  );
}
