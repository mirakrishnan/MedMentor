/* ============================================
   Anatomy Explorer — layered SVG body with
   system toggles, search and a detail panel
   ============================================ */

import { createAppShell } from '../components/layout/AppShell.js';
import { recordAnatomyStructureViewed } from '../utils/progress.js';
import { anatomyStructures, anatomySystems } from '../data/anatomy.js';
import { BodyViewer, mountBodyViewer } from '../components/anatomy/BodyViewer.js';
import { StructurePanel } from '../components/anatomy/StructurePanel.js';
import {
  AnatomyControls,
  mountAnatomyControls,
} from '../components/anatomy/AnatomyControls.js';
import '../styles/anatomy.css';

/** Systems shown on first load — organs read best over the skeleton. */
const DEFAULT_SYSTEMS = ['skeletal', 'circulatory', 'respiratory'];

const state = {
  visibleSystems: new Set(DEFAULT_SYSTEMS),
  selectedId: null,
  sex: 'male',
};

const structureById = new Map(anatomyStructures.map((s) => [s.id, s]));
const systemById = new Map(anatomySystems.map((s) => [s.id, s]));
const knownStructures = new Set(structureById.keys());

let viewer = null;
let releaseControls = null;

function panelFor(id) {
  const structure = id ? structureById.get(id) : null;
  return StructurePanel({
    structure,
    system: structure ? systemById.get(structure.system) : null,
    relatedCards: structure ? 6 : 0,
  });
}

function renderBody() {
  return BodyViewer({
    systems: anatomySystems,
    visibleSystems: state.visibleSystems,
    knownStructures,
    sex: state.sex,
  });
}

export default {
  render() {
    const content = `
      <div class="anatomy-page">
        <header class="anatomy-page__head">
          <div>
            <h1 class="anatomy-page__title">Anatomy Explorer</h1>
            <p class="anatomy-page__sub">
              Peel back the layers of the human body. Toggle systems, then select any
              structure to study its function and clinical relevance.
            </p>
          </div>
        </header>

        <div class="anatomy-layout">
          <div class="anatomy-layout__controls">
            ${AnatomyControls({
              systems: anatomySystems,
              visibleSystems: state.visibleSystems,
              sex: state.sex,
            })}
          </div>

          <div class="anatomy-layout__stage" data-body-host>
            ${renderBody()}
          </div>

          <div class="anatomy-layout__panel" data-panel-host>
            ${panelFor(state.selectedId)}
          </div>
        </div>
      </div>
    `;

    return createAppShell(content, 'anatomy');
  },

  mount(container) {
    const bodyHost = container.querySelector('[data-body-host]');
    const panelHost = container.querySelector('[data-panel-host]');

    const setPanel = (id) => {
      state.selectedId = id;
      if (panelHost) panelHost.innerHTML = panelFor(id);
      if (id) viewer?.focusStructure(id);
      container
        .querySelector('.anatomy-layout')
        ?.classList.toggle('anatomy-layout--panel-open', Boolean(id));
    };

    const attachViewer = () => {
      viewer?.destroy();
      viewer = mountBodyViewer(bodyHost, {
        onSelect: (id) => {
          recordAnatomyStructureViewed(id);
          setPanel(id);
        },
        onHover: (id) => {
          bodyHost
            ?.querySelectorAll('.anatomy-shape--hover')
            .forEach((el) => el.classList.remove('anatomy-shape--hover'));
          if (id) {
            bodyHost
              ?.querySelector(`[data-structure="${CSS.escape(id)}"]`)
              ?.classList.add('anatomy-shape--hover');
          }
        },
      });
      if (state.selectedId) viewer.focusStructure(state.selectedId);
    };

    const setLayerVisibility = () => {
      bodyHost?.querySelectorAll('.anatomy-layer').forEach((layer) => {
        layer.classList.toggle(
          'anatomy-layer--off',
          !state.visibleSystems.has(layer.dataset.layer)
        );
      });
    };

    attachViewer();

    // Closing the panel is delegated because the panel is re-rendered.
    const onPanelClick = (e) => {
      if (e.target.closest('[data-panel-close]')) setPanel(null);
    };
    panelHost?.addEventListener('click', onPanelClick);

    releaseControls = mountAnatomyControls(container, {
      onToggleSystem(systemId, on) {
        if (on) state.visibleSystems.add(systemId);
        else state.visibleSystems.delete(systemId);
        setLayerVisibility();

        // Hide the panel if its structure just became invisible.
        const selected = state.selectedId && structureById.get(state.selectedId);
        if (selected && !state.visibleSystems.has(selected.system)) setPanel(null);
      },

      onBulkToggle(all) {
        state.visibleSystems = new Set(all ? anatomySystems.map((s) => s.id) : []);
        container.querySelectorAll('[data-system-toggle]').forEach((input) => {
          input.checked = all;
        });
        setLayerVisibility();
        if (!all) setPanel(null);
      },

      onSexChange(sex) {
        if (sex === state.sex) return;
        state.sex = sex;
        if (bodyHost) bodyHost.innerHTML = renderBody();
        setLayerVisibility();
        attachViewer();
        container.querySelectorAll('[data-sex]').forEach((btn) => {
          const on = btn.dataset.sex === sex;
          btn.classList.toggle('segmented__btn--on', on);
          btn.setAttribute('aria-pressed', String(on));
        });
      },

      onZoom: (factor) => viewer?.zoomBy(factor),
      onZoomReset: () => viewer?.reset(),

      onSearch(query) {
        const q = query.toLowerCase();
        return anatomyStructures
          .filter((s) => s.name.toLowerCase().includes(q))
          .slice(0, 8)
          .map((s) => ({
            id: s.id,
            name: s.name,
            system: systemById.get(s.system)?.name || s.system,
          }));
      },

      onSelectResult(id) {
        const structure = structureById.get(id);
        // Reveal the owning system so the selection is actually visible.
        if (structure && !state.visibleSystems.has(structure.system)) {
          state.visibleSystems.add(structure.system);
          const toggle = container.querySelector(
            `[data-system-toggle="${CSS.escape(structure.system)}"]`
          );
          if (toggle) toggle.checked = true;
          setLayerVisibility();
        }
        setPanel(id);
      },
    });

    this._releasePanel = () => panelHost?.removeEventListener('click', onPanelClick);
    setLayerVisibility();
  },

  unmount() {
    viewer?.destroy();
    viewer = null;
    releaseControls?.();
    releaseControls = null;
    this._releasePanel?.();
    this._releasePanel = null;
  },
};
