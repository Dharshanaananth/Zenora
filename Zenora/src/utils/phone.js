import {
  getExampleNumber,
  isValidPhoneNumber,
  isPossiblePhoneNumber,
  parsePhoneNumber,
  AsYouType,
} from 'libphonenumber-js';
import examples from 'libphonenumber-js/mobile/examples';
import { COUNTRIES } from '../data/countries';

/** Default UI placeholders (reference pill design). */
export const DEFAULT_PHONE_PLACEHOLDER = 'Phone number';
export const DEFAULT_COUNTRY_PLACEHOLDER = 'Select Country';

export function getDefaultPhonePlaceholder() {
  return DEFAULT_PHONE_PLACEHOLDER;
}

export function getDefaultCountryPlaceholder() {
  return DEFAULT_COUNTRY_PLACEHOLDER;
}

/** Convert a national number format to an x-masked placeholder. */
function maskDigitsWithX(formatted) {
  return formatted.replace(/\d/g, 'x');
}

/**
 * Country-specific placeholder: national format with digits replaced by x.
 * Uses libphonenumber mobile examples for all countries.
 */
export function getNationalPlaceholder(countryCode) {
  try {
    const example = getExampleNumber(countryCode, examples);
    if (example) {
      return maskDigitsWithX(example.formatNational());
    }
  } catch {
    /* territory without mobile example */
  }

  return DEFAULT_PHONE_PLACEHOLDER;
}

export function digitsOnly(value) {
  return value.replace(/\D/g, '');
}

/**
 * Format as national number while typing; enforce max length via libphonenumber metadata.
 */
export function formatAsNational(rawValue, countryCode) {
  const digits = digitsOnly(rawValue);
  if (!digits) return '';

  let formatted = '';
  let lastPossible = '';

  for (let i = 1; i <= digits.length; i += 1) {
    const slice = digits.slice(0, i);
    const formatter = new AsYouType(countryCode);
    formatted = formatter.input(slice);
    const number = formatter.getNumber();

    if (number?.isValid()) {
      return number.formatNational();
    }

    if (number?.isPossible()) {
      lastPossible = formatted;
    } else if (lastPossible) {
      return lastPossible;
    }
  }

  return formatted;
}

/**
 * Validate using libphonenumber-js metadata (all countries).
 */
export function validateNationalNumber(nationalValue, countryCode) {
  const trimmed = nationalValue.trim();
  const digits = digitsOnly(trimmed);

  if (!digits) {
    return {
      valid: false,
      e164: '',
      international: '',
      error: 'Please enter a valid phone number.',
    };
  }

  try {
    if (isValidPhoneNumber(trimmed, countryCode)) {
      const parsed = parsePhoneNumber(trimmed, countryCode);
      return {
        valid: true,
        e164: parsed.format('E.164'),
        international: parsed.formatInternational(),
        error: '',
      };
    }

    if (!isPossiblePhoneNumber(trimmed, countryCode)) {
      return {
        valid: false,
        e164: '',
        international: '',
        error: getLengthError(countryCode),
      };
    }
  } catch {
    /* fall through */
  }

  return {
    valid: false,
    e164: '',
    international: '',
    error: 'Please enter a valid phone number.',
  };
}

function getLengthError(countryCode) {
  const label = getCountryLabel(countryCode);
  return `Please enter a valid ${label} phone number with the correct number of digits.`;
}

function getCountryLabel(countryCode) {
  const country = COUNTRIES.find((c) => c.code === countryCode);
  return country?.name ?? countryCode;
}

export function e164ToNational(e164, countryCode) {
  if (!e164) return '';
  try {
    const parsed = parsePhoneNumber(e164);
    if (parsed?.country === countryCode) {
      return parsed.formatNational();
    }
    return parsed?.formatNational() ?? '';
  } catch {
    return '';
  }
}

export function countryFromE164(e164) {
  if (!e164) return null;
  try {
    const parsed = parsePhoneNumber(e164);
    if (parsed?.country) {
      return COUNTRIES.find((c) => c.code === parsed.country) ?? null;
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function isNationalNumberValid(nationalValue, countryCode) {
  const trimmed = nationalValue.trim();
  if (!digitsOnly(trimmed)) return false;
  try {
    return isValidPhoneNumber(trimmed, countryCode);
  } catch {
    return false;
  }
}
