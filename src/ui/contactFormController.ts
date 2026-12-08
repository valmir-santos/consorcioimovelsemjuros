import {
  buildProposalWhatsAppUrl,
  formatBrazilianPhone,
  validateProposalForm,
} from '../lib/contactForm';

export function initContactForm(): void {
  const form = document.getElementById('proposta-form') as HTMLFormElement | null;
  if (!form) {
    return;
  }

  const nameInput = document.getElementById('proposta-nome') as HTMLInputElement | null;
  const phoneInput = document.getElementById('proposta-telefone') as HTMLInputElement | null;
  const serviceSelect = document.getElementById('proposta-servico') as HTMLSelectElement | null;
  const notesInput = document.getElementById('proposta-obs') as HTMLTextAreaElement | null;
  const optInInput = document.getElementById('proposta-optin') as HTMLInputElement | null;

  const nameError = document.getElementById('proposta-nome-erro');
  const phoneError = document.getElementById('proposta-telefone-erro');
  const serviceError = document.getElementById('proposta-servico-erro');
  const optInError = document.getElementById('proposta-optin-erro');

  const successPanel = document.getElementById('proposta-sucesso');
  const summaryText = document.getElementById('proposta-resumo');
  const waContinueLink = document.getElementById(
    'proposta-whatsapp-continuar',
  ) as HTMLAnchorElement | null;
  const resetBtn = document.getElementById('proposta-nova-solicitacao');

  if (!nameInput || !phoneInput || !serviceSelect || !successPanel) {
    return;
  }

  const setFieldError = (
    input: HTMLElement,
    errorEl: HTMLElement | null,
    message?: string,
  ) => {
    if (!errorEl) return;
    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    } else {
      errorEl.textContent = '';
      errorEl.hidden = true;
      input.removeAttribute('aria-invalid');
    }
  };

  phoneInput.addEventListener('blur', () => {
    const formatted = formatBrazilianPhone(phoneInput.value);
    if (formatted) {
      phoneInput.value = formatted;
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const result = validateProposalForm({
      name: nameInput.value,
      phone: phoneInput.value,
      service: serviceSelect.value,
      notes: notesInput?.value ?? '',
      optIn: optInInput ? optInInput.checked : false,
    });

    setFieldError(nameInput, nameError, result.errors.name);
    setFieldError(phoneInput, phoneError, result.errors.phone);
    setFieldError(serviceSelect, serviceError, result.errors.service);
    if (optInInput) {
      setFieldError(optInInput, optInError, result.errors.optIn);
    }

    if (!result.valid || !result.sanitized) {
      if (result.errors.name) {
        nameInput.focus();
      } else if (result.errors.phone) {
        phoneInput.focus();
      } else if (result.errors.service) {
        serviceSelect.focus();
      } else if (result.errors.optIn && optInInput) {
        optInInput.focus();
      }
      return;
    }

    const { sanitized } = result;
    const whatsappHref = buildProposalWhatsAppUrl(sanitized);

    if (summaryText) {
      summaryText.textContent = `Solicitação preparada para ${sanitized.name}, telefone ${sanitized.phoneFormatted} — ${sanitized.service}. Caso o WhatsApp não tenha aberto automaticamente, clique abaixo para iniciar a conversa.`;
    }
    if (waContinueLink) {
      waContinueLink.href = whatsappHref;
    }

    window.open(whatsappHref, '_blank', 'noopener,noreferrer');

    form.hidden = true;
    successPanel.hidden = false;
    successPanel.focus();
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    setFieldError(nameInput, nameError);
    setFieldError(phoneInput, phoneError);
    setFieldError(serviceSelect, serviceError);
    successPanel.hidden = true;
    form.hidden = false;
    nameInput.focus();
  });
}
