import { createAppShell } from '../components/layout/AppShell.js';
import { getDisplayUser } from '../store.js';
import { continueLearning, getStats, num, plural, recommendedLessons } from '../utils/stats.js';
import { evaluateAchievements } from '../utils/achievements.js';
import { daysBetween, localDateKey } from '../utils/dates.js';
import { icon } from '../utils/dom.js';
import { subjects } from '../data/subjects.js';
import { flashcardDecks } from '../data/flashcards.js';
import { escapeHtml } from '../components/ui/helpers.js';
import '../styles/dashboard.css';

/** Time-appropriate greeting, so "Good morning" is not shown at 9pm. */
function greeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

/** First name of the signed-in account, falling back sensibly. */
function firstName() {
  const user = getDisplayUser();
  const name = user?.name?.trim();
  if (name) return name.split(/\s+/)[0];
  // Google accounts without a display name still have an email.
  if (user?.email) return user.email.split('@')[0];
  return 'there';
}

/** "Today", "Yesterday", "4 days ago" from a local YYYY-MM-DD key. */
function earnedAgo(dateKey) {
  if (!dateKey) return 'Earned';
  const days = daysBetween(dateKey, localDateKey());
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  return `${days} days ago`;
}

export default {
  render(params) {
    const st = getStats();
    const subjectById = new Map(subjects.map((x) => [x.id, x]));

    // From the student's own completion and last-opened lesson.
    const { lesson: current, status: currentStatus } = continueLearning();
    const currentSubject = subjectById.get(current.subjectId);
    const recommended = recommendedLessons(6);
    const subjectPercent = st.subjectProgress[current.subjectId] || 0;
    const resumeLabel = {
      'in-progress': 'Resume lesson',
      next: 'Next lesson',
      start: 'Start learning',
      'all-done': 'Review lesson',
    }[currentStatus];

    // Real earned achievements, newest first. This panel used to list three
    // hardcoded badges — none of which exist — to every account.
    const recentAchievements = evaluateAchievements()
      .filter((a) => a.earned)
      .sort((a, b) => String(b.earnedDate || '').localeCompare(String(a.earnedDate || '')))
      .slice(0, 3);

    const cardsDue = flashcardDecks.reduce((n, d) => n + (d.dueCount || 0), 0);

    const dashboardHTML = `
      <div class="dashboard stagger-animate">

        <header class="dashboard-header card-stagger">
          <div>
            <h2 class="welcome-text">${escapeHtml(`${greeting()}, ${firstName()}`)}</h2>
            <p class="current-date" id="dashboard-date">Loading date...</p>
          </div>
          <div class="quote-container">
            <p class="quote-text">"Wherever the art of Medicine is loved, there is also a love of Humanity."</p>
            <p class="quote-author">— Hippocrates</p>
          </div>
        </header>

        <section class="stats-row">
          <div class="stat-card card-stagger">
            <div class="stat-icon-wrapper streak-bg">
              <svg class="icon stat-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
            </div>
            <div class="stat-info">
              <h3 class="stat-value">${escapeHtml(plural(st.streak, 'day'))}</h3>
              <p class="stat-label">Study Streak</p>
              <p class="stat-subtext">Longest: ${escapeHtml(plural(st.longestStreak, 'day'))}</p>
            </div>
          </div>
          
          <div class="stat-card card-stagger">
            <div class="stat-icon-wrapper xp-bg">
              <svg class="icon stat-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>
            </div>
            <div class="stat-info">
              <h3 class="stat-value">${escapeHtml(num(st.xp))} XP</h3>
              <p class="stat-label">Level ${st.level}</p>
              <div class="level-progress-bar">
                <div class="level-progress-fill" style="width: ${st.levelPercent}%"></div>
              </div>
              <p class="stat-subtext">${escapeHtml(num(st.xpToNext))} XP to Level ${st.level + 1}</p>
            </div>
          </div>

          <div class="stat-card card-stagger">
            <div class="stat-progress-ring">
              <svg viewBox="0 0 36 36" class="circular-chart teal">
                <path class="circle-bg"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path class="circle"
                  stroke-dasharray="${st.goalPercent}, 100"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <text x="18" y="20.35" class="percentage">${st.minutesToday}/${st.goalMinutes}</text>
              </svg>
            </div>
            <div class="stat-info">
              <h3 class="stat-value">Today's Goal</h3>
              <p class="stat-label">Minutes studied</p>
            </div>
          </div>

          <div class="stat-card card-stagger">
            <div class="stat-icon-wrapper lessons-bg">
              <svg class="icon stat-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>
            </div>
            <div class="stat-info">
              <h3 class="stat-value">${st.lessonsCompleted}</h3>
              <p class="stat-label">Lessons Done</p>
              ${st.lessonsThisWeek > 0
                ? `<p class="stat-subtext highlight-success">+${st.lessonsThisWeek} this week</p>`
                : '<p class="stat-subtext">Start one today</p>'}
            </div>
          </div>
        </section>

        <section class="hero-card continue-learning card-stagger">
          <div class="hero-content">
            <span class="badge anatomy-badge">${escapeHtml(currentSubject?.name || 'Lesson')}</span>
            <h2 class="hero-title">${escapeHtml(current.title)}</h2>
            <div class="lesson-progress">
              <div class="progress-info">
                <span>${escapeHtml(currentSubject?.name || 'Subject')} progress</span>
                <span>${subjectPercent}%</span>
              </div>
              <div class="progress-bar-container">
                <div class="progress-bar-fill" style="width: ${subjectPercent}%"></div>
              </div>
            </div>
            <a href="#/lesson/${escapeHtml(current.id)}" class="btn btn-primary">
              ${escapeHtml(resumeLabel)}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
          </div>
          <div class="hero-illustration">
             <!-- Decorative background -->
          </div>
        </section>

        <section class="quick-actions grid-cols-3">
          <a href="#/ai-tutor" class="action-card card-stagger">
            <div class="action-icon tutor-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>
            </div>
            <div class="action-text">
              <h3>AI Tutor</h3>
              <p>Ask anything about medicine</p>
            </div>
          </a>
          
          <a href="#/flashcards" class="action-card card-stagger">
            <div class="action-icon cards-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            </div>
            <div class="action-text">
              <h3>${cardsDue} card${cardsDue === 1 ? '' : 's'} due</h3>
              <p>Review your flashcards</p>
            </div>
          </a>
          
          <a href="#/anatomy" class="action-card card-stagger">
            <div class="action-icon anatomy-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
            </div>
            <div class="action-text">
              <h3>Anatomy Explorer</h3>
              <p>Explore the human body</p>
            </div>
          </a>
        </section>

        <section class="dashboard-section card-stagger">
          <div class="section-header">
            <h2>Recommended for You</h2>
            <a href="#/learning" class="view-all-link">View All</a>
          </div>
          <div class="horizontal-scroll">
            ${recommended.map((l) => {
              const subject = subjectById.get(l.subjectId);
              const diffClass = { beginner: 'easy', intermediate: 'med', advanced: 'hard' }[l.difficulty] || 'med';
              const diffLabel = { beginner: 'Easy', intermediate: 'Medium', advanced: 'Hard' }[l.difficulty] || l.difficulty;
              return `
            <a href="#/lesson/${escapeHtml(l.id)}" class="lesson-card">
              <div class="lesson-card-header">
                <div class="subject-dot" style="background:${escapeHtml(subject?.color || 'var(--color-teal-600)')}"></div>
                <span class="difficulty ${diffClass}">${escapeHtml(diffLabel)}</span>
              </div>
              <h3 class="lesson-card-title">${escapeHtml(l.title)}</h3>
              <div class="lesson-card-meta">
                <span class="time">${l.estimatedMinutes} min</span>
                <span class="xp-reward">+${l.xpReward} XP</span>
              </div>
            </a>`;
            }).join('')}
          </div>
        </section>

        <div class="two-col-layout">
          <section class="dashboard-section chart-section card-stagger">
            <div class="section-header">
              <h2>This Week's Activity</h2>
            </div>
            <div class="bar-chart-container">
              <div class="chart-y-axis">
                <span>40m</span>
                <span>20m</span>
                <span>0m</span>
              </div>
              <div class="chart-bars">
                <div class="bar-group"><div class="bar-value">15</div><div class="bar" style="height: 37%"></div><span class="day">M</span></div>
                <div class="bar-group"><div class="bar-value">25</div><div class="bar" style="height: 62%"></div><span class="day">T</span></div>
                <div class="bar-group"><div class="bar-value">35</div><div class="bar" style="height: 87%"></div><span class="day">W</span></div>
                <div class="bar-group"><div class="bar-value">10</div><div class="bar" style="height: 25%"></div><span class="day">T</span></div>
                <div class="bar-group today"><div class="bar-value">12</div><div class="bar today-bar" style="height: 30%"></div><span class="day">F</span></div>
                <div class="bar-group"><div class="bar-value">0</div><div class="bar" style="height: 0%"></div><span class="day">S</span></div>
                <div class="bar-group"><div class="bar-value">0</div><div class="bar" style="height: 0%"></div><span class="day">S</span></div>
              </div>
            </div>
          </section>

          <section class="dashboard-section achievements-section card-stagger">
            <div class="section-header">
              <h2>Recent Achievements</h2>
            </div>
            <div class="achievements-list">
              ${recentAchievements.length
                ? recentAchievements.map((a) => `
              <div class="achievement-card">
                <div class="ach-icon">${icon(a.icon, 24) || icon('award', 24)}</div>
                <div class="ach-info">
                  <h3>${escapeHtml(a.name)}</h3>
                  <p>${escapeHtml(a.description)}</p>
                </div>
                <div class="ach-date">${escapeHtml(earnedAgo(a.earnedDate))}</div>
              </div>`).join('')
                : `<p class="ach-empty">Nothing earned yet. Finish a lesson or a quiz to unlock your first badge.</p>`}
            </div>
          </section>
        </div>

      </div>
    `;

    return createAppShell(dashboardHTML, 'dashboard');
  },
  
  mount(container, params) {
    // Set current date
    const dateElement = container.querySelector('#dashboard-date');
    if (dateElement) {
      const options = { weekday: 'long', month: 'long', day: 'numeric' };
      dateElement.textContent = new Date().toLocaleDateString('en-US', options);
    }
    
    // Animate cards on load
    const cards = container.querySelectorAll('.card-stagger');
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('animate-in');
      }, 50 * index);
    });
  },
  
  unmount() {
    // Cleanup any listeners if added
  }
};
