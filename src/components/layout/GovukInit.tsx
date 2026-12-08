'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

function hasGovukInitAttr(element: Element): boolean {
  return element
    .getAttributeNames()
    .some((name) => name.startsWith('data-govuk-') && name.endsWith('-init'));
}

export function GovukInit() {
  const pathname = usePathname();
  useEffect(() => {
    let cancelled = false;
    async function init() {
      const govuk = await import('govuk-frontend');
      if (cancelled || !govuk.isSupported()) return;
      const modules = {
        'govuk-accordion': govuk.Accordion,
        'govuk-button': govuk.Button,
        'govuk-character-count': govuk.CharacterCount,
        'govuk-checkboxes': govuk.Checkboxes,
        'govuk-error-summary': govuk.ErrorSummary,
        'govuk-exit-this-page': govuk.ExitThisPage,
        'govuk-file-upload': govuk.FileUpload,
        'govuk-notification-banner': govuk.NotificationBanner,
        'govuk-password-input': govuk.PasswordInput,
        'govuk-radios': govuk.Radios,
        'govuk-skip-link': govuk.SkipLink,
        'govuk-tabs': govuk.Tabs,
      };
      for (const [moduleName, ComponentClass] of Object.entries(modules)) {
        if (!ComponentClass) continue;
        document
          .querySelectorAll(`[data-module="${moduleName}"]`)
          .forEach((element) => {
            if (hasGovukInitAttr(element)) return;
            try {
              new ComponentClass(element);
            } catch (error) {
              if (
                error instanceof Error &&
                error.name !== 'ElementAlreadyInitialisedError'
              )
                console.error(error);
            }
          });
      }
    }
    void init();
    return () => {
      cancelled = true;
    };
  }, [pathname]);
  return null;
}
