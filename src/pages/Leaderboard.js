import '../styles/leaderboard.css';
import { createAppShell } from '../components/layout/AppShell.js';
import { leaderboardData } from '../data/user.js';
import { getDisplayUser } from '../store.js';
import { getStats } from '../utils/stats.js';
import { escapeHtml } from '../components/ui/helpers.js';

/**
 * Rebuild the board around the signed-in account.
 *
 * The seeded row for "Alex Thompson" is replaced by the real user with
 * their real XP, and everyone is re-ranked so the standings stay honest
 * as that XP changes.
 *
 * @param {'weekly'|'monthly'|'allTime'} period
 */
function buildBoard(period = 'weekly') {
  const me = getDisplayUser();
  const st = getStats();

  // Longer periods accumulate more XP for everyone; scale the peers so the
  // three tabs are not identical lists.
  const factor = { weekly: 1, monthly: 3.4, allTime: 9.1 }[period] || 1;

  const peers = leaderboardData
    .filter((u) => !u.isCurrentUser && u.name !== 'Alex Thompson')
    .map((u) => ({ ...u, xp: Math.round(u.xp * factor) }));

  const mine = {
    name: me?.name || 'You',
    school: me?.school || '',
    xp: Math.round(st.xp * factor),
    streak: st.streak,
    isCurrentUser: true,
  };

  return [...peers, mine]
    .sort((a, b) => b.xp - a.xp)
    .map((u, i) => ({ ...u, rank: i + 1 }));
}

export default {
  render() {
    const board = buildBoard('weekly');
    const top3 = board.slice(0, 3);
    const rest = board.slice(3, 10);

    const html = `
      <div class="leaderboard-page">
        <header class="page-header text-center">
          <h1>Leaderboard</h1>
          <p>Compete with medical students worldwide.</p>
        </header>

        <div class="leaderboard-tabs">
          <button class="tab-btn active" data-period="weekly">Weekly</button>
          <button class="tab-btn" data-period="monthly">Monthly</button>
          <button class="tab-btn" data-period="allTime">All Time</button>
        </div>

        <div class="podium-section">
          <!-- Rank 2 -->
          <div class="podium-place place-2">
            <div class="podium-avatar">
              <span class="initials">${this.getInitials(top3[1].name)}</span>
              <div class="podium-medal silver"><svg class="icon medal-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg></div>
            </div>
            <div class="podium-info">
              <div class="podium-name">${top3[1].name}</div>
              <div class="podium-xp">${top3[1].xp} XP</div>
            </div>
            <div class="podium-bar"></div>
          </div>

          <!-- Rank 1 -->
          <div class="podium-place place-1">
            <div class="podium-avatar">
              <span class="initials">${this.getInitials(top3[0].name)}</span>
              <div class="podium-medal gold"><svg class="icon medal-svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EAB308" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5.21 16.5h13.58"/></svg></div>
            </div>
            <div class="podium-info">
              <div class="podium-name">${top3[0].name}</div>
              <div class="podium-xp">${top3[0].xp} XP</div>
            </div>
            <div class="podium-bar"></div>
          </div>

          <!-- Rank 3 -->
          <div class="podium-place place-3">
            <div class="podium-avatar">
              <span class="initials">${this.getInitials(top3[2].name)}</span>
              <div class="podium-medal bronze"><svg class="icon medal-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#CD7F32" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg></div>
            </div>
            <div class="podium-info">
              <div class="podium-name">${top3[2].name}</div>
              <div class="podium-xp">${top3[2].xp} XP</div>
            </div>
            <div class="podium-bar"></div>
          </div>
        </div>

        <div class="rankings-list">
          <div class="ranking-header">
            <div class="rank-col">Rank</div>
            <div class="user-col">Student</div>
            <div class="streak-col">Streak</div>
            <div class="xp-col">XP</div>
          </div>
          ${this.renderRankings(rest)}
        </div>
      </div>
    `;
    return createAppShell(html, 'leaderboard');
  },

  getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2);
  },

  renderRankings(users) {
    return users.map(user => `
      <div class="ranking-row ${user.isCurrentUser ? 'current-user' : ''}">
        <div class="rank-col">#${user.rank}</div>
        <div class="user-col">
          <div class="list-avatar">${this.getInitials(user.name)}</div>
          <div class="user-details">
            <span class="user-name">${user.name}</span>
            <span class="user-school">${user.school}</span>
          </div>
        </div>
        <div class="streak-col"><svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg> ${user.streak}</div>
        <div class="xp-col font-mono">${user.xp}</div>
      </div>
    `).join('');
  },

  mount(container) {
    const tabs = [...container.querySelectorAll('.tab-btn')];
    const list = container.querySelector('.rankings-list, .ranking-list');

    const onClick = (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;

      tabs.forEach((t) => t.classList.toggle('active', t === btn));
      btn.setAttribute('aria-pressed', 'true');
      tabs.filter((t) => t !== btn).forEach((t) => t.setAttribute('aria-pressed', 'false'));

      const board = buildBoard(btn.dataset.period);
      if (list) {
        // Replace only the rows; the column header lives in the same
        // container and must survive the update.
        list.querySelectorAll('.ranking-row').forEach((row) => row.remove());
        list.insertAdjacentHTML('beforeend', this.renderRankings(board.slice(3, 10)));
      }

      // Podium reflects the same period.
      const podium = container.querySelector('.podium-section');
      if (podium) {
        const t3 = board.slice(0, 3);
        podium.querySelectorAll('.podium-name').forEach((el, i) => {
          if (t3[i]) el.textContent = t3[i].name;
        });
        podium.querySelectorAll('.podium-xp').forEach((el, i) => {
          if (t3[i]) el.textContent = `${t3[i].xp.toLocaleString()} XP`;
        });
        podium.querySelectorAll('.initials').forEach((el, i) => {
          if (t3[i]) el.textContent = this.getInitials(t3[i].name);
        });
      }
    };

    container.querySelector('.leaderboard-tabs')?.addEventListener('click', onClick);
    this._onTabClick = onClick;
    this._tabsRoot = container.querySelector('.leaderboard-tabs');
  },

  unmount() {
    if (this._tabsRoot && this._onTabClick) {
      this._tabsRoot.removeEventListener('click', this._onTabClick);
    }
    this._tabsRoot = null;
    this._onTabClick = null;
  }
};
