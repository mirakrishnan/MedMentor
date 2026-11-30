import '../styles/achievements.css';
import { icon } from '../utils/dom.js';
import { createAppShell } from '../components/layout/AppShell.js';
import { rarityColors } from '../data/achievements.js';
import { achievementSummary, evaluateAchievements } from '../utils/achievements.js';

export default {
  render() {
    // Evaluated against the student's real progress. The list used to carry
    // baked `earned: true` flags, so a new account opened this page to a
    // dozen trophies it had not won.
    const achievements = evaluateAchievements();
    const { earned: earnedCount, xpEarned: totalXP } = achievementSummary();

    const html = `
      <div class="achievements-page">
        <header class="page-header">
          <h1>Achievements</h1>
          <p>Earn badges and XP by completing challenges.</p>
        </header>

        <section class="achievements-summary">
          <div class="summary-card">
            <h3>Badges Earned</h3>
            <p class="summary-value">${earnedCount} <span class="summary-total">/ ${achievements.length}</span></p>
          </div>
          <div class="summary-card">
            <h3>Total Badge XP</h3>
            <p class="summary-value">${totalXP} <span class="summary-unit">XP</span></p>
          </div>
        </section>

        <div class="achievements-filters" id="achievementsFilters">
          <button class="filter-tab active" data-filter="all">All</button>
          <button class="filter-tab" data-filter="earned">Earned</button>
          <button class="filter-tab" data-filter="progress">In Progress</button>
          <button class="filter-tab" data-filter="locked">Locked</button>
        </div>

        <div class="achievements-grid" id="achievementsGrid">
          ${this.renderAchievements(achievements)}
        </div>
      </div>
    `;
    return createAppShell(html, 'achievements');
  },

  renderAchievements(items) {
    return items.map(achievement => {
      const isLocked = !achievement.earned && (!achievement.progress || achievement.progress === 0);
      const isInProgress = !achievement.earned && achievement.progress > 0;
      const statusClass = achievement.earned ? 'earned' : (isInProgress ? 'in-progress' : 'locked');
      const rarity = rarityColors[achievement.rarity];
      
      // The status line that shares the footer row with the XP reward.
      let statusHtml = '';
      let trackHtml = '';
      if (achievement.earned) {
        statusHtml = achievement.earnedDate
          ? `<span class="badge-date">Earned ${achievement.earnedDate}</span>`
          : '<span class="badge-date">Earned</span>';
      } else if (achievement.progress !== undefined && achievement.target) {
        const percent = Math.min(100, (achievement.progress / achievement.target) * 100);
        trackHtml = `
            <div class="badge-progress-track">
              <div class="badge-progress-fill" style="width: ${percent}%"></div>
            </div>`;
        statusHtml = `<span class="badge-progress-text">${achievement.progress} / ${achievement.target}</span>`;
      } else {
        statusHtml = '<span class="badge-locked-note">Not started</span>';
      }

      return `
        <div class="achievement-card ${statusClass}" data-status="${statusClass}">
          <div class="badge-icon">${icon(achievement.icon || 'award', 26)}</div>
          <div class="badge-info">
            <div class="badge-header">
              <h3 class="badge-name">${achievement.name}</h3>
              <span class="badge-rarity" style="background: ${rarity.bg}; color: ${rarity.text}; border-color: ${rarity.border}">
                ${achievement.rarity}
              </span>
            </div>
            <p class="badge-desc">${achievement.description}</p>
            <div class="badge-footer">
              ${trackHtml}
              <div class="badge-footer-row">
                ${statusHtml}
                <span class="badge-reward">+${achievement.xp} XP</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  mount(container) {
    const filterContainer = container.querySelector('#achievementsFilters');
    const grid = container.querySelector('#achievementsGrid');
    
    if (filterContainer && grid) {
      filterContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-tab')) {
          // Update active tab
          filterContainer.querySelectorAll('.filter-tab').forEach(btn => btn.classList.remove('active'));
          e.target.classList.add('active');

          // Filter grid
          const filter = e.target.dataset.filter;
          const cards = grid.querySelectorAll('.achievement-card');
          
          cards.forEach(card => {
            if (filter === 'all') {
              card.style.display = 'flex';
            } else if (filter === 'earned' && card.dataset.status === 'earned') {
              card.style.display = 'flex';
            } else if (filter === 'progress' && card.dataset.status === 'in-progress') {
              card.style.display = 'flex';
            } else if (filter === 'locked' && card.dataset.status === 'locked') {
              card.style.display = 'flex';
            } else {
              card.style.display = 'none';
            }
          });
        }
      });
    }
  },

  unmount() {}
};
