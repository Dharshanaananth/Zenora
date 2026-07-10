import { isValidPhoneNumber } from 'libphonenumber-js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const FIELD_ORDER = ['fullName', 'company', 'email', 'phone', 'service', 'message'];

export const FIELD_IDS = {
  fullName: 'full-name',
  company: 'company',
  email: 'email',
  phone: 'phone',
  service: 'service',
  message: 'message',
};

/**
 * @param {object} form
 * @param {{ phoneValid?: boolean, phoneHasDigits?: boolean }} phoneState
 */
export function validateInquiryForm(form, phoneState = {}) {
  const { phoneValid = false, phoneHasDigits = false } = phoneState;
  const errors = {};

  const fullName = form.fullName.trim();
  if (!fullName || fullName.length < 3) {
    errors.fullName = 'Please enter your full name.';
  }

  const company = form.company.trim();
  if (!company || company.length < 5) {
    errors.company = 'Please enter your company name.';
  }

  const email = form.email.trim();
  if (!email || !EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phoneHasDigits && (!form.phone || !phoneValid || !isValidPhoneNumber(form.phone))) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!form.service) {
    errors.service = 'Please select a service.';
  }

  const message = form.message.trim();
  if (!message || message.length < 50) {
    errors.message = 'Please describe your project requirements.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function scrollToFirstError(errors) {
  const firstKey = FIELD_ORDER.find((key) => errors[key]);
  if (!firstKey) return;

  const id = FIELD_IDS[firstKey];
  const el = document.getElementById(id);
  if (!el) return;

  const field = el.closest('.inquiry-field') ?? el;
  field.scrollIntoView({ behavior: 'smooth', block: 'center' });

  if (el.focus) {
    setTimeout(() => el.focus({ preventScroll: true }), 300);
  }
}
