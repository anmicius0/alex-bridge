import { PageShell } from '@components/layout/PageShell';
import { Panel } from '@components/govuk/Panel';

export const metadata = { title: 'Konto gelöscht' };

export default function Page() {
  return (
    <PageShell breadcrumbs={[{ label: 'Startseite', href: '/' }]}>
      <Panel title="Ihr Konto wurde gelöscht" />
      <p className="govuk-body">
        Alle Ihre gespeicherten Daten und Anmeldungen wurden entfernt.
      </p>
    </PageShell>
  );
}
