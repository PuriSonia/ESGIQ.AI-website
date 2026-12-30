'use strict';
(() => {
  const form = document.querySelector('#lead-form');
  const submit = form.querySelector('button[type=submit]');
  const status = document.querySelector('#form-status');
  const config = window.ESGIQ_CONFIG || {};
  const privacyFields = ['controller','contact','retention','processing'];
  const completePrivacy = privacyFields.every(k =>
    typeof config.privacy?.[k] === 'string' && config.privacy[k].trim().length > 0);
  const validId = typeof config.formspreeFormId === 'string' &&
    /^[a-zA-Z0-9]{5,64}$/.test(config.formspreeFormId);
  const ready = config.enquiriesEnabled === true && completePrivacy && validId;
  // Fail closed: do not POST to an unknown endpoint or an unconfigured site.
  submit.disabled = !ready;
  if (ready) {
    form.action = 'https://formspree.io/f/' + config.formspreeFormId;
    status.textContent = 'Your enquiry will be securely submitted through Formspree. Please do not include sensitive or confidential project information.';
  } else {
    status.textContent = 'Online enquiries are not yet available. Please check back when early-access registration opens.';
  }
  form.addEventListener('submit', (event) => {
    if (!ready || !form.reportValidity()) {
      event.preventDefault();
      return;
    }
    // Standard browser POST; Formspree handles security checks and confirmation.
    // Do not display a success message until the provider has accepted the request.
    submit.disabled = true;
    status.textContent = 'Submitting your enquiry to Formspree…';
  });
  window.addEventListener('pageshow', () => { submit.disabled = !ready; });
})();
