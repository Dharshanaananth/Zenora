import { getCountries, getCountryCallingCode } from 'libphonenumber-js';

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

export const COUNTRIES = getCountries()
  .map((code) => ({
    code,
    name: regionNames.of(code) || code,
    dial: `+${getCountryCallingCode(code)}`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const DEFAULT_COUNTRY = COUNTRIES.find((c) => c.code === 'US') ?? COUNTRIES[0];

export function flagUrl(code) {
  return `https://flagcdn.com/24x18/${code.toLowerCase()}.png`;
}
