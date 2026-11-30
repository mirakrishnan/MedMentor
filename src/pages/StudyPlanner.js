import '../styles/planner.css';
import { createAppShell } from '../components/layout/AppShell.js';

export default {
  render() {
    const html = `
      <div class="planner-page">
        <header class="page-header">
          <h1>Study Planner</h1>
          <p>Organize your tasks and stay on track with your goals.</p>
        </header>

        <div class="planner-grid">
          <!-- Left Column -->
          <div class="planner-left">
            <section class="planner-card countdown-card">
              <div class="countdown-content">
                <h2>MCAT Exam</h2>
                <div class="days-left">
                  <span class="days-number">87</span>
                  <span class="days-label">Days Left</span>
                </div>
              </div>
            </section>

            <section class="planner-card daily-goal-card">
              <h2>Daily Goal</h2>
              <div class="goal-progress-circle">
                <svg viewBox="0 0 36 36" class="circular-chart primary">
                  <path class="circle-bg"
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path class="circle"
                    stroke-dasharray="75, 100"
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <text x="18" y="20.35" class="percentage">75%</text>
                </svg>
              </div>
              <p class="goal-text">3 hrs / 4 hrs completed</p>
            </section>

            <section class="planner-card ai-suggestions-card">
              <div class="card-header">
                <h2>AI Suggestions</h2>
                <span class="ai-icon"><svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg></span>
              </div>
              <ul class="suggestion-list">
                <li>Focus on Cardiology flashcards today.</li>
                <li>You're performing well in Anatomy, try a practice quiz.</li>
                <li>Review the Nervous System notes from last week.</li>
              </ul>
            </section>
          </div>

          <!-- Right Column -->
          <div class="planner-right">
            <section class="planner-card tasks-card">
              <h2>Today's Tasks</h2>
              <div class="task-list">
                <label class="task-item">
                  <input type="checkbox" checked>
                  <span class="task-text">Review Cardiology Lecture</span>
                  <span class="task-time">10:00 AM</span>
                </label>
                <label class="task-item">
                  <input type="checkbox">
                  <span class="task-text">Complete Anatomy Flashcards (50)</span>
                  <span class="task-time">1:00 PM</span>
                </label>
                <label class="task-item">
                  <input type="checkbox">
                  <span class="task-text">Practice Quiz: Respiratory System</span>
                  <span class="task-time">3:30 PM</span>
                </label>
                <label class="task-item">
                  <input type="checkbox">
                  <span class="task-text">Read Chapter 4: Neurology</span>
                  <span class="task-time">7:00 PM</span>
                </label>
              </div>
            </section>

            <section class="planner-card calendar-card">
              <h2>Weekly Overview</h2>
              <div class="calendar-grid">
                <div class="cal-col">
                  <div class="cal-day">Mon</div>
                  <div class="cal-block" style="background: var(--color-primary); opacity: 0.8">Cardio</div>
                  <div class="cal-block" style="background: #10b981; opacity: 0.6">Quiz</div>
                </div>
                <div class="cal-col">
                  <div class="cal-day">Tue</div>
                  <div class="cal-block" style="background: #f59e0b; opacity: 0.9">Neuro</div>
                </div>
                <div class="cal-col active-day">
                  <div class="cal-day">Wed</div>
                  <div class="cal-block" style="background: var(--color-primary); opacity: 1">Anatomy</div>
                  <div class="cal-block" style="background: #ef4444; opacity: 0.8">Flashcards</div>
                </div>
                <div class="cal-col">
                  <div class="cal-day">Thu</div>
                  <div class="cal-block" style="background: #10b981; opacity: 0.7">Patho</div>
                </div>
                <div class="cal-col">
                  <div class="cal-day">Fri</div>
                  <div class="cal-block" style="background: var(--color-primary); opacity: 0.9">Review</div>
                </div>
                <div class="cal-col">
                  <div class="cal-day">Sat</div>
                  <div class="cal-block" style="background: #8b5cf6; opacity: 0.8">Mock Exam</div>
                </div>
                <div class="cal-col">
                  <div class="cal-day">Sun</div>
                  <div class="cal-block empty-block">Rest</div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    `;
    return createAppShell(html, 'planner');
  },

  mount(container) {},
  unmount() {}
};
