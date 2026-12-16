'use client';

import { useActionState } from 'react';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { resendConfirmation } from '@/app/konto/actions';

export function ResendForm() {
  const [state, formAction, pending] = useActionState(resendConfirmation, {});
  return (
    <>
      {state.message && (
        <NotificationBanner variant="success" title="Erfolgreich">
          <p className="govuk-notification-banner__heading">{state.message}</p>
        </NotificationBanner>
      )}
      <ErrorSummary
        errors={
          state.errors?.form
            ? [{ href: '#resend', text: state.errors.form }]
            : []
        }
      />
      <form action={formAction}>
        <button
          id="resend"
          type="submit"
          className="govuk-button govuk-button--secondary"
          data-module="govuk-button"
          aria-disabled={pending}
          onClick={(event) => {
            if (pending) event.preventDefault();
          }}
        >
          {pending ? 'E-Mail wird gesendet …' : 'E-Mail erneut senden'}
        </button>
      </form>
    </>
  );
}
