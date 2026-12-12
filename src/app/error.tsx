'use client';

import { PageShell } from '@components/layout/PageShell';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PageShell width="two-thirds">
      <h1 className="govuk-heading-xl govuk-!-margin-bottom-8">
        Ein Fehler ist aufgetreten
      </h1>
      <p className="govuk-body">
        Diese Seite konnte nicht geladen werden. Versuchen Sie es später noch
        einmal.
      </p>
      <button
        className="govuk-button"
        type="button"
        onClick={reset}
        data-module="govuk-button"
      >
        Erneut versuchen
      </button>
    </PageShell>
  );
}
