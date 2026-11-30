/* ============================================
   BodyViewer — the layered SVG body, plus
   zoom/pan and structure selection
   ============================================ */

import { escapeHtml } from '../ui/helpers.js';
import {
  BODY_SILHOUETTE,
  BODY_SILHOUETTE_FEMALE,
  LAYER_ORDER,
  SystemLayer,
} from './SystemLayer.js';

export const VIEWBOX = { width: 400, height: 900 };

/**
 * @param {object} options
 * @param {Array} options.systems              anatomySystems from data/anatomy.js.
 * @param {Set<string>} options.visibleSystems System ids currently shown.
 * @param {Set<string>} [options.knownStructures] Ids that have detail records.
 * @param {'male'|'female'} [options.sex='male']
 * @returns {string} HTML
 */
export function BodyViewer({
  systems = [],
  visibleSystems = new Set(),
  knownStructures = null,
  sex = 'male',
} = {}) {
  const byId = new Map(systems.map((s) => [s.id, s]));
  const silhouette = sex === 'female' ? BODY_SILHOUETTE_FEMALE : BODY_SILHOUETTE;

  const layers = LAYER_ORDER.filter((id) => byId.has(id))
    .map((id) =>
      SystemLayer(byId.get(id), {
        visible: visibleSystems.has(id),
        knownStructures,
      })
    )
    .join('');

  return `
    <div class="body-viewer" data-body-viewer>
      <div class="body-viewer__stage" data-stage>
        <svg class="body-svg"
             viewBox="0 0 ${VIEWBOX.width} ${VIEWBOX.height}"
             xmlns="http://www.w3.org/2000/svg"
             role="img"
             aria-label="Interactive anatomical diagram, anterior view"
             data-body-svg>
          <defs>
            <linearGradient id="bodyFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--body-fill-top)" />
              <stop offset="100%" stop-color="var(--body-fill-bottom)" />
            </linearGradient>
          </defs>

          <path class="body-outline" d="${escapeHtml(silhouette).replace(/&#39;/g, "'")}" />

          ${layers}
        </svg>
      </div>

      <p class="body-viewer__hint" aria-hidden="true">
        Scroll to zoom · drag to pan · click a structure for detail
      </p>
    </div>
  `;
}

/**
 * Wire zoom, pan and structure selection.
 *
 * @param {HTMLElement} root
 * @param {object} handlers
 * @param {(id: string) => void} [handlers.onSelect]
 * @param {(id: string|null) => void} [handlers.onHover]
 * @returns {{ destroy: () => void, zoomBy: (f:number)=>void, reset: ()=>void, focusStructure: (id:string)=>void }}
 */
export function mountBodyViewer(root, { onSelect, onHover } = {}) {
  const viewer = root?.querySelector('[data-body-viewer]');
  const stage = viewer?.querySelector('[data-stage]');
  const svg = viewer?.querySelector('[data-body-svg]');
  if (!viewer || !stage || !svg) {
    return { destroy: () => {}, zoomBy: () => {}, reset: () => {}, focusStructure: () => {} };
  }

  const MIN_SCALE = 0.6;
  const MAX_SCALE = 4;

  const DRAG_THRESHOLD = 4; // px of movement before a press becomes a pan

  let scale = 1;
  let tx = 0;
  let ty = 0;
  let pressed = false;   // button is down, but not yet a drag
  let dragging = false;  // movement passed the threshold; we are panning
  let startX = 0;
  let startY = 0;
  let originX = 0;
  let originY = 0;
  let activePointer = null;

  const apply = () => {
    stage.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
  };

  const zoomBy = (factor) => {
    scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale * factor));
    apply();
  };

  const reset = () => {
    scale = 1;
    tx = 0;
    ty = 0;
    apply();
  };

  // --- Zoom ---
  const onWheel = (e) => {
    e.preventDefault();
    zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12);
  };

  // --- Pan ---
  // Pointer capture is deliberately NOT taken on pointerdown. Capturing
  // retargets every later pointer event *and the click* to the capturing
  // element, so `e.target.closest('.anatomy-shape')` in onClick always came
  // back null and selecting a structure did nothing. Capture is taken only
  // once movement proves this is a drag rather than a click.
  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    pressed = true;
    dragging = false;
    activePointer = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    originX = tx;
    originY = ty;
  };

  const onPointerMove = (e) => {
    if (pressed) {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!dragging && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
        dragging = true;
        viewer.classList.add('body-viewer--panning');
        // Now that it is unambiguously a drag, capture so the pan keeps
        // tracking even if the pointer leaves the viewer.
        try {
          viewer.setPointerCapture?.(e.pointerId);
        } catch {
          /* capture is a nicety; panning still works without it */
        }
      }

      if (dragging) {
        tx = originX + dx;
        ty = originY + dy;
        apply();
      }
      return;
    }

    const shape = e.target.closest?.('.anatomy-shape:not(.anatomy-shape--inert)');
    onHover?.(shape?.dataset.structure || null);
  };

  const endDrag = (e) => {
    if (!pressed) return;
    pressed = false;
    viewer.classList.remove('body-viewer--panning');

    if (activePointer !== null) {
      try {
        if (viewer.hasPointerCapture?.(activePointer)) {
          viewer.releasePointerCapture(activePointer);
        }
      } catch {
        /* already released */
      }
      activePointer = null;
    }
    // `dragging` is read by onClick, which fires after pointerup; it is
    // cleared there so a completed pan does not also select a structure.
  };

  // --- Selection ---
  const onClick = (e) => {
    // A click that ended a pan should not also select.
    if (dragging) {
      dragging = false;
      return;
    }

    // Prefer the event target, but fall back to hit-testing the point: if a
    // capture was still active the click can be retargeted to the viewer.
    let shape = e.target.closest?.('.anatomy-shape:not(.anatomy-shape--inert)');
    if (!shape) {
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      shape = hit?.closest?.('.anatomy-shape:not(.anatomy-shape--inert)') || null;
    }
    if (shape) onSelect?.(shape.dataset.structure);
  };

  const onKeydown = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const shape = e.target.closest?.('.anatomy-shape:not(.anatomy-shape--inert)');
    if (shape) {
      e.preventDefault();
      onSelect?.(shape.dataset.structure);
    }
  };

  /** Highlight a structure and scroll it into view. */
  const focusStructure = (id) => {
    svg.querySelectorAll('.anatomy-shape--active').forEach((el) =>
      el.classList.remove('anatomy-shape--active')
    );
    const shape = svg.querySelector(`[data-structure="${CSS.escape(id)}"]`);
    if (shape) {
      shape.classList.add('anatomy-shape--active');
      shape.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
    }
  };

  viewer.addEventListener('wheel', onWheel, { passive: false });
  viewer.addEventListener('pointerdown', onPointerDown);
  viewer.addEventListener('pointermove', onPointerMove);
  viewer.addEventListener('pointerup', endDrag);
  viewer.addEventListener('pointercancel', endDrag);
  viewer.addEventListener('click', onClick);
  viewer.addEventListener('keydown', onKeydown);

  return {
    zoomBy,
    reset,
    focusStructure,
    destroy() {
      viewer.removeEventListener('wheel', onWheel);
      viewer.removeEventListener('pointerdown', onPointerDown);
      viewer.removeEventListener('pointermove', onPointerMove);
      viewer.removeEventListener('pointerup', endDrag);
      viewer.removeEventListener('pointercancel', endDrag);
      viewer.removeEventListener('click', onClick);
      viewer.removeEventListener('keydown', onKeydown);
    },
  };
}

export default BodyViewer;
