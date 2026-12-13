'use client';

import { useCallback, useEffect, useState, useTransition } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Tag } from '@components/govuk/Tag';
import { useAccountUser } from '@hooks/useAccountUser';
import { createClient } from '@lib/supabase/client';
import { loginHref } from '@lib/account';
import {
  cancelRegistration,
  registerForEvent,
} from '@/app/konto/actions';

/** Account-based signup. Client-side so course pages stay static. */
export function EventSignup({ slug, title }: { slug: string; title: string }) {
  const pathname = usePathname();
  const { user, ready } = useAccountUser();
  const [registered, setRegistered] = useState<boolean | null>(null);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const userId = user?.id;

  const load = useCallback(async () => {
    if (!userId) return setRegistered(null);
    const { data } = await createClient()
      .from('registrations')
      .select('event_slug')
      .eq('event_slug', slug)
      .maybeSingle();
    setRegistered(Boolean(data));
  }, [userId, slug]);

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

  if (!ready) return <p className="govuk-body">Anmeldestatus wird geladen …</p>;

  if (!user) {
    return (
      <p className="govuk-body">
        <Link className="govuk-link" href={loginHref(pathname)}>
          Mit Konto anmelden
        </Link>{' '}
        und direkt hier für diese Veranstaltung anmelden. Noch kein Konto?{' '}
        <Link className="govuk-link" href="/konto/registrieren">
          Konto erstellen
        </Link>
      </p>
    );
  }

  if (registered === null) return <p className="govuk-body">Anmeldestatus wird geladen …</p>;

  return (
    <div>
      {error && (
        <p className="govuk-error-message">
          <span className="govuk-visually-hidden">Fehler: </span>
          {error}
        </p>
      )}
      {registered ? (
        <>
          <p className="govuk-body">
            <Tag colour="green">Angemeldet</Tag> Sie sind mit Ihrem Konto für
            diese Veranstaltung angemeldet.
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
          Mit Konto anmelden
        </button>
      )}
    </div>
  );
}
