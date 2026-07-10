/**
 * Zenora Contact Page — Form validation, FAQ, submit handling
 */

const DEFAULT_PHONE_PLACEHOLDER = 'Phone number';

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const phoneEl = form.querySelector('#phone');
  if (phoneEl && !phoneEl.getAttribute('placeholder')) {
    phoneEl.setAttribute('placeholder', DEFAULT_PHONE_PLACEHOLDER);
  }

  const fields = {
    fullName: { el: form.querySelector('#full-name'), error: form.querySelector('#full-name-error'), validate: (v) => v.trim().length >= 2 },
    company: { el: form.querySelector('#company'), error: form.querySelector('#company-error'), validate: (v) => v.trim().length >= 2 },
    email: { el: form.querySelector('#email'), error: form.querySelector('#email-error'), validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    phone: { el: form.querySelector('#phone'), error: form.querySelector('#phone-error'), validate: (v) => v.trim().length >= 7 },
    service: { el: form.querySelector('#service'), error: form.querySelector('#service-error'), validate: (v) => v !== '' },
    message: { el: form.querySelector('#message'), error: form.querySelector('#message-error'), validate: (v) => v.trim().length >= 20 },
  };

  const validateField = (field) => {
    const value = field.el.value;
    const valid = field.validate(value);
    field.el.classList.toggle('is-invalid', !valid);
    if (field.error) {
      field.error.classList.toggle('is-visible', !valid);
    }
    return valid;
  };

  Object.values(fields).forEach((field) => {
    field.el.addEventListener('blur', () => validateField(field));
    field.el.addEventListener('input', () => {
      if (field.el.classList.contains('is-invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = Object.values(fields).map(validateField);
    if (!results.every(Boolean)) return;

    const btn = form.querySelector('#submit-btn');
    const originalHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="material-symbols-outlined animate-spin">sync</span> Sending...';

    setTimeout(() => {
      btn.innerHTML = '<span class="material-symbols-outlined">check_circle</span> Sent Successfully';
      btn.classList.add('bg-green-600', 'text-white');
      btn.classList.remove('bg-primary-container', 'text-on-primary-container');
      form.reset();

      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalHTML;
        btn.classList.remove('bg-green-600', 'text-white');
        btn.classList.add('bg-primary-container', 'text-on-primary-container');
      }, 3000);
    }, 1500);
  });
}

document.addEventListener('zenora:components-ready', initContactForm);
