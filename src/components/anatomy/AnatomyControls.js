/* ============================================
   AnatomyControls — system toggles, search,
   sex toggle and zoom controls
   ============================================ */

import { icon } from '../../utils/dom.js';
import { Button } from '../ui/Button.js';
import { Toggle } from '../ui/Toggle.js';
import { escapeHtml } from '../ui/helpers.js';

/**
 * @param {object} options
 * @param {Array} options.systems
 * @param {Set<string>} options.visibleSystems
 * @param {'male'|'female'} [options.sex='male']
 * @returns {string} HTML
 */
export function AnatomyControls({ systems = [], visibleSystems = new Set(), sex = 'male' } = {}) {
  return `
    <div class="anatomy-controls" data-anatomy-controls>
      <div class="anatomy-controls__search">
        <span class="field__icon field__icon--left">${icon('search', 16)}</span>
        <input type="search"
               class="input input--with-icon-left"
               placeholder="Search structures…"
               aria-label="Search anatomical structures"
               data-structure-search />
        <ul class="anatomy-search__results" data-search-results role="listbox" hidden></ul>
      </div>

      <section class="anatomy-controls__group">
        <div class="anatomy-controls__group-head">
          <h2 class="anatomy-controls__title">Body systems</h2>
          <div class="anatomy-controls__bulk">
            <button type="button" class="link-btn" data-systems-all>All</button>
            <span aria-hidden="true">·</span>
            <button type="button" class="link-btn" data-systems-none>None</button>
          </div>
        </div>

        <ul class="system-list">
          ${systems
            .map(
              (s) => `
            <li class="system-list__item" style="--sys-color:${escapeHtml(s.color)}">
              <span class="system-list__label">
                <span class="system-list__swatch" aria-hidden="true">${icon(s.icon || 'activity', 16)}</span>
                <span>${escapeHtml(s.name)}</span>
              </span>
              ${Toggle({
                name: `system-${s.id}`,
                checked: visibleSystems.has(s.id),
                color: s.color,
                attrs: { 'data-system-toggle': s.id },
              })}
            </li>`
            )
            .join('')}
        </ul>
      </section>

      <section class="anatomy-controls__group">
        <h2 class="anatomy-controls__title">View</h2>

        <div class="segmented" role="group" aria-label="Anatomical sex">
          <button type="button"
                  class="segmented__btn${sex === 'male' ? ' segmented__btn--on' : ''}"
                  data-sex="male"
                  aria-pressed="${sex === 'male'}">Male</button>
          <button type="button"
                  class="segmented__btn${sex === 'female' ? ' segmented__btn--on' : ''}"
                  data-sex="female"
                  aria-pressed="${sex === 'female'}">Female</button>
        </div>

        <div class="anatomy-controls__zoom">
          ${Button({ iconLeft: 'minus', variant: 'secondary', size: 'sm', ariaLabel: 'Zoom out', attrs: { 'data-zoom-out': true } })}
          ${Button({ iconLeft: 'refresh-cw', variant: 'secondary', size: 'sm', ariaLabel: 'Reset view', attrs: { 'data-zoom-reset': true } })}
          ${Button({ iconLeft: 'plus', variant: 'secondary', size: 'sm', ariaLabel: 'Zoom in', attrs: { 'data-zoom-in': true } })}
        </div>
      </section>
    </div>
  `;
}

/**
 * Wire the controls.
 *
 * @param {HTMLElement} root
 * @param {object} handlers
 * @param {(systemId: string, on: boolean) => void} handlers.onToggleSystem
 * @param {(all: boolean) => void} handlers.onBulkToggle
 * @param {(sex: string) => void} handlers.onSexChange
 * @param {(factor: number) => void} handlers.onZoom
 * @param {() => void} handlers.onZoomReset
 * @param {(query: string) => Array<{id:string,name:string,system:string}>} handlers.onSearch
 * @param {(id: string) => void} handlers.onSelectResult
 * @returns {() => void} cleanup
 */
export function mountAnatomyControls(root, handlers = {}) {
  const panel = root?.querySelector('[data-anatomy-controls]');
  if (!panel) return () => {};

  const searchInput = panel.querySelector('[data-structure-search]');
  const resultsList = panel.querySelector('[data-search-results]');

  const onClick = (e) => {
    const zoomIn = e.target.closest('[data-zoom-in]');
    const zoomOut = e.target.closest('[data-zoom-out]');
    const zoomReset = e.target.closest('[data-zoom-reset]');
    const sexBtn = e.target.closest('[data-sex]');
    const all = e.target.closest('[data-systems-all]');
    const none = e.target.closest('[data-systems-none]');

    if (zoomIn) handlers.onZoom?.(1.25);
    else if (zoomOut) handlers.onZoom?.(1 / 1.25);
    else if (zoomReset) handlers.onZoomReset?.();
    else if (all) handlers.onBulkToggle?.(true);
    else if (none) handlers.onBulkToggle?.(false);
    else if (sexBtn) handlers.onSexChange?.(sexBtn.dataset.sex);
  };

  const onChange = (e) => {
    const toggle = e.target.closest('[data-system-toggle]');
    if (toggle) handlers.onToggleSystem?.(toggle.dataset.systemToggle, toggle.checked);
  };

  const renderResults = (matches) => {
    if (!resultsList) return;
    if (!matches.length) {
      resultsList.hidden = true;
      resultsList.innerHTML = '';
      return;
    }
    resultsList.innerHTML = matches
      .map(
        (m) => `<li role="option" tabindex="0" data-result="${escapeHtml(m.id)}">
          <strong>${escapeHtml(m.name)}</strong>
          <span>${escapeHtml(m.system)}</span>
        </li>`
      )
      .join('');
    resultsList.hidden = false;
  };

  const onSearchInput = () => {
    const query = searchInput.value.trim();
    renderResults(query ? handlers.onSearch?.(query) || [] : []);
  };

  const onResultActivate = (e) => {
    const item = e.target.closest('[data-result]');
    if (!item) return;
    if (e.type === 'keydown' && e.key !== 'Enter') return;
    handlers.onSelectResult?.(item.dataset.result);
    searchInput.value = '';
    renderResults([]);
  };

  panel.addEventListener('click', onClick);
  panel.addEventListener('change', onChange);
  searchInput?.addEventListener('input', onSearchInput);
  resultsList?.addEventListener('click', onResultActivate);
  resultsList?.addEventListener('keydown', onResultActivate);

  return () => {
    panel.removeEventListener('click', onClick);
    panel.removeEventListener('change', onChange);
    searchInput?.removeEventListener('input', onSearchInput);
    resultsList?.removeEventListener('click', onResultActivate);
    resultsList?.removeEventListener('keydown', onResultActivate);
  };
}

export default AnatomyControls;
