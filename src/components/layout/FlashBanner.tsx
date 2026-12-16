'use client';

import { useEffect, useRef, useState } from 'react';
import { NotificationBanner } from '@components/govuk/NotificationBanner';
import { FLASH_COOKIE, flashMessages, type FlashKey } from '@lib/flash';

/**
 * Shows the one-time message set in the `flash` cookie, then deletes the
 * cookie. Renders nothing on the server, so there is no hydration mismatch.
 * Skipped when the page already shows its own notification banner.
 */
export function FlashBanner() {
  const [message, setMessage] = useState<string>();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const match = document.cookie.match(
      new RegExp(`(?:^|; )${FLASH_COOKIE}=([^;]*)`)
    );
    if (!match) return;
    document.cookie = `${FLASH_COOKIE}=; path=/; max-age=0`;
    const key = decodeURIComponent(match[1] ?? '') as FlashKey;
    if (!Object.hasOwn(flashMessages, key)) return;
    if (document.querySelector('.govuk-notification-banner')) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMessage(flashMessages[key]);
  }, []);

  useEffect(() => {
    if (message) ref.current?.querySelector<HTMLElement>('[role]')?.focus();
  }, [message]);

  if (!message) return null;
  return (
    <div className="govuk-width-container govuk-!-margin-top-4" ref={ref}>
      <NotificationBanner variant="success" title="Erfolgreich">
        <p className="govuk-notification-banner__heading">{message}</p>
      </NotificationBanner>
    </div>
  );
}
