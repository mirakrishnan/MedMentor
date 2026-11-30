import '../styles/help.css';
import { createAppShell } from '../components/layout/AppShell.js';
import { FAQS, HELP_CATEGORIES } from '../data/faqs.js';
import { icon } from '../utils/dom.js';
import { escapeHtml } from '../components/ui/helpers.js';

function FaqItem(f) {
  return `
    <li class="faq-item" data-faq data-category="${escapeHtml(f.category)}">
      <button type="button" class="faq-item__question"
              aria-expanded="false" aria-controls="${escapeHtml(f.id)}-answer"
              id="${escapeHtml(f.id)}-button">
        <span>${escapeHtml(f.q)}</span>
        <span class="faq-item__chevron" aria-hidden="true">${icon('chevron-down', 18)}</span>
      </button>
      <div class="faq-item__answer" id="${escapeHtml(f.id)}-answer"
           role="region" aria-labelledby="${escapeHtml(f.id)}-button" hidden>
        <p>${escapeHtml(f.a)}</p>
      </div>
    </li>
  `;
}

export default {
  render() {
    const html = `
      <div class="help-page">
        <header class="help-hero">
          <h1>How can we help?</h1>
          <div class="help-search">
            <span class="help-search__icon" aria-hidden="true">${icon('search', 20)}</span>
            <label class="sr-only" for="help-search-input">Search help articles</label>
            <input type="search" id="help-search-input" data-help-search
                   placeholder="Search for help articles…" autocomplete="off">
          </div>
        </header>

        <section class="help-categories" aria-label="Help categories">
          ${HELP_CATEGORIES.map(
            (c) => `
            <button type="button" class="help-category" data-category-filter="${escapeHtml(c.id)}">
              <span class="help-category__icon" aria-hidden="true">${icon(c.icon, 22)}</span>
              <span class="help-category__title">${escapeHtml(c.title)}</span>
              <span class="help-category__blurb">${escapeHtml(c.blurb)}</span>
            </button>`
          ).join('')}
        </section>

        <section class="help-faqs">
          <div class="help-faqs__header">
            <h2>Popular questions</h2>
            <button type="button" class="btn-link" data-clear-filter hidden>Show all</button>
          </div>
          <ul class="faq-list">${FAQS.map(FaqItem).join('')}</ul>
          <p class="help-no-results" data-no-results hidden>
            No articles match that search. Try a different word, or contact support below.
          </p>
        </section>

        <section class="help-contact">
          <div>
            <h2>Still need help?</h2>
            <p>Send us the details and we'll get back to you.</p>
          </div>
          <a class="btn btn-primary" href="#/feedback">Contact support</a>
        </section>
      </div>
    `;
    return createAppShell(html, 'help');
  },

  mount(root) {
    const scope = root || document;
    const search = scope.querySelector('[data-help-search]');
    const clearBtn = scope.querySelector('[data-clear-filter]');
    const noResults = scope.querySelector('[data-no-results]');
    const items = [...scope.querySelectorAll('[data-faq]')];
    const categories = [...scope.querySelectorAll('[data-category-filter]')];
    if (!items.length) return;

    let activeCategory = null;

    const applyFilters = () => {
      const term = (search?.value || '').trim().toLowerCase();
      let visible = 0;

      items.forEach((item) => {
        const text = item.textContent.toLowerCase();
        const matchesTerm = !term || text.includes(term);
        const matchesCat = !activeCategory || item.dataset.category === activeCategory;
        const show = matchesTerm && matchesCat;
        item.hidden = !show;
        if (show) visible += 1;
      });

      if (noResults) noResults.hidden = visible > 0;
      if (clearBtn) clearBtn.hidden = !activeCategory && !term;
      categories.forEach((c) =>
        c.classList.toggle('help-category--active', c.dataset.categoryFilter === activeCategory)
      );
    };

    /** Accordion. Only one answer open at a time keeps the page scannable. */
    const onListClick = (e) => {
      const btn = e.target.closest('.faq-item__question');
      if (!btn) return;

      const expanded = btn.getAttribute('aria-expanded') === 'true';

      items.forEach((item) => {
        const q = item.querySelector('.faq-item__question');
        const a = item.querySelector('.faq-item__answer');
        q.setAttribute('aria-expanded', 'false');
        a.hidden = true;
        item.classList.remove('faq-item--open');
      });

      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        scope.querySelector(`#${CSS.escape(btn.getAttribute('aria-controls'))}`).hidden = false;
        btn.closest('.faq-item').classList.add('faq-item--open');
      }
    };

    const onCategory = (e) => {
      const btn = e.target.closest('[data-category-filter]');
      if (!btn) return;
      const id = btn.dataset.categoryFilter;
      activeCategory = activeCategory === id ? null : id;
      applyFilters();
      scope.querySelector('.help-faqs')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };

    const onClear = () => {
      activeCategory = null;
      if (search) search.value = '';
      applyFilters();
    };

    const list = scope.querySelector('.faq-list');
    list?.addEventListener('click', onListClick);
    search?.addEventListener('input', applyFilters);
    scope.querySelector('.help-categories')?.addEventListener('click', onCategory);
    clearBtn?.addEventListener('click', onClear);

    this._cleanup = () => {
      list?.removeEventListener('click', onListClick);
      search?.removeEventListener('input', applyFilters);
      scope.querySelector('.help-categories')?.removeEventListener('click', onCategory);
      clearBtn?.removeEventListener('click', onClear);
    };
  },

  unmount() {
    this._cleanup?.();
    this._cleanup = null;
  },
};
