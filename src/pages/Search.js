import '../styles/search.css';
import { searchAll } from '../utils/search.js';
import { icon } from '../utils/dom.js';
import { escapeHtml } from '../components/ui/helpers.js';

export default {
  render() {
    return `
      <div class="search-overlay" id="searchOverlay">
        <div class="search-backdrop"></div>
        <main id="main-content" class="search-modal">
          <header class="search-header">
            <div class="search-input-wrapper">
              <span class="search-icon"><svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span>
              <input type="text" id="searchInput" class="search-input" placeholder="Search lessons, flashcards, anatomy..." autocomplete="off" autofocus>
              <button class="search-close-btn" id="searchCloseBtn">ESC</button>
            </div>
          </header>

          <div class="search-content">
            <div class="search-section">
              <h3 class="search-subtitle">Recent Searches</h3>
              <ul class="recent-searches">
                <li><span class="history-icon"><svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg></span> <a href="#">Cranial Nerves</a></li>
                <li><span class="history-icon"><svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg></span> <a href="#">Myocardial Infarction</a></li>
                <li><span class="history-icon"><svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg></span> <a href="#">Renal Physiology</a></li>
                <li><span class="history-icon"><svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg></span> <a href="#">Pharmacokinetics</a></li>
                <li><span class="history-icon"><svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg></span> <a href="#">Action Potential</a></li>
              </ul>
            </div>

            <div class="search-section">
              <h3 class="search-subtitle">Trending Topics</h3>
              <div class="trending-pills">
                <span class="pill">Cardiology</span>
                <span class="pill">Neurology</span>
                <span class="pill">Biochemistry</span>
                <span class="pill">USMLE Step 1</span>
              </div>
            </div>

            <!-- Results container (hidden by default) -->
            <div class="search-results-container" id="searchResults" style="display: none;">
              <h3 class="search-subtitle">Results</h3>
              <ul class="results-list" id="resultsList"></ul>
            </div>
          </div>
        </main>
      </div>
    `;
  },

  mount(container) {
    const input = container.querySelector('#searchInput');
    const closeBtn = container.querySelector('#searchCloseBtn');
    const backdrop = container.querySelector('.search-backdrop');
    const results = container.querySelector('#searchResults');
    const defaultSections = container.querySelectorAll('.search-section');

    const closeSearch = () => {
      // In a real app with a router, you might navigate back or just unmount
      window.history.back();
    };

    closeBtn.addEventListener('click', closeSearch);
    backdrop.addEventListener('click', closeSearch);
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSearch();
    });

    const list = container.querySelector('#resultsList');
    const heading = results.querySelector('.search-subtitle');

    const render = (query) => {
      const matches = searchAll(query);

      if (heading) {
        heading.textContent = matches.length
          ? `${matches.length} result${matches.length === 1 ? '' : 's'} for "${query}"`
          : `No results for "${query}"`;
      }

      list.innerHTML = matches.length
        ? matches
            .map(
              (m) => `
        <li class="result-item">
          <a href="${escapeHtml(m.href)}" class="result-link">
            <span class="result-icon">${icon(m.icon, 20)}</span>
            <span class="result-info">
              <span class="result-title">${escapeHtml(m.title)}</span>
              <span class="result-meta">${escapeHtml(m.type)} · ${escapeHtml(m.subtitle)}</span>
            </span>
          </a>
        </li>`
            )
            .join('')
        : `<li class="result-empty">Try a different term — search covers lessons, flashcards, anatomy, quizzes and subjects.</li>`;
    };

    input.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (val.length > 0) {
        defaultSections.forEach(s => s.style.display = 'none');
        results.style.display = 'block';
        render(val);
      } else {
        defaultSections.forEach(s => s.style.display = 'block');
        results.style.display = 'none';
      }
    });

    // Recent searches and trending pills run the same search.
    container.querySelectorAll('.recent-searches a, .trending-pills .pill').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        input.value = el.textContent.trim();
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.focus();
      });
    });

    // Focus input on load
    setTimeout(() => input.focus(), 100);
  },
  unmount() {}
};
