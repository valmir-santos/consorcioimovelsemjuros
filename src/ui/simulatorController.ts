import {
  MODALITIES,
  type ModalityId,
  buildSimulationMessage,
  buildWhatsAppUrl,
  calculateReferenceBaseInstallment,
  formatBrl,
  formatBrlCompact,
  formatBrlWithCents,
  validateSimulationInput,
} from '../lib/simulator';

export function initSimulator(): void {
  const root = document.getElementById('simulador-form');
  if (!root) {
    return;
  }

  const tabButtons = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-sim-modality]'),
  );
  const creditSlider = document.getElementById(
    'sim-credit-range',
  ) as HTMLInputElement | null;
  const creditValueEl = document.getElementById('sim-credit-display');
  const creditMinEl = document.getElementById('sim-credit-min');
  const creditMaxEl = document.getElementById('sim-credit-max');
  const presetsContainer = document.getElementById('sim-presets');

  const monthsSlider = document.getElementById(
    'sim-months-range',
  ) as HTMLInputElement | null;
  const monthsValueEl = document.getElementById('sim-months-display');
  const monthsMinEl = document.getElementById('sim-months-min');
  const monthsMaxEl = document.getElementById('sim-months-max');

  const fgtsRow = document.getElementById('sim-fgts-row');
  const fgtsInput = document.getElementById(
    'sim-fgts-checkbox',
  ) as HTMLInputElement | null;
  const stateSelect = document.getElementById(
    'sim-state-select',
  ) as HTMLSelectElement | null;

  const baseInstallmentEl = document.getElementById('sim-base-installment');
  const termNoteEl = document.getElementById('sim-term-note');
  const previewMessageEl = document.getElementById('sim-message-preview');
  const ctaLink = document.getElementById(
    'sim-whatsapp-cta',
  ) as HTMLAnchorElement | null;
  const errorBox = document.getElementById('sim-error-box');

  if (
    !creditSlider ||
    !monthsSlider ||
    !creditValueEl ||
    !monthsValueEl ||
    !baseInstallmentEl ||
    !ctaLink
  ) {
    return;
  }

  let currentModality: ModalityId = 'imovel';
  let currentCredit = MODALITIES.imovel.defaultCredit;
  let currentMonths = MODALITIES.imovel.defaultMonths;

  const renderPresets = () => {
    if (!presetsContainer) return;
    const config = MODALITIES[currentModality];
    presetsContainer.innerHTML = '';

    config.presets.forEach((amount) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = currentCredit === amount;
      btn.textContent = formatBrlCompact(amount);
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.className = isSelected
        ? 'px-3 py-1.5 text-sm font-semibold rounded-[2px] border border-[#165B3D] bg-[#165B3D] text-white whitespace-nowrap shrink-0 tabular-nums cursor-pointer'
        : 'px-3 py-1.5 text-sm font-medium rounded-[2px] border border-[#DBD5C9] bg-white text-[#141619] hover:border-[#141619] whitespace-nowrap shrink-0 tabular-nums cursor-pointer';
      btn.addEventListener('click', () => {
        currentCredit = amount;
        creditSlider.value = String(amount);
        updateOutput();
      });
      presetsContainer.appendChild(btn);
    });
  };

  const applyModality = (modality: ModalityId) => {
    currentModality = modality;
    const config = MODALITIES[modality];
    currentCredit = config.defaultCredit;
    currentMonths = config.defaultMonths;

    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.simModality === modality;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.className = isActive
        ? 'px-4 py-2.5 text-sm font-semibold rounded-[2px] bg-[#141619] text-white whitespace-nowrap shrink-0 cursor-pointer'
        : 'px-4 py-2.5 text-sm font-medium rounded-[2px] text-[#3D4045] hover:text-[#141619] whitespace-nowrap shrink-0 cursor-pointer';
    });

    creditSlider.min = String(config.minCredit);
    creditSlider.max = String(config.maxCredit);
    creditSlider.step = String(config.stepCredit);
    creditSlider.value = String(currentCredit);

    monthsSlider.min = String(config.minMonths);
    monthsSlider.max = String(config.maxMonths);
    monthsSlider.step = String(config.stepMonths);
    monthsSlider.value = String(currentMonths);

    if (creditMinEl) creditMinEl.textContent = formatBrlCompact(config.minCredit);
    if (creditMaxEl) creditMaxEl.textContent = formatBrlCompact(config.maxCredit);
    if (monthsMinEl) monthsMinEl.textContent = `${config.minMonths} meses`;
    if (monthsMaxEl) monthsMaxEl.textContent = `${config.maxMonths} meses`;
    if (termNoteEl) termNoteEl.textContent = config.termNote;

    if (fgtsRow && fgtsInput) {
      fgtsRow.hidden = !config.supportsFgts;
      if (!config.supportsFgts) {
        fgtsInput.checked = false;
      }
    }

    updateOutput();
  };

  const updateOutput = () => {
    const validation = validateSimulationInput({
      modality: currentModality,
      creditAmount: currentCredit,
      months: currentMonths,
      useFgts: fgtsInput?.checked ?? false,
      stateCode: stateSelect?.value || undefined,
    });

    const { sanitized } = validation;
    const baseInstallment = calculateReferenceBaseInstallment(
      sanitized.creditAmount,
      sanitized.months,
    );

    creditValueEl.textContent = formatBrl(sanitized.creditAmount);
    monthsValueEl.textContent = `${sanitized.months} meses`;
    baseInstallmentEl.textContent = formatBrlWithCents(baseInstallment);

    const message = buildSimulationMessage(sanitized);
    ctaLink.href = buildWhatsAppUrl(message);

    if (previewMessageEl) {
      previewMessageEl.textContent = `"${message}"`;
    }

    if (errorBox) {
      if (validation.errors.length > 0) {
        errorBox.textContent = validation.errors.join(' ');
        errorBox.hidden = false;
      } else {
        errorBox.textContent = '';
        errorBox.hidden = true;
      }
    }

    renderPresets();
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.simModality as ModalityId | undefined;
      if (next && MODALITIES[next]) {
        applyModality(next);
      }
    });
  });

  creditSlider.addEventListener('input', () => {
    currentCredit = Number(creditSlider.value);
    updateOutput();
  });

  monthsSlider.addEventListener('input', () => {
    currentMonths = Number(monthsSlider.value);
    updateOutput();
  });

  fgtsInput?.addEventListener('change', updateOutput);
  stateSelect?.addEventListener('change', updateOutput);

  applyModality('imovel');
}
