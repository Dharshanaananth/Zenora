import { useState } from 'react';
import PhoneNumberInput from './PhoneNumberInput';
import InquirySuccessModal from './InquirySuccessModal';
import { scrollToFirstError, validateInquiryForm } from '../utils/formValidation';
import './ProjectInquiryForm.css';

const SERVICES = [
  { value: 'brown-printed-boxes', label: 'Brown & Printed Boxes' },
  { value: 'corrugation-buffers', label: 'Corrugation & Buffers' },
  { value: 'custom-packaging', label: 'Custom Packaging Design' },
  { value: 'storage', label: 'Storage & Warehouse Solutions' },
  { value: 'export', label: 'Export Packaging' },
  { value: 'sustainable', label: 'Eco-Friendly Packaging' },
];

const initialForm = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="inquiry-error" role="alert">
      {message}
    </p>
  );
}

export default function ProjectInquiryForm() {
  const [form, setForm] = useState(initialForm);
  const [phoneValid, setPhoneValid] = useState(false);
  const [phoneHasDigits, setPhoneHasDigits] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [phoneResetKey, setPhoneResetKey] = useState(0);

  const phoneState = { phoneValid, phoneHasDigits };

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setErrors({});
    setPhoneValid(false);
    setPhoneHasDigits(false);
    setPhoneResetKey((k) => k + 1);
    setStatus('idle');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { valid, errors: nextErrors } = validateInquiryForm(form, phoneState);
    setErrors(nextErrors);

    if (!valid) {
      scrollToFirstError(nextErrors);
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      resetForm();
      setShowSuccessModal(true);
    }, 1500);
  };

  const handleCloseModal = () => setShowSuccessModal(false);

  const handleSubmitAnother = () => {
    setShowSuccessModal(false);
    resetForm();
    document.getElementById('full-name')?.focus();
  };

  const isSubmitting = status === 'submitting';

  return (
    <>
      <article className="inquiry-form" aria-labelledby="inquiry-title">
        <header className="inquiry-form__header">
          <div className="inquiry-form__accent" aria-hidden="true" />
          <div className="inquiry-form__header-text">
            <h2 id="inquiry-title" className="inquiry-form__title">
              Project Inquiry
            </h2>
            <p className="inquiry-form__subtitle">
              Fill out the form below and an industrial specialist will contact you within 24 hours.
            </p>
          </div>
        </header>

        <form className="inquiry-form__body" onSubmit={handleSubmit} noValidate>
          <div className="inquiry-form__grid">
            <div className={`inquiry-field ${errors.fullName ? 'inquiry-field--error' : ''}`}>
              <label className="inquiry-label" htmlFor="full-name">
                Full Name
              </label>
              <input
                id="full-name"
                type="text"
                className="inquiry-input"
                placeholder="Full name"
                value={form.fullName}
                onChange={(e) => setField('fullName', e.target.value)}
                autoComplete="name"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'full-name-error' : undefined}
              />
              <FieldError id="full-name-error" message={errors.fullName} />
            </div>

            <div className={`inquiry-field ${errors.company ? 'inquiry-field--error' : ''}`}>
              <label className="inquiry-label" htmlFor="company">
                Company Name
              </label>
              <input
                id="company"
                type="text"
                className="inquiry-input"
                placeholder="Industrial Corp"
                value={form.company}
                onChange={(e) => setField('company', e.target.value)}
                autoComplete="organization"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? 'company-error' : undefined}
              />
              <FieldError id="company-error" message={errors.company} />
            </div>

            <div className={`inquiry-field ${errors.email ? 'inquiry-field--error' : ''}`}>
              <label className="inquiry-label" htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                className="inquiry-input"
                placeholder="name@company.com"
                value={form.email}
                onChange={(e) => setField('email', e.target.value)}
                autoComplete="email"
                required
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              <FieldError id="email-error" message={errors.email} />
            </div>

            <PhoneNumberInput
              key={phoneResetKey}
              id="phone"
              value={form.phone}
              onChange={(e164) => setField('phone', e164)}
              onValidityChange={setPhoneValid}
              onHasDigitsChange={setPhoneHasDigits}
              error={errors.phone}
            />
          </div>

          <div className={`inquiry-field inquiry-field--full ${errors.service ? 'inquiry-field--error' : ''}`}>
            <label className="inquiry-label" htmlFor="service">
              Service Required
            </label>
            <div className="inquiry-select-wrap">
              <select
                id="service"
                className={`inquiry-select ${!form.service ? 'inquiry-select--placeholder' : ''}`}
                value={form.service}
                onChange={(e) => setField('service', e.target.value)}
                required
                aria-required="true"
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? 'service-error' : undefined}
              >
                <option value="">Select a service</option>
                {SERVICES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <svg
                className="inquiry-select__chevron"
                width="14"
                height="8"
                viewBox="0 0 14 8"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 1.5L7 6.5L13 1.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <FieldError id="service-error" message={errors.service} />
          </div>

          <div className={`inquiry-field inquiry-field--full ${errors.message ? 'inquiry-field--error' : ''}`}>
            <label className="inquiry-label" htmlFor="message">
              Project Details
            </label>
            <textarea
              id="message"
              className="inquiry-textarea"
              placeholder="Describe your technical requirements..."
              value={form.message}
              onChange={(e) => setField('message', e.target.value)}
              rows={5}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            <FieldError id="message-error" message={errors.message} />
          </div>

          <div className="inquiry-form__actions">
            <button
              type="submit"
              className="inquiry-submit"
              disabled={isSubmitting}
              aria-disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="inquiry-submit__spinner" aria-hidden="true" />
                  Submitting...
                </>
              ) : (
                <>
                  Send Inquiry
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12H19M19 12L13 6M19 12L13 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </>
              )}
            </button>
          </div>
        </form>
      </article>

      <InquirySuccessModal
        open={showSuccessModal}
        onClose={handleCloseModal}
        onSubmitAnother={handleSubmitAnother}
      />
    </>
  );
}
