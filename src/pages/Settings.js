import '../styles/settings.css';
import { getDisplayUser, uiStore, initTheme } from '../store.js';
import { createAppShell } from '../components/layout/AppShell.js';
import { escapeHtml } from '../components/ui/helpers.js';
import { mockUser } from '../data/user.js';

export default {
  render() {
    const user = getDisplayUser(mockUser);
    const html = `
      <div class="settings-page">
        <header class="page-header">
          <h1>Settings</h1>
          <p>Manage your account and application preferences.</p>
        </header>

        <div class="settings-grid">
          <div class="settings-nav">
            <a href="#account" class="settings-nav-item active">Account</a>
            <a href="#study" class="settings-nav-item">Study Preferences</a>
            <a href="#appearance" class="settings-nav-item">Appearance</a>
            <a href="#accessibility" class="settings-nav-item">Accessibility</a>
            <a href="#data" class="settings-nav-item">Data & Privacy</a>
          </div>

          <div class="settings-content">
            <!-- Account Section -->
            <section id="account" class="settings-section">
              <h2>Account Settings</h2>
              
              <div class="setting-group">
                <div class="setting-row">
                  <div class="setting-info">
                    <label>Email Address</label>
                    <p>${escapeHtml(user.email || "Not signed in")}</p>
                  </div>
                  <button class="btn btn-outline">Change</button>
                </div>
                
                <div class="setting-row">
                  <div class="setting-info">
                    <label>Password</label>
                    <p>Last changed 3 months ago</p>
                  </div>
                  <button class="btn btn-outline">Update</button>
                </div>

                <div class="setting-row">
                  <div class="setting-info">
                    <label>Subscription</label>
                    <p class="text-primary font-medium">Pro Plan (Active)</p>
                  </div>
                  <a href="#/subscription" class="btn btn-primary">Manage</a>
                </div>
              </div>
            </section>

            <!-- Study Preferences Section -->
            <section id="study" class="settings-section">
              <h2>Study Preferences</h2>
              
              <div class="setting-group">
                <div class="setting-row">
                  <div class="setting-info">
                    <label>Daily Goal</label>
                    <p>Set your daily study target</p>
                  </div>
                  <select class="setting-select">
                    <option>1 hour / day</option>
                    <option>2 hours / day</option>
                    <option selected>3 hours / day</option>
                    <option>4+ hours / day</option>
                  </select>
                </div>
                
                <div class="setting-row">
                  <div class="setting-info">
                    <label>Spaced Repetition Algorithm</label>
                    <p>Choose how flashcards are scheduled</p>
                  </div>
                  <select class="setting-select">
                    <option selected>SM-2 (Standard)</option>
                    <option>FSRS (Advanced)</option>
                    <option>Custom</option>
                  </select>
                </div>

                <div class="setting-row">
                  <div class="setting-info">
                    <label>Daily Reminders</label>
                    <p>Receive push notifications to study</p>
                  </div>
                  <label class="toggle-switch">
                    <input type="checkbox" checked>
                    <span class="slider round"></span>
                  </label>
                </div>
              </div>
            </section>

            <!-- Appearance Section -->
            <section id="appearance" class="settings-section">
              <h2>Appearance</h2>
              
              <div class="setting-group">
                <div class="setting-row">
                  <div class="setting-info">
                    <label>Theme</label>
                    <p>Toggle light/dark mode</p>
                  </div>
                  <div class="theme-toggles">
                    <button class="theme-btn active" id="themeLight"><svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg> Light</button>
                    <button class="theme-btn" id="themeDark"><svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg> Dark</button>
                    <button class="theme-btn" id="themeSystem"><svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg> System</button>
                  </div>
                </div>
              </div>
            </section>

            <!-- Accessibility Section -->
            <section id="accessibility" class="settings-section">
              <h2>Accessibility</h2>
              
              <div class="setting-group">
                <div class="setting-row">
                  <div class="setting-info">
                    <label>Reduce Motion</label>
                    <p>Minimize animations throughout the app</p>
                  </div>
                  <label class="toggle-switch">
                    <input type="checkbox">
                    <span class="slider round"></span>
                  </label>
                </div>
                
                <div class="setting-row">
                  <div class="setting-info">
                    <label>Font Size</label>
                    <p>Adjust text size for better readability</p>
                  </div>
                  <div class="slider-container">
                    <span class="text-sm">A</span>
                    <input type="range" min="1" max="3" value="2" class="range-slider">
                    <span class="text-lg">A</span>
                  </div>
                </div>
              </div>
            </section>

            <!-- Data Section -->
            <section id="data" class="settings-section">
              <h2>Data & Privacy</h2>
              
              <div class="setting-group">
                <div class="setting-row">
                  <div class="setting-info">
                    <label>Export Data</label>
                    <p>Download your study history as CSV</p>
                  </div>
                  <button class="btn btn-outline">Export</button>
                </div>
                
                <div class="setting-row danger-zone">
                  <div class="setting-info">
                    <label class="text-danger">Delete Account</label>
                    <p>Permanently remove your account and all data</p>
                  </div>
                  <button class="btn btn-danger">Delete</button>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    `;
    return createAppShell(html, 'settings');
  },

  mount(container) {
    const byId = {
      themeLight: 'light',
      themeDark: 'dark',
      themeSystem: 'system',
    };
    const btns = Object.keys(byId)
      .map((id) => container.querySelector('#' + id))
      .filter(Boolean);

    // Reflect the saved choice on load rather than always showing "Light".
    const saved = uiStore.get('theme') || 'system';
    btns.forEach((b) => b.classList.toggle('active', byId[b.id] === saved));

    const onClick = (e) => {
      // The click can land on the icon inside the button.
      const btn = e.target.closest('.theme-btn');
      if (!btn || !byId[btn.id]) return;

      btns.forEach((b) => b.classList.toggle('active', b === btn));

      // Persist, then let initTheme resolve "system" against the OS setting.
      uiStore.set({ theme: byId[btn.id] });
      initTheme();
    };

    const group = container.querySelector('.theme-toggles');
    group?.addEventListener('click', onClick);
    this._themeGroup = group;
    this._onThemeClick = onClick;
  },

  unmount() {
    if (this._themeGroup && this._onThemeClick) {
      this._themeGroup.removeEventListener('click', this._onThemeClick);
    }
    this._themeGroup = null;
    this._onThemeClick = null;
  }
};
