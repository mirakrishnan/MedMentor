import '../styles/profile.css';
import { icon } from '../utils/dom.js';
import { createAppShell } from '../components/layout/AppShell.js';
import { mockUser } from '../data/user.js';
import { getStats } from '../utils/stats.js';
import { achievements } from '../data/achievements.js';
import { getDisplayUser } from '../store.js';
import { escapeHtml } from '../components/ui/helpers.js';

export default {
  render() {
    // Identity comes from the signed-in account; the sample record only
    // supplies the stats that are not wired to live progress yet.
    const user = getDisplayUser(mockUser);
    // Real figures. These boxes read straight from mockUser, so the profile
    // showed 2450 XP and a 15-day streak to every account regardless of what
    // it had done.
    const st = getStats();
    const initials = user.name.split(/\s+/).map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const recentAchievements = achievements.filter(a => a.earned).slice(0, 4);
    const subtitle = [user.role, user.school].filter(Boolean).join(' • ');

    const html = `
      <div class="profile-page">
        <header class="profile-header">
          <div class="profile-cover"></div>
          <div class="profile-header-content">
            <div class="profile-avatar">
              <span class="initials">${initials}</span>
            </div>
            <div class="profile-info">
              <h1>${escapeHtml(user.name)}</h1>
              ${subtitle ? `<p class="profile-role">${escapeHtml(subtitle)}</p>` : ''}
              ${user.bio ? `<p class="profile-bio">${escapeHtml(user.bio)}</p>` : ''}
              <div class="profile-meta">
                ${user.email ? `<span>${escapeHtml(user.email)}</span>` : ''}
                ${user.joinDate ? `<span>Joined ${escapeHtml(user.joinDate)}</span>` : ''}
              </div>
            </div>
            <a class="edit-profile-btn" href="#/settings">Edit Profile</a>
          </div>
        </header>

        <div class="profile-grid">
          <div class="profile-main">
            <section class="profile-section">
              <h2>Overview Stats</h2>
              <div class="stats-grid-small">
                <div class="stat-box">
                  <div class="stat-box-value">${st.xp}</div>
                  <div class="stat-box-label">Total XP</div>
                </div>
                <div class="stat-box">
                  <div class="stat-box-value">${st.level}</div>
                  <div class="stat-box-label">Level</div>
                </div>
                <div class="stat-box">
                  <div class="stat-box-value">${st.streak}</div>
                  <div class="stat-box-label">Day Streak</div>
                </div>
                <div class="stat-box">
                  <div class="stat-box-value">${st.lessonsCompleted}</div>
                  <div class="stat-box-label">Lessons</div>
                </div>
                <div class="stat-box">
                  <div class="stat-box-value">${st.quizzesTaken}</div>
                  <div class="stat-box-label">Quizzes</div>
                </div>
                <div class="stat-box">
                  <div class="stat-box-value">${st.flashcardsReviewed}</div>
                  <div class="stat-box-label">Cards</div>
                </div>
              </div>
            </section>

            <section class="profile-section">
              <div class="section-header">
                <h2>Recent Achievements</h2>
                <a href="#/achievements" class="view-all-link">View All</a>
              </div>
              <div class="recent-achievements">
                ${recentAchievements.map(a => `
                  <div class="achievement-mini">
                    <div class="ach-mini-icon">${icon(a.icon || 'award', 20)}</div>
                    <div class="ach-mini-info">
                      <h4>${a.name}</h4>
                      <p>${a.earnedDate}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>
          </div>

          <div class="profile-sidebar">
            <section class="profile-section">
              <h2>Recent Activity</h2>
              <div class="activity-feed">
                <div class="activity-item">
                  <div class="activity-icon success"><svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div>
                  <div class="activity-content">
                    <p>Completed lesson <strong>Cardiac Cycle</strong></p>
                    <span class="activity-time">2 hours ago</span>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-icon primary">⭐</div>
                  <div class="activity-content">
                    <p>Scored 90% on <strong>Anatomy Quiz</strong></p>
                    <span class="activity-time">Yesterday</span>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-icon warning"><svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg></div>
                  <div class="activity-content">
                    <p>Reached 15 day streak!</p>
                    <span class="activity-time">2 days ago</span>
                  </div>
                </div>
                <div class="activity-item">
                  <div class="activity-icon info"><svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg></div>
                  <div class="activity-content">
                    <p>Reviewed 50 <strong>Pharmacology</strong> flashcards</p>
                    <span class="activity-time">3 days ago</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    `;
    return createAppShell(html, 'profile');
  },

  mount(container) {},
  unmount() {}
};
