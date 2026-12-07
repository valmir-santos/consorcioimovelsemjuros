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
  const upcomingEls = Array.from(
    document.querySelectorAll<HTMLElement>('[data-blog-upcoming]'),
  );
  const clusterWrap = document.getElementById('blog-cluster-imovel');
  const clusterKicker = document.getElementById('blog-cluster-kicker');
  const clusterTitle = document.getElementById('h2-cluster-imovel');
  const clusterServiceLink = document.getElementById(
    'blog-cluster-service-link',
  ) as HTMLAnchorElement | null;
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
        btn.classList.add('bg-[#165B3D]', 'text-white', 'border-[#165B3D]');
        btn.classList.remove(
          'bg-white',
          'text-[#3D4045]',
          'border-[#DBD5C9]',
          'hover:border-[#141619]',
          'hover:text-[#141619]',
        );
      } else {
        btn.classList.remove('bg-[#165B3D]', 'text-white', 'border-[#165B3D]');
        btn.classList.add(
          'bg-white',
          'text-[#3D4045]',
          'border-[#DBD5C9]',
          'hover:border-[#141619]',
          'hover:text-[#141619]',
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

    upcomingEls.forEach((el) => {
      const upCat = el.dataset.blogUpcoming ?? '';
      el.hidden = !(category === 'todos' || upCat === category);
    });

    const clusterHeaders: Record<
      BlogCategoryId,
      { kicker: string; title: string; href: string; linkText: string }
    > = {
      todos: {
        kicker: 'Todos os guias · Imóvel, Automóvel e Máquinas PJ',
        title: 'Todos os guias publicados no blog',
        href: '/simulador/',
        linkText: 'Abrir simulador de consórcio →',
      },
      imovel: {
        kicker: 'Guias · Consórcio de Imóvel',
        title: 'Consórcio de Imóvel — Guia completo e casos difíceis',
        href: '/consorcio-de-imovel/',
        linkText: 'Ir para a página de Consórcio de Imóvel →',
      },
      automovel: {
        kicker: 'Guias · Consórcio de Automóvel',
        title: 'Consórcio de Automóvel — Guias e estratégias de lance',
        href: '/consorcio-de-automovel/',
        linkText: 'Ir para a página de Consórcio de Automóvel →',
      },
      maquinas: {
        kicker: 'Guias PJ · Máquinas Pesadas',
        title: 'Consórcio de Máquinas Pesadas — Frotas e linha amarela',
        href: '/consorcio-de-maquinas-pesadas/',
        linkText: 'Ir para a página de Máquinas Pesadas PJ →',
      },
      'como-funciona': {
        kicker: 'Regras gerais · BACEN',
        title: 'Como funciona o consórcio',
        href: '/como-funciona/',
        linkText: 'Ir para Como Funciona →',
      },
    };

    const headerMeta = clusterHeaders[category];
    if (clusterKicker) clusterKicker.textContent = headerMeta.kicker;
    if (clusterTitle) clusterTitle.textContent = headerMeta.title;
    if (clusterServiceLink) {
      clusterServiceLink.href = headerMeta.href;
      clusterServiceLink.textContent = headerMeta.linkText;
    }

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
