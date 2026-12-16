import {
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  parsePhoneNumberFromString,
  type CountryCode,
} from 'libphonenumber-js';
import examples from 'libphonenumber-js/examples.mobile';

export const DEFAULT_PHONE_COUNTRY: CountryCode = 'DE';

export type PhoneCountry = {
  code: CountryCode;
  name: string;
  dial: string;
  /** Other names people may type: the German name and common short forms. */
  aliases: string[];
  label: string;
  example: string;
};

/** Number after the dial code, without the national trunk prefix (e.g. the 0). */
const afterDialCode = (number: { formatInternational(): string }) =>
  number.formatInternational().replace(/^\+\d+\s*/, '');

const flag = (code: string) =>
  String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

// Names ICU gets awkward, and short forms people type instead of the full name.
const NAME_OVERRIDES: Partial<Record<CountryCode, string>> = {
  HK: 'Hong Kong',
  MO: 'Macao',
};
const EXTRA_ALIASES: Partial<Record<CountryCode, string[]>> = {
  US: ['USA', 'America', 'Amerika', 'United States of America'],
  GB: ['UK', 'Great Britain', 'England', 'Scotland', 'Wales'],
  NL: ['Holland'],
  AE: ['UAE', 'VAE', 'Emirates'],
  CZ: ['Czech Republic'],
  KR: ['Korea'],
};

const names = new Intl.DisplayNames('en', { type: 'region' });
const german = new Intl.DisplayNames('de', { type: 'region' });

/** Countries sorted by English name, Germany first. */
export function getPhoneCountries(): PhoneCountry[] {
  return getCountries()
    .map((code) => {
      const name = NAME_OVERRIDES[code] ?? names.of(code) ?? code;
      const dial = String(getCountryCallingCode(code));
      return {
        code,
        name,
        dial,
        aliases: [german.of(code) ?? code, ...(EXTRA_ALIASES[code] ?? [])],
        label: `${flag(code)} ${name} +${dial}`,
        example: (() => {
          const sample = getExampleNumber(code, examples);
          return sample ? afterDialCode(sample) : '';
        })(),
      };
    })
    .sort((a, b) =>
      a.code === DEFAULT_PHONE_COUNTRY
        ? -1
        : b.code === DEFAULT_PHONE_COUNTRY
          ? 1
          : a.name.localeCompare(b.name, 'en')
    )
    .map(({ code, name, dial, aliases, label, example }) => ({
      code,
      name,
      dial,
      aliases,
      label,
      example,
    }));
}

const countryCodes = new Set<string>(getCountries());

export function isCountryCode(value: string): value is CountryCode {
  return countryCodes.has(value);
}

/** Splits a stored E.164 number into country and national number. */
export function splitPhone(stored: string | null | undefined): {
  phoneCountry: string;
  phone: string;
} {
  const parsed = stored ? parsePhoneNumberFromString(stored) : undefined;
  if (!parsed?.country)
    return { phoneCountry: DEFAULT_PHONE_COUNTRY, phone: '' };
  return { phoneCountry: parsed.country, phone: afterDialCode(parsed) };
}

/** Returns the E.164 number, or undefined when it is not valid. */
export function toE164(country: string, input: string): string | undefined {
  const region = isCountryCode(country) ? country : DEFAULT_PHONE_COUNTRY;
  const parsed = parsePhoneNumberFromString(input, region);
  return parsed?.isValid() ? parsed.number : undefined;
}
