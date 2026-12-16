import { pageMetadata } from '@lib/seo';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { PageShell } from '@components/layout/PageShell';
import { Panel } from '@components/govuk/Panel';
import { ResendForm } from '@components/konto/ResendForm';

export const metadata = pageMetadata({
  title: 'E-Mail bestätigen',
  description: 'E-Mail bestätigen',
  path: '/konto/bestaetigung',
  noindex: true,
});

export default async function Page() {
  const email = (await cookies()).get('signup_email')?.value;
  return (
    <PageShell breadcrumbs={[{ label: 'Startseite', href: '/' }]}>
      <Panel title="Fast geschafft: Bitte bestätigen Sie Ihre E-Mail-Adresse" />
      <p className="govuk-body">
        {email ? (
          <>
            Wir haben eine E-Mail an <strong>{email}</strong> gesendet.
          </>
        ) : (
          'Wir haben Ihnen eine E-Mail gesendet.'
        )}
      </p>
      <ol className="govuk-list govuk-list--number">
        <li>Öffnen Sie Ihr E-Mail-Postfach.</li>
        <li>
          Öffnen Sie die E-Mail „Bitte bestätigen Sie Ihre E-Mail-Adresse“ von
          „Bridge mit Alexander“.
        </li>
        <li>Klicken Sie in der E-Mail auf den Button oder den Link.</li>
        <li>
          Danach sind Sie automatisch eingeloggt und kommen zurück auf diese
          Website.
        </li>
      </ol>
      <h3 className="govuk-heading-m">Keine E-Mail bekommen?</h3>
      <p className="govuk-body">
        Schauen Sie in Ihrem Spam-Ordner nach und warten Sie einige Minuten.
        Dann können Sie die E-Mail erneut senden lassen.
      </p>
      {email && <ResendForm />}
      <p className="govuk-body">
        Falsche E-Mail-Adresse?{' '}
        <Link className="govuk-link" href="/konto/registrieren">
          Neues Konto erstellen
        </Link>
      </p>
    </PageShell>
  );
}
