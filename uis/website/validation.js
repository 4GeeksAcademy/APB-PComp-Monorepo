(() => {
  'use strict';

  const translations = {
    es: {
      eyebrow: 'Solicitud comercial', title: 'Solicita información', intro: 'Completa el formulario en tres pasos. La información se valida localmente y no se transmite en esta versión.',
      step1Short: 'Empresa', step2Short: 'Operación', step3Short: 'Necesidades',
      step1Title: 'Información de la empresa y contacto', companyLabel: 'Nombre de la empresa *', contactLabel: 'Persona de contacto *', emailLabel: 'Correo electrónico corporativo *', phoneLabel: 'Teléfono *', websiteLabel: 'Sitio web',
      step2Title: 'Operación logística', countryLabel: 'País de operación principal *', productLabel: 'Tipo de producto *', volumeLabel: 'Volumen mensual estimado de envíos *', selectOption: 'Selecciona una opción', countryUS: 'Estados Unidos', countryES: 'España', countryBoth: 'Ambos', countryOther: 'Otro',
      productFashion: 'Moda', productElectronics: 'Electrónica', productCosmetics: 'Cosmética', productFood: 'Alimentación', productOther: 'Otro', volumeUnknown: 'No estoy seguro', threeplLabel: '¿Actualmente trabaja con otro 3PL? *', yes: 'Sí', no: 'No', evaluating: 'Estoy evaluando opciones',
      step3Title: 'Necesidades y consentimiento', servicesLabel: 'Servicios de interés *', serviceWarehouse: 'Almacenaje', serviceMileage: 'Última milla', serviceReturns: 'Logística inversa', commentsLabel: 'Comentarios o necesidades específicas', privacyLabel: 'He leído y acepto la política de privacidad *', privacyLink: 'Leer política de privacidad',
      clear: 'Limpiar', back: 'Atrás', next: 'Siguiente', submit: 'Enviar solicitud',
      successTitle: '¡Gracias por tu interés en TrackFlow!', successBody: 'Hemos recibido tu solicitud. Nuestro equipo comercial revisará tu información y te contactará en las próximas 24-48 horas para agendar una llamada y conocer tus necesidades logísticas en detalle.', successUrgent: 'Si tienes alguna consulta urgente, escríbenos directamente a',
      volumeModalTitle: 'Volumen mensual bajo', volumeWarning: 'Para volúmenes menores a 100 envíos mensuales, nuestros servicios podrían no ser la solución más eficiente. ¿Seguro que quieres continuar?', reviewData: 'Revisar datos', continue: 'Continuar', closeVolumeAria: 'Cerrar aviso',
      privacyTitle: 'Política de privacidad', privacyText1: 'TrackFlow utiliza la información proporcionada a través de este formulario únicamente para gestionar solicitudes de información relacionadas con sus servicios logísticos.', privacyText2: 'Los datos no se enviarán ni compartirán con terceros en esta versión de demostración. Cuando exista una versión definitiva, TrackFlow indicará cómo se recopilan, usan, conservan y protegen los datos personales, así como los derechos disponibles.', privacyText3: 'Al continuar, confirmas que has leído esta política de privacidad.', close: 'Cerrar', acceptPrivacy: 'Aceptar y continuar',
      errors: {
        companyName: 'El nombre de la empresa debe tener al menos 2 caracteres',
        contactName: 'Ingresa nombre y apellido del contacto',
        email: 'Ingresa un correo electrónico corporativo válido (ejemplo: nombre@empresa.com)',
        phone: 'El teléfono debe incluir código de país (ejemplo: +1 213 555 0147)',
        website: 'Si incluye sitio web, debe ser una URL válida',
        country: 'Selecciona el país de operación principal',
        productType: 'Selecciona el tipo de producto que manejas',
        monthlyVolume: 'Selecciona el volumen mensual estimado',
        threepl: 'Indica si actualmente trabajas con otro proveedor logístico',
        services: 'Selecciona al menos un servicio de interés',
        comments: 'Los comentarios no pueden exceder los 500 caracteres',
        privacy: 'Debes aceptar la política de privacidad para continuar'
      }
    },
    en: {
      eyebrow: 'Commercial request', title: 'Request information', intro: 'Complete the form in three steps. The information is validated locally and is not transmitted in this version.',
      step1Short: 'Company', step2Short: 'Operation', step3Short: 'Needs',
      step1Title: 'Company and contact information', companyLabel: 'Company name *', contactLabel: 'Contact person *', emailLabel: 'Corporate email *', phoneLabel: 'Phone *', websiteLabel: 'Website',
      step2Title: 'Logistics operation', countryLabel: 'Main operating country *', productLabel: 'Product type *', volumeLabel: 'Estimated monthly shipments *', selectOption: 'Select an option', countryUS: 'United States', countryES: 'Spain', countryBoth: 'Both', countryOther: 'Other',
      productFashion: 'Fashion', productElectronics: 'Electronics', productCosmetics: 'Cosmetics', productFood: 'Food', productOther: 'Other', volumeUnknown: 'I am not sure', threeplLabel: 'Do you currently work with another 3PL? *', yes: 'Yes', no: 'No', evaluating: 'Evaluating options',
      step3Title: 'Needs and consent', servicesLabel: 'Services of interest *', serviceWarehouse: 'Warehousing', serviceMileage: 'Last mile', serviceReturns: 'Reverse logistics', commentsLabel: 'Comments or specific needs', privacyLabel: 'I have read and accept the privacy policy *', privacyLink: 'Read privacy policy',
      clear: 'Clear', back: 'Back', next: 'Next', submit: 'Submit request',
      successTitle: 'Thank you for your interest in TrackFlow!', successBody: 'We have received your request. Our commercial team will review your information and contact you within 24-48 hours to schedule a call and discuss your logistics needs in detail.', successUrgent: 'For an urgent inquiry, contact us directly at',
      volumeModalTitle: 'Low monthly volume', volumeWarning: 'For volumes below 100 shipments per month, our services may not be the most efficient solution. Are you sure you want to continue?', reviewData: 'Review data', continue: 'Continue', closeVolumeAria: 'Close notice',
      privacyTitle: 'Privacy policy', privacyText1: 'TrackFlow uses the information provided through this form solely to manage information requests related to its logistics services.', privacyText2: 'Data is not sent or shared with third parties in this demonstration. In a final version, TrackFlow will explain how personal data is collected, used, retained and protected, as well as available rights.', privacyText3: 'By continuing, you confirm that you have read this privacy policy.', close: 'Close', acceptPrivacy: 'Accept and continue',
      errors: {
        companyName: 'The company name must contain at least 2 characters',
        contactName: 'Enter the contact name and surname',
        email: 'Enter a valid corporate email address (example: name@company.com)',
        phone: 'The phone must include a country code (example: +1 213 555 0147)',
        website: 'If provided, the website must be a valid URL',
        country: 'Select the main operating country',
        productType: 'Select the product type',
        monthlyVolume: 'Select the estimated monthly volume',
        threepl: 'Indicate whether you currently work with another logistics provider',
        services: 'Select at least one service of interest',
        comments: 'Comments cannot exceed 500 characters',
        privacy: 'You must accept the privacy policy to continue'
      }
    }
  };

  const form = document.getElementById('application-form');
  const steps = [...document.querySelectorAll('.form-step')];
  const indicators = [...document.querySelectorAll('[data-step-indicator]')];
  const previousButton = document.getElementById('previous-step');
  const nextButton = document.getElementById('next-step');
  const submitButton = document.getElementById('submit-form');
  const clearButton = document.getElementById('clear-form');
  const comments = document.getElementById('comments');
  const commentsCount = document.getElementById('comments-count');
  const successMessage = document.getElementById('success-message');
  const volumeModal = document.getElementById('volume-modal');
  const privacyModal = document.getElementById('privacy-modal');
  let currentStep = 1;
  let volumeWarningConfirmed = false;
  let lastModalTrigger = null;

  const getLanguage = () => document.documentElement.lang === 'en' ? 'en' : 'es';

  function setLanguage(language) {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const value = translations[language][element.dataset.i18n];
      if (typeof value === 'string') element.textContent = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      const value = translations[language][element.dataset.i18nAria];
      if (typeof value === 'string') element.setAttribute('aria-label', value);
    });
    ['es', 'en'].forEach((code) => {
      const button = document.getElementById(`lang-${code}`);
      button.textContent = code.toUpperCase();
      const active = code === language;
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('text-orange-400', active);
      button.classList.toggle('text-white/70', !active);
    });
    document.title = language === 'es'
      ? 'Solicitar información | TrackFlow'
      : 'Request information | TrackFlow';
    document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'es'
      ? 'Solicita información a TrackFlow sobre almacenes, envíos de última milla y logística inversa. Indica el volumen, país, producto y servicios que necesita tu empresa de e-commerce.'
      : 'Request information from TrackFlow about warehouses, last-mile shipping and reverse logistics. Specify the volume, country, product and services your e-commerce company needs.');
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', language === 'es'
      ? 'Solicitar información | TrackFlow'
      : 'Request information | TrackFlow');
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', language === 'es'
      ? 'Solicita información a TrackFlow sobre almacenes, envíos de última milla y logística inversa para tu empresa de e-commerce.'
      : 'Request information from TrackFlow about warehouses, last-mile shipping and reverse logistics for your e-commerce company.');
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', language === 'es' ? 'es_ES' : 'en_US');
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', language === 'es'
      ? 'Solicitar información | TrackFlow'
      : 'Request information | TrackFlow');
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', language === 'es'
      ? 'Solicita información a TrackFlow sobre almacenes, envíos de última milla y logística inversa para tu empresa de e-commerce.'
      : 'Request information from TrackFlow about warehouses, last-mile shipping and reverse logistics for your e-commerce company.');

    const nav = document.querySelector('nav[aria-label]');
    nav?.setAttribute('aria-label', language === 'es' ? 'Navegación principal' : 'Main navigation');
    document.querySelector('[aria-label="Selector de idioma"]')?.setAttribute('aria-label', language === 'es' ? 'Selector de idioma' : 'Language selector');
    document.querySelector('[aria-label="Progreso del formulario"]')?.setAttribute('aria-label', language === 'es' ? 'Progreso del formulario' : 'Form progress');

    document.querySelector('#lang-es')?.setAttribute('aria-label', language === 'es' ? 'Ver sitio en español' : 'View site in Spanish');
    document.querySelector('#lang-en')?.setAttribute('aria-label', language === 'es' ? 'Ver sitio en inglés' : 'View site in English');
    updateCommentCount();
    localStorage.setItem('trackflow-language', language);
  }

  document.getElementById('lang-es').addEventListener('click', () => setLanguage('es'));
  document.getElementById('lang-en').addEventListener('click', () => setLanguage('en'));
  setLanguage(localStorage.getItem('trackflow-language') === 'en' ? 'en' : 'es');

  function showError(field, message) {
    const error = document.getElementById(`${field.id}-error`);
    if (!error) return;
    if (field.type === 'radio') {
      const radioError = document.getElementById('threepl-error');
      radioError.textContent = message;
      radioError.classList.remove('hidden');
      form.querySelectorAll('input[name="threepl"]').forEach((radio) => radio.setAttribute('aria-invalid', 'true'));
      return;
    }
    field.setAttribute('aria-invalid', 'true');
    field.style.setProperty('border', '2px solid #b91c1c', 'important');
    field.classList.remove('border-slate-300', 'focus:border-orange-500', 'focus:ring-orange-100');
    field.classList.add('border-red-700', 'focus:border-red-700', 'focus:ring-red-100');
    error.textContent = message;
    error.classList.remove('hidden');
  }

  function clearError(field) {
    field.removeAttribute('aria-invalid');
    field.style.removeProperty('border');
    field.classList.remove('border-red-700', 'focus:border-red-700', 'focus:ring-red-100');
    field.classList.add('border-slate-300', 'focus:border-orange-500', 'focus:ring-orange-100');
    let error;
    if (field.type === 'radio') {
      error = document.getElementById('threepl-error');
      form.querySelectorAll('input[name="threepl"]').forEach((radio) => radio.removeAttribute('aria-invalid'));
    }
    else error = document.getElementById(`${field.id}-error`);
    if (error) {
      error.textContent = '';
      error.classList.add('hidden');
    }
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\+[\d][\d\s()-]{5,}$/;
  const urlPattern = /^https?:\/\/[^\s]+$/i;

  function validateField(field) {
    const language = getLanguage();
    const errors = translations[language].errors;
    const value = field.value.trim();

    if (field.id === 'company-name') {
      if (value.length < 2) { showError(field, errors.companyName); return false; }
    }
    if (field.id === 'contact-name') {
      const words = value.split(/\s+/).filter(Boolean);
      if (words.length < 2) { showError(field, errors.contactName); return false; }
    }
    if (field.id === 'email') {
      if (!emailPattern.test(value)) { showError(field, errors.email); return false; }
    }
    if (field.id === 'phone') {
      if (!phonePattern.test(value)) { showError(field, errors.phone); return false; }
    }
    if (field.id === 'website') {
      if (value && !urlPattern.test(value)) { showError(field, errors.website); return false; }
    }
    if (field.id === 'country') {
      if (!value) { showError(field, errors.country); return false; }
    }
    if (field.id === 'product-type') {
      if (!value) { showError(field, errors.productType); return false; }
    }
    if (field.id === 'monthly-volume') {
      if (!value) { showError(field, errors.monthlyVolume); return false; }
    }
    if (field.id === 'comments') {
      if (value.length > 500) { showError(field, `${errors.comments} (${500 - value.length})`); return false; }
    }
    if (field.type === 'radio' && field.name === 'threepl') {
      if (!form.querySelector('input[name="threepl"]:checked')) { showError(field, errors.threepl); return false; }
      clearError(field);
    }
    if (field.type === 'checkbox' && field.name === 'services') {
      if (!form.querySelector('input[name="services"]:checked')) {
        const error = document.getElementById('services-error');
        error.textContent = errors.services;
        error.classList.remove('hidden');
        form.querySelectorAll('input[name="services"]').forEach((checkbox) => checkbox.setAttribute('aria-invalid', 'true'));
        return false;
      }
      document.getElementById('services-error').classList.add('hidden');
      form.querySelectorAll('input[name="services"]').forEach((checkbox) => checkbox.removeAttribute('aria-invalid'));
    }
    if (field.id === 'privacy') {
      if (!field.checked) { showError(field, errors.privacy); return false; }
    }

    clearError(field);
    if (field.name === 'services') document.getElementById('services-error').classList.add('hidden');
    if (field.name === 'threepl') document.getElementById('threepl-error').classList.add('hidden');
    return true;
  }

  function validateStep(step) {
    const stepElement = document.querySelector(`[data-step="${step}"]`);
    const fields = [...stepElement.querySelectorAll('input, select, textarea')];
    let valid = true;

    if (step === 1) {
      ['company-name', 'contact-name', 'email', 'phone', 'website'].forEach((id) => {
        const field = document.getElementById(id);
        if (!validateField(field)) valid = false;
      });
    } else if (step === 2) {
      ['country', 'product-type', 'monthly-volume'].forEach((id) => {
        const field = document.getElementById(id);
        if (!validateField(field)) valid = false;
      });
      const threepl = form.querySelector('input[name="threepl"]:checked');
      if (!threepl) {
        const threeplError = document.getElementById('threepl-error');
        threeplError.textContent = translations[getLanguage()].errors.threepl;
        threeplError.classList.remove('hidden');
        form.querySelectorAll('input[name="threepl"]').forEach((radio) => radio.setAttribute('aria-invalid', 'true'));
        valid = false;
      } else {
        document.getElementById('threepl-error').classList.add('hidden');
        form.querySelectorAll('input[name="threepl"]').forEach((radio) => radio.removeAttribute('aria-invalid'));
      }
    } else if (step === 3) {
      const anyService = form.querySelector('input[name="services"]:checked');
      if (!anyService) {
        const error = document.getElementById('services-error');
        error.textContent = translations[getLanguage()].errors.services;
        error.classList.remove('hidden');
        form.querySelectorAll('input[name="services"]').forEach((checkbox) => checkbox.setAttribute('aria-invalid', 'true'));
        valid = false;
      } else {
        document.getElementById('services-error').classList.add('hidden');
        form.querySelectorAll('input[name="services"]').forEach((checkbox) => checkbox.removeAttribute('aria-invalid'));
      }

      if (!validateField(comments)) valid = false;
      if (!validateField(document.getElementById('privacy'))) valid = false;
    }

    if (!valid) {
      const firstInvalid = stepElement.querySelector('[aria-invalid="true"], input[name="threepl"]:invalid, input[name="services"]:invalid');
      if (firstInvalid) firstInvalid.focus();
    }
    return valid;
  }

  function showStep(step) {
    currentStep = step;
    steps.forEach((element) => element.classList.toggle('hidden', Number(element.dataset.step) !== step));
    indicators.forEach((indicator) => {
      const active = Number(indicator.dataset.stepIndicator) === step;
      indicator.className = `step-indicator border-t-4 pt-3 ${active ? 'border-orange-500' : 'border-slate-300'}`;
      const number = indicator.querySelector('span:first-child');
      const label = indicator.querySelector('span:last-child');
      number.className = `block text-xs font-black ${active ? 'text-orange-600' : 'text-slate-400'}`;
      label.className = `mt-1 block text-sm font-bold ${active ? '' : 'text-slate-500'}`;
    });
    previousButton.classList.toggle('hidden', step === 1);
    nextButton.classList.toggle('hidden', step === 3);
    submitButton.classList.toggle('hidden', step !== 3);
  }

  nextButton.addEventListener('click', () => {
    if (validateStep(currentStep) && currentStep < 3) showStep(currentStep + 1);
  });

  previousButton.addEventListener('click', () => {
    if (currentStep > 1) showStep(currentStep - 1);
  });

  form.querySelectorAll('input, select, textarea').forEach((field) => {
    const eventName = field.tagName === 'SELECT' || field.type === 'checkbox' || field.type === 'radio' ? 'change' : 'input';
    field.addEventListener(eventName, () => {
      validateField(field);

      if (field.id === 'monthly-volume') {
        if (field.value === '0-100') {
          openModal(volumeModal, field);
        } else {
          volumeWarningConfirmed = false;
        }
      }

      if (field.id === 'product-type') {
        const volume = document.getElementById('monthly-volume');
        if (field.value && volume.value === '0-100') {
          openModal(volumeModal, field);
        }
      }
    });
    if (eventName === 'input') field.addEventListener('blur', () => validateField(field));
  });

  function updateCommentCount() {
    const remaining = 500 - comments.value.length;
    commentsCount.textContent = getLanguage() === 'es' ? `${remaining} restantes` : `${remaining} remaining`;
  }

  comments.addEventListener('input', updateCommentCount);
  updateCommentCount();

  function openModal(modal, trigger) {
    lastModalTrigger = trigger;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    const focusTarget = modal.querySelector('button');
    window.setTimeout(() => focusTarget?.focus(), 0);
  }

  function closeModal(modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    if (lastModalTrigger) lastModalTrigger.focus();
  }

  document.getElementById('open-privacy').addEventListener('click', (event) => openModal(privacyModal, event.currentTarget));
  document.getElementById('close-privacy').addEventListener('click', () => closeModal(privacyModal));
  document.getElementById('accept-privacy').addEventListener('click', () => {
    document.getElementById('privacy').checked = true;
    validateField(document.getElementById('privacy'));
    closeModal(privacyModal);
  });

  document.getElementById('close-volume-modal').addEventListener('click', () => closeModal(volumeModal));
  document.getElementById('volume-review').addEventListener('click', () => closeModal(volumeModal));
  document.getElementById('volume-continue').addEventListener('click', () => {
    volumeWarningConfirmed = true;
    closeModal(volumeModal);
  });

  document.addEventListener('keydown', (event) => {
    const activeModal = !volumeModal.classList.contains('hidden')
      ? volumeModal
      : !privacyModal.classList.contains('hidden')
        ? privacyModal
        : null;

    if (!activeModal) return;

    if (event.key === 'Escape') {
      closeModal(activeModal);
      return;
    }

    if (event.key === 'Tab') {
      const focusable = [...activeModal.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        .filter((element) => !element.closest('[hidden]') && element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  clearButton.addEventListener('click', () => {
    form.reset();
    volumeWarningConfirmed = false;
    document.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute('aria-invalid'));
    document.querySelectorAll('[role="alert"]').forEach((error) => {
      error.textContent = '';
      error.classList.add('hidden');
    });
    successMessage.classList.add('hidden');
    form.classList.remove('hidden');
    showStep(1);
    updateCommentCount();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) {
      if (!validateStep(1)) showStep(1);
      else if (!validateStep(2)) showStep(2);
      else showStep(3);
      return;
    }

    const volume = document.getElementById('monthly-volume').value;
    if (volume === '0-100' && !volumeWarningConfirmed) {
      openModal(volumeModal, document.getElementById('monthly-volume'));
      return;
    }

    form.classList.add('hidden');
    successMessage.classList.remove('hidden');
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  showStep(1);
})();
