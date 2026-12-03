import './index.css';

import { initNavigation } from './ui/navigation';
import { initSimulator } from './ui/simulatorController';
import { initCoverageMap } from './ui/coverageMapController';
import { initContactForm } from './ui/contactFormController';
import { initBlogFilter } from './ui/blogFilterController';
import { initFaqAccordion } from './ui/faqController';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function initAnalyticsEvents(): void {
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest('a') as HTMLAnchorElement | null;
    if (!anchor || typeof window.gtag !== 'function') {
      return;
    }

    const href = anchor.getAttribute('href') ?? '';
    if (href.includes('wa.me/') || href.includes('api.whatsapp.com/')) {
      window.gtag('event', 'whatsapp_click', {
        event_category: 'lead',
        event_label: (anchor.textContent ?? '').trim() || 'WhatsApp',
        page_path: window.location.pathname,
        link_url: href,
      });
    } else if (href.startsWith('tel:')) {
      window.gtag('event', 'phone_click', {
        event_category: 'lead',
        event_label: href,
        page_path: window.location.pathname,
      });
    }
  });
}

function bootstrap(): void {
  initNavigation();
  initSimulator();
  initCoverageMap();
  initContactForm();
  initBlogFilter();
  initFaqAccordion();
  initAnalyticsEvents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
