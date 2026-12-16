/** Single source for site name, contact and payment details. */
export const siteName = 'Bridge mit Alexander';

export const contact = {
  email: 'alexis-bridge@gmx.de',
  whatsappLabel: '0179 4880345',
  whatsappUrl: 'https://wa.me/491794880345',
};

export const bankTransfer =
  'Überweisung an Alexander Smirnov, IBAN: DE93 2307 0700 0425 7242 01';

/** WhatsApp link with a prefilled registration message. */
export const whatsappRegistrationUrl = (course: string) =>
  `${contact.whatsappUrl}?text=${encodeURIComponent(
    `Hallo Alexander, ich möchte mich für ${course} anmelden.`
  )}`;

export const siteDescription =
  'Bridge lernen mit Alexander Smirnov, Deutscher Meister und erfahrener Bridge-Lehrer: Kurse, Seminare und Bridge-Reisen in Lübeck, Travemünde und online.';
