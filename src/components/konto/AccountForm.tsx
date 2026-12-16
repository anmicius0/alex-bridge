'use client';

import { useActionState, useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { ErrorSummary } from '@components/govuk/ErrorSummary';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import type { FormState } from '@lib/account';
import type { PhoneCountry } from '@lib/phone';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AutocompleteComponent = ComponentType<any>;

export type AccountField = {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'phone';
  autoComplete?: string;
  hint?: string;
  width?: 20 | 30;
  required?: boolean;
};

// Match the server-side rules in `src/app/konto/actions.ts`.
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 72;

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

function PhoneInputs({
  countries,
  error,
  country: initialCountry,
  number,
}: {
  countries: PhoneCountry[];
  error?: string;
  country: string;
  number: string;
}) {
  const [country, setCountry] = useState(initialCountry);
  const [Autocomplete, setAutocomplete] = useState<AutocompleteComponent>();
  useEffect(() => {
    let active = true;
    // If the chunk fails to load, keep the plain <select> fallback.
    void import('accessible-autocomplete/react')
      .then((mod) => {
        if (active) setAutocomplete(() => mod.default);
      })
      .catch((error: unknown) => {
        if (active) console.error(error);
      });
    return () => {
      active = false;
    };
  }, []);
  const current = countries.find((c) => c.code === country);
  const example = current?.example;

  const suggest = (query: string, populate: (labels: string[]) => void) => {
    const q = normalize(query.trim());
    const digits = q.replace(/^\+/, '');
    const rank = (c: (typeof countries)[number]) => {
      const names = [c.name, ...c.aliases].map(normalize);
      if (c.code.toLowerCase() === q || names.includes(q)) return 0;
      if (names.some((n) => n.startsWith(q))) return 1;
      if (/^\d+$/.test(digits) && c.dial.startsWith(digits)) return 2;
      if (names.some((n) => n.includes(q))) return 3;
      return -1;
    };
    populate(
      countries
        .map((c) => ({ c, r: rank(c) }))
        .filter(({ r }) => r >= 0)
        .sort((a, b) => a.r - b.r)
        .map(({ c }) => c.label)
    );
  };

  return (
    <div className="app-phone">
      <label className="govuk-visually-hidden" htmlFor="phoneCountry">
        Land
      </label>
      {Autocomplete ? (
        <>
          <Autocomplete
            id="phoneCountry"
            name=""
            source={suggest}
            defaultValue={current?.label ?? ''}
            displayMenu="overlay"
            confirmOnBlur
            showNoOptionsFound
            tNoResults={() => 'Kein Land gefunden'}
            onConfirm={(label?: string) => {
              const match = countries.find((c) => c.label === label);
              if (match) setCountry(match.code);
            }}
          />
          <input type="hidden" name="phoneCountry" value={country} />
        </>
      ) : (
        <>
          <select
            className="govuk-select"
            id="phoneCountry"
            name="phoneCountry"
            defaultValue={initialCountry}
            onChange={(event) => setCountry(event.target.value)}
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </>
      )}
      <input
        className={`govuk-input${error ? ' govuk-input--error' : ''}`}
        id="phone"
        name="phone"
        type="tel"
        autoComplete="tel-national"
        placeholder={example}
        defaultValue={number}
        aria-describedby={error ? 'phone-error' : undefined}
      />
    </div>
  );
}

export function AccountForm({
  action,
  fields,
  submitLabel,
  id,
  username,
  hidden = {},
  defaults = {},
  phoneCountries = [],
  children,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  fields: AccountField[];
  submitLabel: string;
  /** Form id/name, so password managers can recognise login and signup. */
  id?: string;
  /** Account e-mail for password managers on forms without a username field. */
  username?: string;
  hidden?: Record<string, string>;
  defaults?: Record<string, string>;
  /** Built on the server so option text matches on hydration. */
  phoneCountries?: PhoneCountry[];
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
      <form action={formAction} id={id} name={id} noValidate>
        {username && (
          // Tells password managers which saved login a new password belongs to.
          <input
            type="email"
            name="username"
            autoComplete="username"
            value={username}
            readOnly
            hidden
          />
        )}
        {Object.entries(hidden).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}
        {fields.map((field) => {
          const error =
            errors[field.name] ??
            (field.name === fields[0]?.name ? errors.form : undefined);
          const type = field.type ?? 'text';
          return (
            <div
              key={field.name}
              className={`govuk-form-group${error ? ' govuk-form-group--error' : ''}`}
            >
              <label
                className="govuk-label govuk-label--s"
                htmlFor={field.name}
              >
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
              {type === 'phone' ? (
                // Remount per result: React resets the form after each
                // submit, so the select and placeholder must restart together.
                <PhoneInputs
                  key={JSON.stringify(state.values ?? {})}
                  countries={phoneCountries}
                  error={error}
                  country={
                    state.values?.phoneCountry ?? defaults.phoneCountry ?? 'DE'
                  }
                  number={state.values?.phone ?? defaults.phone ?? ''}
                />
              ) : (
                <input
                  className={`govuk-input govuk-input--width-${field.width ?? 20}${error ? ' govuk-input--error' : ''}`}
                  id={field.name}
                  name={field.name}
                  type={type}
                  autoComplete={field.autoComplete}
                  {...(field.autoComplete === 'new-password' && {
                    minLength: PASSWORD_MIN,
                    maxLength: PASSWORD_MAX,
                    // Safari/iCloud Keychain generator rules (non-standard).
                    passwordrules: `minlength: ${PASSWORD_MIN}; maxlength: ${PASSWORD_MAX};`,
                  })}
                  spellCheck={type === 'text' ? false : undefined}
                  defaultValue={
                    type === 'password'
                      ? undefined
                      : (state.values?.[field.name] ??
                        defaults[field.name] ??
                        '')
                  }
                  aria-describedby={
                    [
                      field.hint && `${field.name}-hint`,
                      error && `${field.name}-error`,
                    ]
                      .filter(Boolean)
                      .join(' ') || undefined
                  }
                />
              )}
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
