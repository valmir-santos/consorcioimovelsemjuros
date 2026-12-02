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
