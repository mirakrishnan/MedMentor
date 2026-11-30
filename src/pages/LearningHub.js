import { createAppShell } from '../components/layout/AppShell.js';
import { getSubjectsWithCounts } from '../data/subjects.js';
import { lessons } from '../data/lessons.js';
import { getStats } from '../utils/stats.js';
import '../styles/learning.css';

export default {
  render() {
    const renderSubjectCard = (subject) => {
      const subjectLessons = lessons.filter(l => l.subjectId === subject.id);
      
      const iconMap = {
        'heart': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
        'activity': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
        'pill': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>',
        'microscope': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
        'dna': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m17 6-2.5-2.5"/><path d="m14 8-1-1"/><path d="m7 18 2.5 2.5"/><path d="m3.5 14.5.5.5"/><path d="m20 9 .5.5"/><path d="m6.5 5.5.5.5"/><path d="m16.5 21.5.5.5"/><path d="m10 10-1.5-1.5"/></svg>'
      };

      const icon = iconMap[subject.icon] || iconMap['activity'];
      const btnText = subject.progress > 0 ? 'Continue' : 'Start';
      const firstLesson = subjectLessons[0] ? `#/lesson/${subjectLessons[0].id}` : '#';

      return `
        <div class="subject-card" style="--subj-color: ${subject.color}" data-id="${subject.id}" data-progress="${subject.progress}">
          <div class="subject-card-top"></div>
          <div class="subject-card-body">
            <div class="subject-icon-wrap" style="background-color: ${subject.color}15; color: ${subject.color}">
              ${icon}
            </div>
            <h3 class="subject-name">${subject.name}</h3>
            <p class="subject-desc">${subject.description}</p>
            
            <div class="subject-stats">
              <div class="stat">
                <span class="stat-val">${subject.lessonCount}</span>
                <span class="stat-label">Lessons</span>
              </div>
              <div class="stat">
                <span class="stat-val">${subject.progress}%</span>
                <span class="stat-label">Mastery</span>
              </div>
            </div>

            <div class="progress-bar-wrap">
              <div class="progress-bar" style="width: ${subject.progress}%"></div>
            </div>

            <a href="${firstLesson}" class="subject-btn">${btnText}</a>
          </div>
        </div>
      `;
    };

    const content = `
      <div class="learning-hub">
        <header class="hub-header">
          <h1>Learning Hub</h1>
          <p>Explore medical subjects and start your journey</p>
        </header>

        <div class="hub-filters">
          <div class="filter-group">
            <button class="filter-btn active" data-filter="all">All</button>
            <button class="filter-btn" data-filter="in-progress">In Progress</button>
            <button class="filter-btn" data-filter="not-started">Not Started</button>
          </div>
          <div class="search-box">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="text" id="subject-search" placeholder="Search subjects...">
          </div>
        </div>

        <div class="subjects-grid" id="subjects-container">
          ${getSubjectsWithCounts(lessons, getStats().subjectProgress).map(renderSubjectCard).join('')}
        </div>
      </div>
    `;

    return createAppShell(content, 'learning');
  },

  mount(container) {
    const searchInput = container.querySelector('#subject-search');
    const filterBtns = container.querySelectorAll('.filter-btn');
    const cards = container.querySelectorAll('.subject-card');

    const filterCards = () => {
      const searchTerm = searchInput.value.toLowerCase();
      const activeFilter = container.querySelector('.filter-btn.active').dataset.filter;

      cards.forEach(card => {
        const name = card.querySelector('.subject-name').textContent.toLowerCase();
        const progress = parseInt(card.dataset.progress);
        
        let matchesSearch = name.includes(searchTerm);
        let matchesFilter = true;

        if (activeFilter === 'in-progress') matchesFilter = progress > 0;
        if (activeFilter === 'not-started') matchesFilter = progress === 0;

        card.style.display = (matchesSearch && matchesFilter) ? 'flex' : 'none';
      });
    };

    searchInput.addEventListener('input', filterCards);

    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        filterCards();
      });
    });
  },

  unmount() {}
};
