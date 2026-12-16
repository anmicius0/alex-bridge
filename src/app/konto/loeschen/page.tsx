import { pageMetadata } from '@lib/seo';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { PageShell } from '@components/layout/PageShell';
import { WarningText } from '@components/govuk/WarningText';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { loginHref } from '@lib/account';
import { getUser } from '@lib/supabase/server';
import { deleteAccount } from '../actions';

export const metadata = pageMetadata({
  title: 'Konto löschen',
  description: 'Konto löschen',
  path: '/konto/loeschen',
  noindex: true,
});

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ fehler?: string }>;
}) {
  if (!(await getUser())) redirect(loginHref('/konto'));
  const { fehler } = await searchParams;

  return (
    <PageShell
      title="Konto löschen"
      breadcrumbs={[
        { label: 'Startseite', href: '/' },
        { label: 'Mein Konto', href: '/konto' },
      ]}
    >
      {fehler && (
        <ErrorSummary
          errors={[
            {
              href: '#loeschen',
              text: 'Das Konto konnte nicht gelöscht werden. Bitte versuchen Sie es erneut.',
            },
          ]}
        />
      )}
      <p className="govuk-body">
        Möchten Sie Ihr Konto wirklich löschen? Ihr Profil und alle Anmeldungen
        werden unwiderruflich entfernt.
      </p>
      <WarningText>
        Diese Aktion kann nicht rückgängig gemacht werden.
      </WarningText>
      <form action={deleteAccount} className="govuk-button-group">
        <button
          id="loeschen"
          type="submit"
          className="govuk-button govuk-button--warning"
          data-module="govuk-button"
        >
          Konto endgültig löschen
        </button>
        <Link className="govuk-link" href="/konto">
          Abbrechen
        </Link>
      </form>
    </PageShell>
  );
}
