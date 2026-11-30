/* ============================================
   StructurePanel — detail for the selected
   anatomical structure
   ============================================ */

import { icon } from '../../utils/dom.js';
import { Badge } from '../ui/Badge.js';
import { Button } from '../ui/Button.js';
import { escapeHtml } from '../ui/helpers.js';

/**
 * @param {object} options
 * @param {object|null} options.structure  Record from data/anatomy.js.
 * @param {object} [options.system]        Its system record (for name + colour).
 * @param {number} [options.relatedCards]  Flashcards tagged to this structure.
 * @returns {string} HTML
 */
export function StructurePanel({ structure, system, relatedCards = 0 } = {}) {
  if (!structure) {
    return `
      <aside class="structure-panel structure-panel--empty" data-structure-panel aria-live="polite">
        <div class="empty-state">
          <span class="empty-state__icon">${icon('stethoscope', 26)}</span>
          <p class="empty-state__title">Select a structure</p>
          <p class="empty-state__message">
            Toggle a body system, then click any highlighted structure to read its
            function, clinical significance and exam tips.
          </p>
        </div>
      </aside>
    `;
  }

  const {
    name,
    description,
    function: fn,
    clinicalSignificance,
    diseases = [],
    mcatTip,
  } = structure;

  return `
    <aside class="structure-panel" data-structure-panel aria-live="polite"
           style="--sys-color:${escapeHtml(system?.color || 'var(--color-teal-600)')}">
      <header class="structure-panel__head">
        <div>
          <h2 class="structure-panel__title">${escapeHtml(name)}</h2>
          ${
            system
              ? `<span class="structure-panel__system">${icon(system.icon || 'activity', 14)}${escapeHtml(
                  system.name
                )} system</span>`
              : ''
          }
        </div>
        <button type="button" class="structure-panel__close" data-panel-close aria-label="Close details">
          ${icon('x', 18)}
        </button>
      </header>

      <div class="structure-panel__body">
        ${description ? `<p class="structure-panel__lede">${escapeHtml(description)}</p>` : ''}

        ${
          fn
            ? Section({
                iconName: 'activity',
                title: 'Function',
                body: `<p>${escapeHtml(fn)}</p>`,
              })
            : ''
        }

        ${
          clinicalSignificance
            ? Section({
                iconName: 'stethoscope',
                title: 'Clinical significance',
                body: `<p>${escapeHtml(clinicalSignificance)}</p>`,
                tone: 'clinical',
              })
            : ''
        }

        ${
          diseases.length
            ? Section({
                iconName: 'alert-triangle',
                title: 'Associated conditions',
                body: `<div class="structure-panel__chips">${diseases
                  .map((d) => Badge({ label: d, variant: 'error' }))
                  .join('')}</div>`,
              })
            : ''
        }

        ${
          mcatTip
            ? `<div class="callout callout--tip">
                <div class="callout__head">${icon('lightbulb', 16)}<strong>Exam tip</strong></div>
                <p>${escapeHtml(mcatTip)}</p>
              </div>`
            : ''
        }
      </div>

      <footer class="structure-panel__foot">
        ${Button({
          label: relatedCards ? `Review ${relatedCards} flashcards` : 'Study flashcards',
          href: '#/flashcards',
          variant: 'primary',
          size: 'sm',
          iconLeft: 'layers',
          block: true,
        })}
        ${Button({
          label: 'Ask the AI Tutor',
          href: '#/ai-tutor',
          variant: 'secondary',
          size: 'sm',
          iconLeft: 'sparkles',
          block: true,
        })}
      </footer>
    </aside>
  `;
}

function Section({ iconName, title, body, tone = '' }) {
  return `
    <section class="structure-panel__section${tone ? ` structure-panel__section--${tone}` : ''}">
      <h3 class="structure-panel__section-title">${icon(iconName, 15)}${escapeHtml(title)}</h3>
      ${body}
    </section>
  `;
}

export default StructurePanel;
