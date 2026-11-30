/* ============================================
   Tabs — ARIA tablist with roving tabindex
   ============================================ */

import { classes, escapeHtml, nextId } from './helpers.js';

/**
 * @param {object} options
 * @param {Array<{id:string, label:string, panel?:string, badge?:string}>} options.tabs
 * @param {string} [options.active]        Tab id; defaults to the first tab.
 * @param {'underline'|'pills'} [options.variant='underline']
 * @param {string} [options.ariaLabel='Tabs']
 * @returns {string} HTML
 */
export function Tabs({
  tabs = [],
  active,
  variant = 'underline',
  ariaLabel = 'Tabs',
  className = '',
} = {}) {
  if (!tabs.length) return '';
  const activeId = active || tabs[0].id;
  const group = nextId('tabs');

  const buttons = tabs
    .map((t) => {
      const selected = t.id === activeId;
      return `<button type="button"
                class="tabs__tab"
                id="${group}-tab-${escapeHtml(t.id)}"
                role="tab"
                aria-selected="${selected}"
                aria-controls="${group}-panel-${escapeHtml(t.id)}"
                tabindex="${selected ? '0' : '-1'}"
                data-tab="${escapeHtml(t.id)}">${escapeHtml(t.label)}${
                  t.badge
                    ? `<span class="badge badge--brand" style="margin-left:var(--space-2)">${escapeHtml(
                        t.badge
                      )}</span>`
                    : ''
                }</button>`;
    })
    .join('');

  const panels = tabs
    .map(
      (t) => `<div class="tabs__panel"
                id="${group}-panel-${escapeHtml(t.id)}"
                role="tabpanel"
                aria-labelledby="${group}-tab-${escapeHtml(t.id)}"
                tabindex="0"
                data-panel="${escapeHtml(t.id)}"
                ${t.id === activeId ? '' : 'hidden'}>${t.panel || ''}</div>`
    )
    .join('');

  return `
    <div class="${classes('tabs', className)}" data-tabs>
      <div class="${classes('tabs__list', variant === 'pills' && 'tabs__list--pills')}"
           role="tablist"
           aria-label="${escapeHtml(ariaLabel)}">${buttons}</div>
      ${panels}
    </div>
  `;
}

/**
 * Activate tab behaviour inside `root`.
 *
 * @param {ParentNode} [root=document]
 * @param {(id: string) => void} [onChange]
 * @returns {() => void} cleanup
 */
export function mountTabs(root = document, onChange) {
  const groups = [...root.querySelectorAll('[data-tabs]')];
  if (!groups.length) return () => {};

  const cleanups = groups.map((group) => {
    const list = group.querySelector('[role="tablist"]');
    if (!list) return () => {};

    const select = (id, { focus = false } = {}) => {
      group.querySelectorAll('[role="tab"]').forEach((tab) => {
        const on = tab.dataset.tab === id;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on && focus) tab.focus();
      });
      group.querySelectorAll('[role="tabpanel"]').forEach((panel) => {
        panel.hidden = panel.dataset.panel !== id;
      });
      onChange?.(id);
    };

    const onClick = (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab) select(tab.dataset.tab);
    };

    const onKeydown = (e) => {
      const tabs = [...group.querySelectorAll('[role="tab"]')];
      const i = tabs.indexOf(document.activeElement);
      if (i === -1) return;

      const keys = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };

      if (e.key in keys) {
        e.preventDefault();
        select(tabs[keys[e.key]].dataset.tab, { focus: true });
      }
    };

    list.addEventListener('click', onClick);
    list.addEventListener('keydown', onKeydown);

    return () => {
      list.removeEventListener('click', onClick);
      list.removeEventListener('keydown', onKeydown);
    };
  });

  return () => cleanups.forEach((fn) => fn());
}

export default Tabs;
