import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import './index.css';

import { initNavigation } from './ui/navigation';
import { initSimulator } from './ui/simulatorController';
import { initCoverageMap } from './ui/coverageMapController';
import { initContactForm } from './ui/contactFormController';
import { initBlogFilter } from './ui/blogFilterController';

function bootstrap(): void {
  initNavigation();
  initSimulator();
  initCoverageMap();
  initContactForm();
  initBlogFilter();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
