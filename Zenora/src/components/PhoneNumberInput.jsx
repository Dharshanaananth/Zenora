import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { COUNTRIES, DEFAULT_COUNTRY, flagUrl } from '../data/countries';
import {
  formatAsNational,
  getNationalPlaceholder,
  getDefaultPhonePlaceholder,
  getDefaultCountryPlaceholder,
  validateNationalNumber,
  digitsOnly,
} from '../utils/phone';

export default function PhoneNumberInput({
  value = '',
  onChange,
  onCountryChange,
  onValidityChange,
  onHasDigitsChange,
  error: externalError,
  id = 'phone',
}) {
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [display, setDisplay] = useState('');
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [highlight, setHighlight] = useState(0);
  const [touched, setTouched] = useState(false);
  const [showDefaultPlaceholder, setShowDefaultPlaceholder] = useState(true);
  const rootRef = useRef(null);
  const searchRef = useRef(null);
  const listRef = useRef(null);

  const placeholder = useMemo(
    () => (showDefaultPlaceholder
      ? getDefaultPhonePlaceholder()
      : getNationalPlaceholder(country.code)),
    [country.code, showDefaultPlaceholder]
  );

  const applyValidation = useCallback((nationalValue, countryCode) => {
    const hasDigits = digitsOnly(nationalValue).length > 0;
    onHasDigitsChange?.(hasDigits);

    const result = validateNationalNumber(nationalValue, countryCode);
    onValidityChange?.(result.valid);
    if (result.valid) {
      onChange?.(result.e164);
    } else if (!hasDigits) {
      onChange?.('');
    }
    return result;
  }, [onChange, onValidityChange, onHasDigitsChange]);

  const prevValueRef = useRef(value);
  useEffect(() => {
    if (value === '' && prevValueRef.current !== '') {
      setDisplay('');
      setCountry(DEFAULT_COUNTRY);
      setTouched(false);
      setShowDefaultPlaceholder(true);
      onHasDigitsChange?.(false);
      onValidityChange?.(false);
    }
    prevValueRef.current = value;
  }, [value, onValidityChange, onHasDigitsChange]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [search]);

  const validation = useMemo(
    () => validateNationalNumber(display, country.code),
    [display, country.code]
  );

  const errorMessage =
    externalError ||
    (touched && !validation.valid && digitsOnly(display).length > 0
      ? validation.error
      : '');

  useEffect(() => {
    if (open && searchRef.current) searchRef.current.focus();
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const active = listRef.current.querySelector('[data-active="true"]');
    active?.scrollIntoView({ block: 'nearest' });
  }, [highlight, open]);

  const selectCountry = (c) => {
    setCountry(c);
    setShowDefaultPlaceholder(false);
    onCountryChange?.(c);
    setOpen(false);
    setSearch('');
    setHighlight(0);

    if (display) {
      const reformatted = formatAsNational(display, c.code);
      setDisplay(reformatted);
      applyValidation(reformatted, c.code);
    } else {
      onValidityChange?.(false);
    }
  };

  const handleInputChange = (e) => {
    if (digitsOnly(e.target.value).length > 0) {
      setShowDefaultPlaceholder(false);
    }
    const formatted = formatAsNational(e.target.value, country.code);
    setDisplay(formatted);
    applyValidation(formatted, country.code);
  };

  const handleBlur = () => {
    setTouched(true);
    applyValidation(display, country.code);
  };

  const handleCountryKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen((o) => !o);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === 'Enter' && filtered[highlight]) {
      e.preventDefault();
      selectCountry(filtered[highlight]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setSearch('');
    } else if (e.key === 'Tab') {
      setOpen(false);
      setSearch('');
    }
  };

  const describedBy = errorMessage ? `${id}-error` : undefined;

  return (
    <div
      className={`inquiry-field ${errorMessage ? 'inquiry-field--error' : ''}`}
      id="phone-field"
    >
      <label className="inquiry-label" htmlFor={id}>
        Phone Number
      </label>
      <div
        ref={rootRef}
        className={`inquiry-phone ${open ? 'inquiry-phone--open' : ''} ${errorMessage ? 'inquiry-phone--error' : ''}`}
      >
        <button
          type="button"
          className={`inquiry-phone__country ${showDefaultPlaceholder ? 'inquiry-phone__country--placeholder' : ''}`}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-label={
            showDefaultPlaceholder
              ? getDefaultCountryPlaceholder()
              : `${country.name}, ${country.dial}. Change country`
          }
          onClick={() => setOpen((o) => !o)}
          onKeyDown={handleCountryKeyDown}
        >
          {showDefaultPlaceholder ? (
            <>
              <span className="inquiry-phone__country-label">{getDefaultCountryPlaceholder()}</span>
              <svg
                className={`inquiry-phone__chevron ${open ? 'inquiry-phone__chevron--open' : ''}`}
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </>
          ) : (
            <>
              <img
                src={flagUrl(country.code)}
                alt=""
                width={24}
                height={18}
                className="inquiry-phone__flag"
              />
              <span className="inquiry-phone__dial">{country.dial}</span>
              <svg
                className={`inquiry-phone__chevron ${open ? 'inquiry-phone__chevron--open' : ''}`}
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 1L5 5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </>
          )}
        </button>

        <div className="inquiry-phone__input-wrap">
          <input
            id={id}
            type="tel"
            className="inquiry-phone__input"
            placeholder={placeholder}
            value={display}
            onChange={handleInputChange}
            onBlur={handleBlur}
            autoComplete="tel-national"
            inputMode="tel"
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={describedBy}
          />
        </div>

        <div
          className={`inquiry-phone__dropdown ${open ? 'inquiry-phone__dropdown--open' : ''}`}
          role="listbox"
          aria-label="Select country"
          hidden={!open}
        >
          <div className="inquiry-phone__search-wrap">
            <svg
              className="inquiry-phone__search-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M20 20L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              ref={searchRef}
              type="search"
              className="inquiry-phone__search"
              placeholder="Search countries"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setHighlight(0);
              }}
              onKeyDown={handleSearchKeyDown}
              aria-label="Search countries"
              role="combobox"
              aria-expanded={open}
              aria-controls={`${id}-country-list`}
            />
          </div>
          <ul id={`${id}-country-list`} className="inquiry-phone__list" ref={listRef}>
            {filtered.length === 0 ? (
              <li className="inquiry-phone__empty">No countries found</li>
            ) : (
              filtered.map((c, i) => (
                <li key={c.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={country.code === c.code}
                    data-active={i === highlight ? 'true' : 'false'}
                    className={`inquiry-phone__option ${i === highlight ? 'inquiry-phone__option--active' : ''} ${country.code === c.code ? 'inquiry-phone__option--selected' : ''}`}
                    onClick={() => selectCountry(c)}
                    onMouseEnter={() => setHighlight(i)}
                  >
                    <img
                      src={flagUrl(c.code)}
                      alt=""
                      width={24}
                      height={18}
                      className="inquiry-phone__flag"
                    />
                    <span className="inquiry-phone__name">{c.name}</span>
                    <span className="inquiry-phone__code">{c.dial}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
      {errorMessage && (
        <p id={`${id}-error`} className="inquiry-error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
