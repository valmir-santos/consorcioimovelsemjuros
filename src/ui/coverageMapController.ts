import {
  COVERED_STATES,
  type CoveredState,
  buildStateInquiryUrl,
} from '../lib/simulator';

export function initCoverageMap(): void {
  const buttons = Array.from(
    document.querySelectorAll<HTMLElement>('[data-state-trigger]'),
  );
  const svgStates = Array.from(
    document.querySelectorAll<SVGElement>('[data-state-shape]'),
  );

  const nameEl = document.getElementById('coverage-active-name');
  const modeEl = document.getElementById('coverage-active-mode');
  const detailEl = document.getElementById('coverage-active-detail');
  const ctaLink = document.getElementById(
    'coverage-state-cta',
  ) as HTMLAnchorElement | null;

  if (!nameEl || !detailEl || !ctaLink) {
    return;
  }

  const selectState = (code: CoveredState['code']) => {
    const state = COVERED_STATES.find((item) => item.code === code);
    if (!state) return;

    buttons.forEach((btn) => {
      const isActive = btn.dataset.stateTrigger === code;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.className = isActive
        ? 'px-3.5 py-2 text-sm font-semibold rounded-[2px] border border-[#165B3D] bg-[#165B3D] text-white whitespace-nowrap shrink-0 cursor-pointer'
        : 'px-3.5 py-2 text-sm font-medium rounded-[2px] border border-[#DBD5C9] bg-white text-[#141619] hover:border-[#141619] whitespace-nowrap shrink-0 cursor-pointer';
    });

    svgStates.forEach((shape) => {
      const isActive = shape.dataset.stateShape === code;
      shape.setAttribute('aria-pressed', String(isActive));
    });

    nameEl.textContent = `${state.name} (${state.code})`;
    if (modeEl) {
      modeEl.textContent = state.serviceMode;
    }
    detailEl.textContent = state.detail;
    ctaLink.href = buildStateInquiryUrl(state.code);
    ctaLink.textContent = `Simular para ${state.name} no WhatsApp`;
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.stateTrigger as CoveredState['code'] | undefined;
      if (code) selectState(code);
    });
  });

  svgStates.forEach((shape) => {
    const activate = () => {
      const code = shape.dataset.stateShape as CoveredState['code'] | undefined;
      if (code) selectState(code);
    };
    shape.addEventListener('click', activate);
    shape.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate();
      }
    });
  });

  selectState('SP');
}
