/** One-time success messages after auth events, shown by `FlashBanner`. */
export const FLASH_COOKIE = 'flash';

export const flashMessages = {
  bestaetigt:
    'Ihre E-Mail-Adresse ist bestätigt. Willkommen – Sie sind jetzt eingeloggt.',
  eingeloggt: 'Sie sind jetzt eingeloggt.',
  ausgeloggt: 'Sie sind jetzt ausgeloggt.',
} as const;

export type FlashKey = keyof typeof flashMessages;
