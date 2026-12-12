import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';
import { siteName } from '@lib/site';

export const metadata = {
  title: { absolute: `Seite nicht gefunden – ${siteName}` },
};

export default function NotFound() {
  return (
    <PageShell width="two-thirds">
      <h1 className="govuk-heading-xl govuk-!-margin-bottom-8">
        Seite nicht gefunden
      </h1>
      <p className="govuk-body">
        Wenn Sie die Adresse eingegeben haben, prüfen Sie, ob sie stimmt.
      </p>
      <p className="govuk-body">
        Wenn Sie die Adresse eingefügt haben, prüfen Sie, ob sie vollständig
        ist.
      </p>
      <p className="govuk-body">
        Sie können zur{' '}
        <Link href="/" className="govuk-link">
          Startseite
        </Link>{' '}
        gehen oder sich die{' '}
        <Link href="/kurse" className="govuk-link">
          aktuellen Kurse
        </Link>{' '}
        ansehen.
      </p>
      <p className="govuk-body-s govuk-!-margin-top-8">Status: 404</p>
    </PageShell>
  );
}
