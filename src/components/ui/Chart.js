/* ============================================
   Chart — thin Chart.js wrapper themed to the
   design tokens. Chart.js is loaded on demand so
   it stays out of the initial bundle.
   ============================================ */

import { escapeHtml, nextId, prefersReducedMotion } from './helpers.js';

/** Read a design token off the document root. */
function token(name, fallback = '') {
  return (
    getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
  );
}

/** Categorical series colours, in draw order. */
export const SERIES_COLORS = [
  '#0891B2', // teal 600
  '#38BDF8', // sky 400
  '#8B5CF6', // purple 500
  '#10B981', // success 500
  '#F59E0B', // warning 500
  '#EF4444', // error 500
];

/**
 * Canvas host for a chart. Pair with `renderChart`.
 *
 * @param {object} options
 * @param {string} options.id
 * @param {number} [options.height=240]
 * @param {string} [options.ariaLabel]  Describes the data for screen readers.
 * @returns {string} HTML
 */
export function ChartCanvas({ id = nextId('chart'), height = 240, ariaLabel = '' } = {}) {
  return `
    <div class="chart" style="height:${height}px">
      <canvas id="${escapeHtml(id)}"
              height="${height}"
              role="img"
              aria-label="${escapeHtml(ariaLabel)}"></canvas>
    </div>
  `;
}

let chartJsPromise = null;
const instances = new Map();

async function loadChartJs() {
  if (!chartJsPromise) {
    chartJsPromise = import('chart.js/auto').then((m) => m.default || m.Chart);
  }
  return chartJsPromise;
}

/**
 * Render (or re-render) a chart into the canvas with the given id.
 * Any previous chart on that canvas is destroyed first.
 *
 * @param {string} canvasId
 * @param {'line'|'bar'|'doughnut'|'radar'|'pie'} type
 * @param {object} data     Chart.js data object.
 * @param {object} [overrides] Chart.js options, merged over the themed defaults.
 * @returns {Promise<object|null>} The Chart instance, or null if the canvas is missing.
 */
export async function renderChart(canvasId, type, data, overrides = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;

  const Chart = await loadChartJs();

  // Guard against a re-render racing a route change.
  if (!canvas.isConnected) return null;

  instances.get(canvasId)?.destroy();

  const textColor = token('--text-secondary', '#475569');
  const gridColor = token('--border-primary', '#E2E8F0');
  const fontFamily = token('--font-body', 'Inter, sans-serif');

  const isRadial = type === 'doughnut' || type === 'pie' || type === 'radar';

  const defaults = {
    responsive: true,
    maintainAspectRatio: false,
    animation: prefersReducedMotion() ? false : { duration: 700, easing: 'easeOutQuart' },
    plugins: {
      legend: {
        display: isRadial,
        position: 'bottom',
        labels: {
          color: textColor,
          font: { family: fontFamily, size: 12 },
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: token('--color-navy-900', '#0A1628'),
        titleFont: { family: fontFamily, size: 12, weight: '600' },
        bodyFont: { family: fontFamily, size: 12 },
        padding: 10,
        cornerRadius: 8,
        displayColors: false,
      },
    },
    scales: isRadial
      ? undefined
      : {
          x: {
            grid: { display: false },
            border: { color: gridColor },
            ticks: { color: textColor, font: { family: fontFamily, size: 11 } },
          },
          y: {
            beginAtZero: true,
            grid: { color: gridColor },
            border: { display: false },
            ticks: { color: textColor, font: { family: fontFamily, size: 11 } },
          },
        },
  };

  const chart = new Chart(canvas, {
    type,
    data,
    options: deepMerge(defaults, overrides),
  });

  instances.set(canvasId, chart);
  return chart;
}

/** Destroy a chart (call from a page's unmount). */
export function destroyChart(canvasId) {
  instances.get(canvasId)?.destroy();
  instances.delete(canvasId);
}

/** Destroy every chart — used when the router swaps pages. */
export function destroyAllCharts() {
  instances.forEach((c) => c.destroy());
  instances.clear();
}

/** Merge plain objects recursively; arrays and non-objects are replaced. */
function deepMerge(base, override) {
  const out = { ...base };
  for (const [key, value] of Object.entries(override || {})) {
    const isPlain = (v) => v && typeof v === 'object' && !Array.isArray(v);
    out[key] = isPlain(value) && isPlain(base[key]) ? deepMerge(base[key], value) : value;
  }
  return out;
}

/**
 * Build a gradient fill for line charts. Falls back to a flat colour
 * when the canvas context is unavailable.
 */
export function areaGradient(canvasId, color = '#0891B2') {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas?.getContext('2d');
  if (!ctx) return color;

  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height || 240);
  gradient.addColorStop(0, `${color}40`);
  gradient.addColorStop(1, `${color}00`);
  return gradient;
}

export default renderChart;
