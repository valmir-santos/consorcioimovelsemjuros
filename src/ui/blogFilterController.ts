import {
  formatArticleCountLabel,
  getCategoryMeta,
  isValidBlogCategory,
  type BlogCategoryId,
} from '../lib/blogFilter';
import { buildWhatsAppUrl } from '../lib/simulator';

export function initBlogFilter(): void {
  const filterGroup = document.getElementById('blog-category-filters');
  if (!filterGroup) {
    return;
  }

  const buttons = Array.from(
    filterGroup.querySelectorAll<HTMLButtonElement>('button[data-category]'),
  );
  const articleEls = Array.from(
    document.querySelectorAll<HTMLElement>('[data-blog-article]'),
  );
  const clusterWrap = document.getElementById('blog-cluster-imovel');
  const countEl = document.getElementById('blog-results-count');
  const emptyEl = document.getElementById('blog-empty-state');
  const emptyTitle = document.getElementById('blog-empty-title');
  const emptyDesc = document.getElementById('blog-empty-desc');
  const emptyServiceLink = document.getElementById(
    'blog-empty-service-link',
  ) as HTMLAnchorElement | null;
  const emptyWaLink = document.getElementById(
    'blog-empty-wa-link',
  ) as HTMLAnchorElement | null;

  if (buttons.length === 0) {
    return;
  }

  const applyCategory = (category: BlogCategoryId): void => {
    buttons.forEach((btn) => {
      const isSelected = btn.dataset.category === category;
      btn.setAttribute('aria-pressed', String(isSelected));
      if (isSelected) {
        btn.classList.add('bg-[#1A3560]', 'text-white', 'border-[#1A3560]');
        btn.classList.remove(
          'bg-white',
          'text-[#33445E]',
          'border-slate-300',
          'hover:border-[#1A3560]',
          'hover:text-[#1A3560]',
        );
      } else {
        btn.classList.remove('bg-[#1A3560]', 'text-white', 'border-[#1A3560]');
        btn.classList.add(
          'bg-white',
          'text-[#33445E]',
          'border-slate-300',
          'hover:border-[#1A3560]',
          'hover:text-[#1A3560]',
        );
      }
    });

    let visibleCount = 0;
    articleEls.forEach((el) => {
      const itemCat = el.dataset.blogCategory ?? '';
      const visible = category === 'todos' || itemCat === category;
      el.hidden = !visible;
      if (visible) {
        visibleCount += 1;
      }
    });

    if (clusterWrap) {
      clusterWrap.hidden = visibleCount === 0;
    }

    if (countEl) {
      countEl.textContent = formatArticleCountLabel(visibleCount, category);
    }

    if (emptyEl) {
      if (visibleCount === 0) {
        const meta = getCategoryMeta(category);
        if (emptyTitle && meta.emptyTitle) {
          emptyTitle.textContent = meta.emptyTitle;
        }
        if (emptyDesc && meta.emptyDescription) {
          emptyDesc.textContent = meta.emptyDescription;
        }
        if (emptyServiceLink && meta.serviceUrl && meta.serviceLabel) {
          emptyServiceLink.href = meta.serviceUrl;
          emptyServiceLink.textContent = meta.serviceLabel;
        }
        if (emptyWaLink && meta.whatsappText) {
          emptyWaLink.href = buildWhatsAppUrl(meta.whatsappText);
        }
        emptyEl.hidden = false;
      } else {
        emptyEl.hidden = true;
      }
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const raw = btn.dataset.category ?? 'todos';
      const next: BlogCategoryId = isValidBlogCategory(raw) ? raw : 'todos';
      applyCategory(next);
    });
  });

  // Respect optional ?categoria=... query string if present
  const params = new URLSearchParams(window.location.search);
  const initialParam = params.get('categoria') ?? 'todos';
  applyCategory(isValidBlogCategory(initialParam) ? initialParam : 'todos');
}
