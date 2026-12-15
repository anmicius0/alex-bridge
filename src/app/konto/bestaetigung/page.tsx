import { pageMetadata } from '@lib/seo';
import { PageShell } from '@components/layout/PageShell';
import { Panel } from '@components/govuk/Panel';

export const metadata = pageMetadata({
  title: 'E-Mail bestätigen',
  description: 'E-Mail bestätigen',
  path: '/konto/bestaetigung',
  noindex: true,
});

export default function Page() {
  return (
    <PageShell breadcrumbs={[{ label: 'Startseite', href: '/' }]}>
      <Panel title="Bitte bestätigen Sie Ihre E-Mail-Adresse" />
      <p className="govuk-body">
        Wir haben Ihnen eine E-Mail mit einem Bestätigungslink gesendet. Nach
        dem Klick auf den Link ist Ihr Konto aktiv. Prüfen Sie bei Bedarf auch
        Ihren Spam-Ordner.
      </p>
    </PageShell>
  );
}
