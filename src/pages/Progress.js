import '../styles/progress.css';
import { createAppShell } from '../components/layout/AppShell.js';
import { getStats, num } from '../utils/stats.js';
import { subjects } from '../data/subjects.js';

export default {
  render() {
    const st = getStats();
    const scores = Object.values(st.subjectProgress || {});
    const allQuizScores = Object.values(
      JSON.parse(localStorage.getItem('medmentor_learning') || '{}').quizScores || {}
    );
    const bestScore = allQuizScores.length ? Math.max(...allQuizScores) : 0;

    const html = `
      <div class="progress-page">
        <header class="page-header">
          <h1>Your Progress</h1>
          <p>Track your learning journey and stay motivated.</p>
        </header>

        <section class="stats-grid">
          <div class="stat-card">
            <span class="stat-icon xp-icon"><svg class="icon stat-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>
            <div class="stat-info">
              <h3>Total XP</h3>
              <p class="stat-value">${num(st.xp)}</p>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon level-icon"><svg class="icon stat-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></span>
            <div class="stat-info">
              <h3>Level</h3>
              <p class="stat-value">${st.level}</p>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon streak-icon"><svg class="icon stat-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg></span>
            <div class="stat-info">
              <h3>Streak</h3>
              <p class="stat-value">${st.streak} day${st.streak === 1 ? '' : 's'}</p>
            </div>
          </div>
          <div class="stat-card">
            <span class="stat-icon lesson-icon"><svg class="icon stat-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg></span>
            <div class="stat-info">
              <h3>Lessons</h3>
              <p class="stat-value">${st.lessonsCompleted}</p>
            </div>
          </div>
        </section>

        <div class="dashboard-grid">
          <section class="dashboard-card study-heatmap-card">
            <h2>Study Activity</h2>
            <div class="heatmap-container" id="studyHeatmap">
              <!-- Heatmap generated via JS -->
            </div>
            <div class="heatmap-legend">
              <span>Less</span>
              <div class="legend-squares">
                <div class="heatmap-square level-0"></div>
                <div class="heatmap-square level-1"></div>
                <div class="heatmap-square level-2"></div>
                <div class="heatmap-square level-3"></div>
                <div class="heatmap-square level-4"></div>
              </div>
              <span>More</span>
            </div>
          </section>

          <section class="dashboard-card subject-progress-card">
            <h2>Subject Progress</h2>
            <div class="progress-bars">
              ${subjects
                .map((sub) => this.renderProgressBar(sub.name, Math.round(st.subjectProgress[sub.id] || 0), sub.color))
                .join('')}
            </div>
          </section>

          <section class="dashboard-card quiz-perf-card">
            <h2>Quiz Performance</h2>
            <div class="perf-stats">
              <div class="perf-stat">
                <span class="perf-label">Average Score</span>
                <span class="perf-value primary">${st.averageQuizScore}%</span>
              </div>
              <div class="perf-stat">
                <span class="perf-label">Best Score</span>
                <span class="perf-value success">${bestScore}%</span>
              </div>
              <div class="perf-stat">
                <span class="perf-label">Total Quizzes</span>
                <span class="perf-value">${st.quizzesTaken}</span>
              </div>
            </div>
          </section>

          <section class="dashboard-card study-time-card">
            <h2>Study Time (Last 7 Days)</h2>
            <div class="bar-chart" id="studyTimeChart">
              <!-- Bar chart generated via JS -->
            </div>
          </section>
        </div>
      </div>
    `;
    return createAppShell(html, 'progress');
  },

  renderProgressBar(subject, percentage, color) {
    return `
      <div class="progress-item">
        <div class="progress-header">
          <span class="progress-subject">${subject}</span>
          <span class="progress-percentage">${percentage}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${percentage}%; background-color: ${color};"></div>
        </div>
      </div>
    `;
  },

  mount(container) {
    this.renderHeatmap(container.querySelector('#studyHeatmap'));
    this.renderBarChart(container.querySelector('#studyTimeChart'));
  },

  renderHeatmap(container) {
    if (!container) return;
    let html = '';
    // Generate 12 columns (weeks) x 7 rows (days)
    for (let i = 0; i < 12; i++) {
      html += '<div class="heatmap-column">';
      for (let j = 0; j < 7; j++) {
        const level = Math.floor(Math.random() * 5); // 0-4
        html += `<div class="heatmap-square level-${level}" title="Study activity"></div>`;
      }
      html += '</div>';
    }
    container.innerHTML = html;
  },

  renderBarChart(container) {
    if (!container) return;
    // weeklyActivity is stored Sunday-first; present it Monday-first.
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const week = getStats().weeklyActivity;
    const data = [1, 2, 3, 4, 5, 6, 0].map((i) => week[i] || 0);
    const max = Math.max(1, ...data);

    let html = '';
    data.forEach((val, idx) => {
      const height = (val / max) * 100;
      html += `
        <div class="bar-container">
          <div class="bar" style="height: ${height}%;">
            <span class="bar-tooltip">${val} hr${val === 1 ? '' : 's'}</span>
          </div>
          <span class="bar-label">${days[idx]}</span>
        </div>
      `;
    });
    container.innerHTML = html;
  },

  unmount() {
    // Cleanup if necessary
  }
};
