export function initFaqAccordion(): void {
  const triggers = document.querySelectorAll<HTMLButtonElement>('[data-faq-toggle]');
  if (triggers.length === 0) {
    return;
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      if (!targetId) return;

      const panel = document.getElementById(targetId);
      if (!panel) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });
}
