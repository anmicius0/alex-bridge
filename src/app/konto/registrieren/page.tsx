import { pageMetadata } from '@lib/seo';
import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';
import { AccountForm } from '@components/konto/AccountForm';
import { getPhoneCountries } from '@lib/phone';
import { signUp } from '../actions';

export const metadata = pageMetadata({
  title: 'Konto erstellen',
  description: 'Konto erstellen',
  path: '/konto/registrieren',
  noindex: true,
});

export default function Page() {
  return (
    <PageShell
      title="Konto erstellen"
      lead="Mit einem Konto melden Sie sich online zu Kursen und Reisen an und laden Unterlagen herunter."
      breadcrumbs={[{ label: 'Startseite', href: '/' }]}
    >
      <AccountForm
        id="signup"
        action={signUp}
        phoneCountries={getPhoneCountries()}
        submitLabel="Konto erstellen"
        fields={[
          {
            name: 'fullName',
            label: 'Vor- und Nachname',
            autoComplete: 'name',
          },
          {
            name: 'email',
            label: 'E-Mail-Adresse',
            type: 'email',
            autoComplete: 'username',
          },
          {
            name: 'phone',
            label: 'Telefonnummer',
            type: 'phone',
          },
          {
            name: 'password',
            label: 'Passwort',
            type: 'password',
            autoComplete: 'new-password',
            hint: 'Mindestens 8 Zeichen.',
          },
        ]}
      >
        <p className="govuk-body">
          Sie haben schon ein Konto?{' '}
          <Link className="govuk-link" href="/konto/anmelden">
            Anmelden
          </Link>
        </p>
      </AccountForm>
    </PageShell>
  );
}
