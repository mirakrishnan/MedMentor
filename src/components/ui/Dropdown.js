/* ============================================
   Dropdown — trigger + menu with keyboard nav
   ============================================ */

import { icon } from '../../utils/dom.js';
import { attrs, classes, escapeHtml, nextId } from './helpers.js';

/**
 * Markup for a dropdown. Call `mountDropdowns()` once the markup is in the DOM.
 *
 * @param {object} options
 * @param {string} options.trigger   Raw HTML for the trigger's contents.
 * @param {Array<{label?:string, value?:string, href?:string, iconName?:string, danger?:boolean, disabled?:boolean, separator?:boolean, heading?:string}>} options.items
 * @param {boolean} [options.alignRight]
 * @param {string} [options.triggerClass='btn btn--secondary btn--sm']
 * @param {string} [options.ariaLabel='Open menu']
 * @returns {string} HTML
 */
export function Dropdown({
  trigger = '',
  items = [],
  alignRight = false,
  triggerClass = 'btn btn--secondary btn--sm',
  ariaLabel = 'Open menu',
  className = '',
} = {}) {
  const menuId = nextId('dropdown-menu');
  const triggerId = nextId('dropdown-trigger');

  const renderItem = (item) => {
    if (item.separator) return '<div class="dropdown__separator" role="separator"></div>';
    if (item.heading) return `<div class="dropdown__label">${escapeHtml(item.heading)}</div>`;

    const content = `${item.iconName ? icon(item.iconName, 16) : ''}<span>${escapeHtml(
      item.label || ''
    )}</span>`;

    const shared = attrs({
      class: classes('dropdown__item', item.danger && 'dropdown__item--danger'),
      role: 'menuitem',
      tabindex: '-1',
      'data-value': item.value,
      'aria-disabled': item.disabled ? 'true' : undefined,
    });

    return item.href
      ? `<a ${shared} href="${escapeHtml(item.href)}">${content}</a>`
      : `<button type="button" ${shared}>${content}</button>`;
  };

  return `
    <div class="${classes('dropdown', className)}" data-dropdown>
      <button type="button"
              id="${triggerId}"
              class="${escapeHtml(triggerClass)}"
              aria-haspopup="menu"
              aria-expanded="false"
              aria-controls="${menuId}"
              aria-label="${escapeHtml(ariaLabel)}"
              data-dropdown-trigger>${trigger}</button>
      <div class="${classes('dropdown__menu', alignRight && 'dropdown__menu--right')}"
           id="${menuId}"
           role="menu"
           aria-labelledby="${triggerId}"
           data-dropdown-menu
           hidden>
        ${items.map(renderItem).join('')}
      </div>
    </div>
  `;
}

/**
 * Wire up every dropdown inside `root`: click to toggle, Escape/outside-click to
 * close, arrow keys to move between items.
 *
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup
 */
export function mountDropdowns(root = document) {
  const dropdowns = [...root.querySelectorAll('[data-dropdown]')];
  if (!dropdowns.length) return () => {};

  const close = (dd) => {
    const trigger = dd.querySelector('[data-dropdown-trigger]');
    const menu = dd.querySelector('[data-dropdown-menu]');
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    trigger?.setAttribute('aria-expanded', 'false');
  };

  const closeAll = (except) => dropdowns.forEach((dd) => dd !== except && close(dd));

  const onDocClick = (e) => {
    if (!e.target.closest('[data-dropdown]')) closeAll();
  };

  const onDocKeydown = (e) => {
    if (e.key === 'Escape') {
      const open = dropdowns.find((dd) => !dd.querySelector('[data-dropdown-menu]')?.hidden);
      if (open) {
        close(open);
        open.querySelector('[data-dropdown-trigger]')?.focus();
      }
    }
  };

  const perDropdownCleanups = dropdowns.map((dd) => {
    const trigger = dd.querySelector('[data-dropdown-trigger]');
    const menu = dd.querySelector('[data-dropdown-menu]');
    if (!trigger || !menu) return () => {};

    const onTriggerClick = (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      closeAll(dd);
      menu.hidden = !willOpen;
      trigger.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) menu.querySelector('.dropdown__item')?.focus();
    };

    const onMenuKeydown = (e) => {
      const items = [...menu.querySelectorAll('.dropdown__item:not([aria-disabled="true"])')];
      if (!items.length) return;
      const i = items.indexOf(document.activeElement);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[(i + 1) % items.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[(i - 1 + items.length) % items.length].focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        items[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        items[items.length - 1].focus();
      }
    };

    // Selecting an item dismisses the menu.
    const onMenuClick = (e) => {
      if (e.target.closest('.dropdown__item')) close(dd);
    };

    trigger.addEventListener('click', onTriggerClick);
    menu.addEventListener('keydown', onMenuKeydown);
    menu.addEventListener('click', onMenuClick);

    return () => {
      trigger.removeEventListener('click', onTriggerClick);
      menu.removeEventListener('keydown', onMenuKeydown);
      menu.removeEventListener('click', onMenuClick);
    };
  });

  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onDocKeydown);

  return () => {
    document.removeEventListener('click', onDocClick);
    document.removeEventListener('keydown', onDocKeydown);
    perDropdownCleanups.forEach((fn) => fn());
  };
}

export default Dropdown;
