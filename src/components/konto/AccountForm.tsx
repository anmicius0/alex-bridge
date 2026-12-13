'use client';

import { useActionState } from 'react';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import type { FormState } from '@lib/account';

export type AccountField = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel';
  autoComplete?: string;
  hint?: string;
  width?: 20 | 30;
  required?: boolean;
};

export function AccountForm({
  action,
  fields,
  submitLabel,
  hidden = {},
  defaults = {},
  children,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  fields: AccountField[];
  submitLabel: string;
  hidden?: Record<string, string>;
  defaults?: Record<string, string>;
  children?: React.ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const errors = state.errors ?? {};
  const summary = Object.entries(errors).map(([key, text]) => ({
    href: key === 'form' ? `#${fields[0]?.name}` : `#${key}`,
    text,
  }));

  return (
    <>
      {state.message && (
        <NotificationBanner variant="success" title="Erfolgreich">
          <p className="govuk-notification-banner__heading">{state.message}</p>
        </NotificationBanner>
      )}
      <ErrorSummary errors={summary} />
      <form action={formAction} noValidate>
        {Object.entries(hidden).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}
        {fields.map((field) => {
          const error = errors[field.name] ?? (field.name === fields[0]?.name ? errors.form : undefined);
          const type = field.type ?? 'text';
          return (
            <div
              key={field.name}
              className={`govuk-form-group${error ? ' govuk-form-group--error' : ''}`}
            >
              <label className="govuk-label govuk-label--s" htmlFor={field.name}>
                {field.label}
              </label>
              {field.hint && (
                <div id={`${field.name}-hint`} className="govuk-hint">
                  {field.hint}
                </div>
              )}
              {error && (
                <p id={`${field.name}-error`} className="govuk-error-message">
                  <span className="govuk-visually-hidden">Fehler: </span>
                  {error}
                </p>
              )}
              <input
                className={`govuk-input govuk-input--width-${field.width ?? 20}${error ? ' govuk-input--error' : ''}`}
                id={field.name}
                name={field.name}
                type={type}
                autoComplete={field.autoComplete}
                spellCheck={type === 'text' ? false : undefined}
                defaultValue={
                  type === 'password'
                    ? undefined
                    : (state.values?.[field.name] ?? defaults[field.name] ?? '')
                }
                aria-describedby={
                  [field.hint && `${field.name}-hint`, error && `${field.name}-error`]
                    .filter(Boolean)
                    .join(' ') || undefined
                }
              />
            </div>
          );
        })}
        <button
          type="submit"
          className="govuk-button"
          data-module="govuk-button"
          disabled={pending}
          aria-disabled={pending}
        >
          {submitLabel}
        </button>
      </form>
      {children}
    </>
  );
}
