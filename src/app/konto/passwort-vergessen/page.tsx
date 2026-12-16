import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { AccountForm } from '@components/konto/AccountForm';
import { requestPasswordReset } from '../actions';

export const metadata = pageMetadata({
  title: 'Passwort vergessen',
  description: 'Passwort vergessen',
  path: '/konto/passwort-vergessen',
  noindex: true,
});

export default function Page() {
  return (
    <PageShell
      title="Passwort vergessen"
      lead="Wir senden Ihnen einen Link zum Zurücksetzen Ihres Passworts."
      breadcrumbs={[
        { label: 'Startseite', href: '/' },
        { label: 'Einloggen', href: '/konto/anmelden' },
      ]}
    >
      <AccountForm
        id="password-reset"
        action={requestPasswordReset}
        submitLabel="Link senden"
        fields={[
          {
            name: 'email',
            label: 'E-Mail-Adresse',
            type: 'email',
            autoComplete: 'username',
          },
        ]}
      />
    </PageShell>
  );
}
