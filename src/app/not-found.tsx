import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';

export const metadata = { title: '404 - Seite nicht gefunden' };

export default function NotFound() {
  return (
    <PageShell width="two-thirds">
      <h1 className="govuk-heading-l">Seite nicht gefunden</h1>
      <p className="govuk-body">
        Die gesuchte Seite existiert nicht oder wurde verschoben.
      </p>
      <p className="govuk-body">
        <Link href="/" className="govuk-link">
          Zur Startseite
        </Link>
      </p>
    </PageShell>
  );
}
