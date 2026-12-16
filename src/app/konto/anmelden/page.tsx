import { pageMetadata } from '@lib/seo';
import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';
import { AccountForm } from '@components/konto/AccountForm';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { safeNext } from '@lib/account';
import { signIn } from '../actions';

export const metadata = pageMetadata({
  title: 'Einloggen',
  description: 'Einloggen',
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
  const registerHref = next
    ? `/konto/registrieren?next=${encodeURIComponent(nextPath)}`
    : '/konto/registrieren';

  return (
    <PageShell
      title="Einloggen"
      lead="Loggen Sie sich mit der E-Mail-Adresse und dem Passwort ein, die Sie beim Erstellen Ihres Kontos gewählt haben."
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      {fehler && (
        <NotificationBanner title="Hinweis">
          <p className="govuk-notification-banner__heading">
            Der Bestätigungslink hat nicht funktioniert. Wenn Sie ihn schon
            einmal geöffnet haben, ist Ihr Konto bereits bestätigt – loggen Sie
            sich einfach ein. Sonst loggen Sie sich ein, und wir senden Ihnen
            einen neuen Link.
          </p>
        </NotificationBanner>
      )}
      <AccountForm
        id="login"
        action={signIn}
        submitLabel="Einloggen"
        pendingLabel="Sie werden eingeloggt …"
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
