/* ============================================
   MedMentor AI — SPA Router
   Hash-based router with transitions & guards
   ============================================ */

import { mountAppShell } from './components/layout/AppShell.js';
import { destroyAllCharts } from './components/ui/Chart.js';

export class Router {
  constructor() {
    this.routes = [];
    this.currentView = null;
    this.appContainer = null;
    this.transitioning = false;
    /** Latest hash requested while a transition was in flight. */
    this.pendingHash = null;
    /** Cleanup for the chrome around the current page. */
    this.releaseShell = null;
  }

  init(container) {
    this.appContainer = container;
    window.addEventListener('hashchange', () => this.handleRoute());
    
    // Intercept link clicks
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#/"]');
      if (link) {
        e.preventDefault();
        this.navigate(link.getAttribute('href'));
      }
    });

    // Handle initial route
    if (!window.location.hash) {
      window.location.hash = '#/';
    } else {
      this.handleRoute();
    }
  }

  addRoute(path, loader, guard) {
    const paramNames = [];
    const regexStr = path.replace(/:([^/]+)/g, (_, name) => {
      paramNames.push(name);
      return '([^/]+)';
    });
    this.routes.push({
      path,
      regex: new RegExp(`^${regexStr}$`),
      paramNames,
      loader,
      guard
    });
    return this;
  }

  navigate(hash) {
    if (hash.startsWith('#')) {
      window.location.hash = hash;
    } else {
      window.location.hash = `#${hash}`;
    }
  }

  getParams() {
    const hash = window.location.hash.slice(1) || '/';
    for (const route of this.routes) {
      const match = hash.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = decodeURIComponent(match[i + 1]);
        });
        return { route, params };
      }
    }
    return null;
  }

  async handleRoute() {
    // A navigation arriving mid-transition used to be dropped entirely,
    // so clicking two links in quick succession left the app on the first
    // one — or blank. Remember the latest request and run it once the
    // current transition finishes.
    if (this.transitioning) {
      this.pendingHash = window.location.hash;
      return;
    }
    this.transitioning = true;

    const hash = window.location.hash.slice(1) || '/';
    let matched = false;

    for (const route of this.routes) {
      const match = hash.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = decodeURIComponent(match[i + 1]);
        });

        // Run guard if present
        if (route.guard) {
          const allowed = await route.guard(params);
          if (!allowed) {
            this.transitioning = false;
            return;
          }
        }

        // Unmount current view
        if (this.currentView && this.currentView.unmount) {
          await this.animateOut();
          this.currentView.unmount();
        }
        this.teardownShell();

        // Show loading state
        this.appContainer.innerHTML = '';

        try {
          // Load the page module
          const module = await route.loader();
          const page = module.default || module;

          // Mount new view
          this.currentView = page;
          const content = await page.render(params);
          
          if (typeof content === 'string') {
            this.appContainer.innerHTML = content;
          } else if (content instanceof HTMLElement) {
            this.appContainer.appendChild(content);
          }

          // Wire the shared chrome before the page's own mount, so pages can
          // rely on the shell already being live.
          this.releaseShell = mountAppShell(this.appContainer);

          if (page.mount) {
            await page.mount(this.appContainer, params);
          }

          // Animate in
          this.animateIn();
          
          // Scroll to top
          window.scrollTo({ top: 0, behavior: 'instant' });

        } catch (err) {
          console.error('Route load error:', err);
          this.appContainer.innerHTML = `
            <div class="error-state">
              <h2>Something went wrong</h2>
              <p>${err.message}</p>
              <a href="#/" class="btn btn--primary">Go Home</a>
            </div>
          `;
        }

        matched = true;
        break;
      }
    }

    if (!matched) {
      // 404
      if (this.currentView && this.currentView.unmount) {
        this.currentView.unmount();
      }
      this.teardownShell();
      try {
        const notFound = await import('./pages/NotFound.js');
        const page = notFound.default || notFound;
        this.currentView = page;
        const content = await page.render();
        if (typeof content === 'string') {
          this.appContainer.innerHTML = content;
        } else if (content instanceof HTMLElement) {
          this.appContainer.appendChild(content);
        }
        if (page.mount) page.mount(this.appContainer);
      } catch {
        this.appContainer.innerHTML = '<div class="error-state"><h2>404 — Page Not Found</h2><a href="#/">Go Home</a></div>';
      }
    }

    this.transitioning = false;

    // Replay the most recent request that arrived while we were busy.
    if (this.pendingHash !== null) {
      const next = this.pendingHash;
      this.pendingHash = null;
      if (next !== window.location.hash) {
        window.location.hash = next;
      } else {
        await this.handleRoute();
      }
    }
  }

  /** Release listeners and charts belonging to the outgoing page. */
  teardownShell() {
    this.releaseShell?.();
    this.releaseShell = null;
    destroyAllCharts();
  }

  animateIn() {
    const firstChild = this.appContainer.firstElementChild;
    if (!firstChild) return;

    firstChild.style.animation = 'pageEnter 300ms var(--ease-out) forwards';
    // Drop the inline animation once it has played. A finished `forwards`
    // animation keeps applying its final frame, and anything that resolves
    // to a transform/filter would turn this element into the containing
    // block for the fixed sidebar and topbar.
    firstChild.addEventListener(
      'animationend',
      () => { firstChild.style.animation = ''; firstChild.style.opacity = ''; },
      { once: true }
    );
  }

  async animateOut() {
    const firstChild = this.appContainer.firstElementChild;
    if (firstChild) {
      firstChild.style.animation = 'pageExit 150ms var(--ease-in) forwards';
      await new Promise(r => setTimeout(r, 150));
    }
  }
}

export const router = new Router();
