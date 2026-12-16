'use client';

import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { StartButton } from '@components/govuk/StartButton';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { Tag } from '@components/govuk/Tag';
import { useAccountUser } from '@hooks/useAccountUser';
import { createClient } from '@lib/supabase/client';
import { loginHref } from '@lib/account';
import { formatDate, formatTime } from '@lib/format';
import { createSupabaseRegistrationReader } from '@lib/registrations';
import { getBerlinToday } from '@features/calendar/calendar';
import {
  cancelRegistration,
  registerForEvent,
  saveSessionRegistrations,
} from '@/app/konto/actions';

export type SignupSession = {
  /** ISO date */
  date: string;
  time?: string;
  shortTopic?: string;
};

const loading = <p className="govuk-body">Anmeldestatus wird geladen …</p>;

/** Account-based signup. Client-side so course pages stay static. */
export function EventSignup({
  slug,
  title,
  sessions,
}: {
  slug: string;
  title: string;
  /** Enables per-session picking (weekly series). */
  sessions?: SignupSession[];
}) {
  const pathname = usePathname();
  const { user, ready } = useAccountUser();
  const [registered, setRegistered] = useState<boolean | null>(null);
  // Dates saved on the server; only read when submitting, never rendered.
  const booked = useRef<string[]>([]);
  const [checked, setChecked] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[] | null>(null);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const userId = user?.id;
  const picking = Boolean(sessions);

  const load = useCallback(async () => {
    if (!userId) return setRegistered(null);
    const store = createSupabaseRegistrationReader(createClient());
    if (picking) {
      const rows = await store.listForUser(userId).catch(() => []);
      const prefix = `${slug}/`;
      const dates = rows
        .filter((row) => row.event_slug.startsWith(prefix))
        .map((row) => row.event_slug.slice(prefix.length));
      booked.current = dates;
      setChecked(dates);
      setRegistered(true);
      return;
    }
    setRegistered(await store.isRegistered(userId, slug).catch(() => false));
  }, [userId, slug, picking]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const run = (action: () => Promise<{ ok: boolean; error?: string }>) =>
    startTransition(async () => {
      const result = await action();
      setError(result.error);
      await load();
    });

  if (!ready) return loading;

  if (!user) {
    return (
      <>
        <p className="govuk-body">
          Loggen Sie sich ein, um sich hier für diesen Kurs anzumelden. Noch
          kein Konto?{' '}
          <Link
            className="govuk-link"
            href={`/konto/registrieren?next=${encodeURIComponent(`${pathname}#anmeldung`)}`}
          >
            Konto erstellen
          </Link>
        </p>
        <StartButton
          href={loginHref(`${pathname}#anmeldung`)}
          label="Online anmelden"
        />
      </>
    );
  }

  if (registered === null) return loading;

  const errorMessage = (id?: string) =>
    error && (
      <p className="govuk-error-message" id={id}>
        <span className="govuk-visually-hidden">Fehler: </span>
        {error}
      </p>
    );

  if (sessions) {
    const today = getBerlinToday();
    const upcoming = sessions.filter((session) => session.date >= today);
    if (upcoming.length === 0) {
      return (
        <p className="govuk-body">
          Für diese Reihe sind keine weiteren Termine geplant.
        </p>
      );
    }
    const upcomingDates = upcoming.map((session) => session.date);
    const upcomingSet = new Set(upcomingDates);
    const checkedSet = new Set(checked);
    const submit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const dates = upcomingDates.filter((date) => checkedSet.has(date));
      const hadBooked = booked.current.some((date) => upcomingSet.has(date));
      setSaved(null);
      if (dates.length === 0 && !hadBooked) {
        setError('Wählen Sie mindestens einen Termin aus');
        return;
      }
      startTransition(async () => {
        const result = await saveSessionRegistrations(slug, title, dates);
        setError(result.error);
        if (result.ok) setSaved(result.dates ?? dates);
        await load();
      });
    };
    const invalid = Boolean(error);
    return (
      <>
        {saved && (
          <NotificationBanner
            variant="success"
            title="Erfolg"
            id="anmeldung-gespeichert"
          >
            <h3 className="govuk-notification-banner__heading">
              {saved.length > 0
                ? 'Ihre Anmeldung wurde gespeichert'
                : 'Sie sind von allen Terminen abgemeldet'}
            </h3>
            {saved.length > 0 && (
              <ul className="govuk-list govuk-list--bullet">
                {saved.map((date) => (
                  <li key={date}>{formatDate(date, 'full')}</li>
                ))}
              </ul>
            )}
          </NotificationBanner>
        )}
        <form noValidate onSubmit={submit}>
          <div
            className={`govuk-form-group${invalid ? ' govuk-form-group--error' : ''}`}
          >
            <fieldset
              className="govuk-fieldset"
              aria-describedby={invalid ? 'sitzungen-error' : undefined}
            >
              <legend className="govuk-fieldset__legend govuk-fieldset__legend--s">
                Welche Termine möchten Sie besuchen?
              </legend>
              {errorMessage('sitzungen-error')}
              <div className="govuk-checkboxes" data-module="govuk-checkboxes">
                {upcoming.map((session, index) => {
                  const id = `termin-${index === 0 ? 'erster' : session.date}`;
                  const hint = [
                    session.time && formatTime(session.time),
                    session.shortTopic,
                  ]
                    .filter(Boolean)
                    .join(', ');
                  return (
                    <div className="govuk-checkboxes__item" key={session.date}>
                      <input
                        className="govuk-checkboxes__input"
                        id={id}
                        name="termine"
                        type="checkbox"
                        value={session.date}
                        checked={checkedSet.has(session.date)}
                        aria-describedby={hint ? `${id}-hint` : undefined}
                        onChange={(event) =>
                          setChecked((current) =>
                            event.target.checked
                              ? [...current, session.date]
                              : current.filter((date) => date !== session.date)
                          )
                        }
                      />
                      <label
                        className="govuk-label govuk-checkboxes__label"
                        htmlFor={id}
                      >
                        {formatDate(session.date, 'full')}
                      </label>
                      {hint && (
                        <div
                          id={`${id}-hint`}
                          className="govuk-hint govuk-checkboxes__hint"
                        >
                          {hint}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </fieldset>
          </div>
          <button
            type="submit"
            className="govuk-button"
            data-module="govuk-button"
            disabled={pending}
          >
            Anmeldung speichern
          </button>
        </form>
      </>
    );
  }

  return (
    <div>
      {errorMessage()}
      {registered ? (
        <>
          <p className="govuk-body">
            <Tag colour="green">Angemeldet</Tag> Sie sind für diese
            Veranstaltung angemeldet.
          </p>
          <button
            type="button"
            className="govuk-button govuk-button--secondary"
            data-module="govuk-button"
            disabled={pending}
            onClick={() => run(() => cancelRegistration(slug))}
          >
            Abmelden
          </button>
        </>
      ) : (
        <button
          type="button"
          className="govuk-button"
          data-module="govuk-button"
          disabled={pending}
          onClick={() => run(() => registerForEvent(slug, title))}
        >
          Jetzt anmelden
        </button>
      )}
    </div>
  );
}
