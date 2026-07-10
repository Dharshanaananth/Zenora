import { useEffect, useRef } from 'react';

export default function InquirySuccessModal({ open, onClose, onSubmitAnother }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const prev = document.activeElement;
    closeRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (prev instanceof HTMLElement) prev.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="inquiry-modal" role="presentation">
      <div className="inquiry-modal__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="inquiry-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
        aria-describedby="inquiry-modal-desc"
      >
        <div className="inquiry-modal__icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12L10 17L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 id="inquiry-modal-title" className="inquiry-modal__title">
          Inquiry Submitted Successfully
        </h3>
        <p id="inquiry-modal-desc" className="inquiry-modal__message">
          Thank you for contacting us. Our team has received your inquiry and will review your
          requirements. A specialist will get in touch with you within 24 hours.
        </p>
        <div className="inquiry-modal__actions">
          <button
            ref={closeRef}
            type="button"
            className="inquiry-modal__btn inquiry-modal__btn--secondary"
            onClick={onClose}
          >
            Close
          </button>
          <button
            type="button"
            className="inquiry-modal__btn inquiry-modal__btn--primary"
            onClick={onSubmitAnother}
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    </div>
  );
}
