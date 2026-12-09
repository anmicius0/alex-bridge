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
        Beim Laden dieser Seite ist ein Fehler aufgetreten. Bitte versuchen Sie
        es erneut.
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
