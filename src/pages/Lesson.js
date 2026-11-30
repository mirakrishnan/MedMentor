import { createAppShell } from '../components/layout/AppShell.js';
import { lessonById, lessons } from '../data/lessons.js';
import { subjects } from '../data/subjects.js';
import { quizzes } from '../data/quizzes.js';
import { questionBank, shuffle } from '../data/questions/index.js';
import { accessibleQuestions } from '../services/entitlements.js';
import {
  isLessonComplete,
  recordLessonComplete,
  recordLessonOpened,
  recordPracticeAnswer,
} from '../utils/progress.js';
import { scrollToElement } from '../utils/animate.js';
import { escapeHtml } from '../components/ui/helpers.js';
import { icon } from '../utils/dom.js';
import '../styles/lesson.css';

/** How many bank questions to show inside a lesson. */
const CHECK_COUNT = 3;

/**
 * Lesson text is authored with **bold** and *italic* (organism names).
 * Everything is escaped first, so only those two markers become markup.
 */
function rich(text) {
  return escapeHtml(text || '')
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');
}

/** Blank-line-separated paragraphs. */
function paragraphs(text) {
  return String(text || '')
    .split(/\n\s*\n/)
    .map((p) => `<p>${rich(p.trim())}</p>`)
    .join('');
}

/** Stable small integer from a string, to seed the question shuffle. */
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h) || 1;
}

/**
 * Questions for "Check your understanding". Drawn from the lesson's own
 * practice topics, limited to what the student's plan includes, and seeded by
 * lesson id so the same lesson shows the same questions rather than a new set
 * on every visit.
 */
function practiceFor(lesson) {
  const topics = new Set(lesson.practice || []);
  const pool = questionBank.filter((q) => topics.has(`${q.subjectId}/${q.topic}`));
  const open = accessibleQuestions(pool);
  // Foundation and intermediate first: the check follows a first read.
  const rank = { foundation: 0, intermediate: 1, advanced: 2 };
  const picked = shuffle(open, hash(lesson.id))
    .sort((a, b) => rank[a.difficulty] - rank[b.difficulty])
    .slice(0, CHECK_COUNT);
  return { questions: picked, locked: pool.length - open.length };
}

const CALLOUTS = {
  keypoint: { icon: 'info', badge: 'Key point' },
  'clinical-pearl': { icon: 'stethoscope', fallback: 'activity', badge: 'Clinical pearl' },
  mnemonic: { icon: 'lightbulb', fallback: 'zap', badge: 'Memory trick' },
  'common-mistake': { icon: 'alert-triangle', badge: 'Watch out' },
};

function renderSection(section, index) {
  const id = `sec-${index}`;
  const t = section.type;

  if (CALLOUTS[t]) {
    const c = CALLOUTS[t];
    return `
      <section class="lesson-callout lesson-callout--${t}" aria-labelledby="${id}">
        <div class="lesson-callout__head">
          <span class="lesson-callout__icon" aria-hidden="true">${icon(c.icon, 18) || icon(c.fallback || 'info', 18)}</span>
          <span class="lesson-callout__badge">${c.badge}</span>
        </div>
        <h3 id="${id}">${escapeHtml(section.title)}</h3>
        ${paragraphs(section.content)}
      </section>`;
  }

  if (t === 'table') {
    return `
      <section class="lesson-section" aria-labelledby="${id}">
        <h3 id="${id}">${escapeHtml(section.title)}</h3>
        <div class="lesson-table-wrap" tabindex="0" role="region" aria-labelledby="${id}">
          <table class="lesson-table">
            <thead><tr>${section.headers.map((h) => `<th scope="col">${rich(h)}</th>`).join('')}</tr></thead>
            <tbody>
              ${section.rows
                .map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<th scope="row">${rich(cell)}</th>` : `<td>${rich(cell)}</td>`)).join('')}</tr>`)
                .join('')}
            </tbody>
          </table>
        </div>
        ${section.caption ? `<p class="lesson-table__caption">${rich(section.caption)}</p>` : ''}
      </section>`;
  }

  if (t === 'steps') {
    return `
      <section class="lesson-section" aria-labelledby="${id}">
        <h3 id="${id}">${escapeHtml(section.title)}</h3>
        ${section.intro ? `<p>${rich(section.intro)}</p>` : ''}
        <ol class="lesson-steps">
          ${section.items
            .map((item) => `
            <li class="lesson-steps__item">
              <span class="lesson-steps__label">${rich(item.label)}</span>
              <span class="lesson-steps__detail">${rich(item.detail)}</span>
            </li>`)
            .join('')}
        </ol>
      </section>`;
  }

  if (t === 'case') {
    // Active recall: the answer stays hidden until the student has had a go.
    return `
      <section class="lesson-case" aria-labelledby="${id}">
        <div class="lesson-callout__head">
          <span class="lesson-callout__icon" aria-hidden="true">${icon('user', 18)}</span>
          <span class="lesson-callout__badge">Clinical case</span>
        </div>
        <h3 id="${id}">${escapeHtml(section.title)}</h3>
        <p class="lesson-case__vignette">${rich(section.vignette)}</p>
        <p class="lesson-case__question"><strong>${rich(section.question)}</strong></p>
        <button type="button" class="lesson-case__reveal" aria-expanded="false" aria-controls="${id}-answer" data-reveal>
          Think it through, then show the answer
        </button>
        <div class="lesson-case__answer" id="${id}-answer" hidden>${paragraphs(section.answer)}</div>
      </section>`;
  }

  // text
  return `
    <section class="lesson-section" aria-labelledby="${id}">
      <h3 id="${id}">${escapeHtml(section.title)}</h3>
      ${paragraphs(section.content)}
    </section>`;
}

function renderCheck(q, index) {
  const name = `check-${index}`;
  return `
    <fieldset class="lesson-check" data-check data-question="${escapeHtml(q.id)}" data-answer="${q.correctIndex}">
      <legend class="lesson-check__question"><span class="lesson-check__num">${index + 1}.</span> ${rich(q.text)}</legend>
      <div class="lesson-check__options">
        ${q.options
          .map((opt, i) => `
          <button type="button" class="lesson-check__option" data-option="${i}" name="${name}">${rich(opt)}</button>`)
          .join('')}
      </div>
      <p class="lesson-check__feedback" aria-live="polite" hidden></p>
      <p class="lesson-check__explanation" hidden>${rich(q.explanation)}</p>
    </fieldset>`;
}

function completeControl(lesson, done) {
  return done
    ? `<div class="lesson-complete lesson-complete--done" data-complete-area>
         <span class="lesson-complete__tick" aria-hidden="true">${icon('check', 18)}</span>
         <span>Lesson complete</span>
       </div>`
    : `<div class="lesson-complete" data-complete-area>
         <button type="button" class="lesson-complete__btn" data-complete>
           ${icon('check', 18)} Mark lesson complete <span class="lesson-complete__xp">+${lesson.xpReward} XP</span>
         </button>
       </div>`;
}

export default {
  render(params) {
    const lesson = lessonById(params.id);
    if (!lesson) {
      return createAppShell(
        '<div class="lesson-missing"><h1>Lesson not found</h1><p><a href="#/learning">Back to the Learning Hub</a></p></div>',
        'learning'
      );
    }

    const subject = subjects.find((s) => s.id === lesson.subjectId) || { color: '#3B82F6', name: 'Unknown' };
    const done = isLessonComplete(lesson.id);
    const { questions, locked } = practiceFor(lesson);

    // Every topic quiz this lesson practises. Lessons used to look their quiz
    // up by lessonId, which only 4 of 30 had, so 26 said "No quiz".
    const practice = new Set(lesson.practice || []);
    const topicQuizzes = quizzes.filter((q) => q.kind === 'topic' && practice.has(`${q.subjectId}/${q.topic}`));

    const siblings = lessons
      .filter((l) => l.subjectId === lesson.subjectId)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    const idx = siblings.findIndex((l) => l.id === lesson.id);
    const prev = idx > 0 ? siblings[idx - 1] : null;
    const next = idx > -1 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

    const related = (lesson.relatedLessons || []).map(lessonById).filter(Boolean);

    const toc = [
      { href: 'lesson-objectives', title: 'What you will learn' },
      ...lesson.sections.map((s, i) => ({ href: `sec-${i}`, title: s.title })),
      { href: 'lesson-summary', title: 'High-yield recap' },
      ...(questions.length ? [{ href: 'lesson-check', title: 'Check your understanding' }] : []),
    ];

    const content = `
      <div class="lesson-layout">
        <div class="lesson-main">
          <header class="lesson-header">
            <div class="subject-badge" style="background-color: ${subject.color}20; color: color-mix(in srgb, ${subject.color} 72%, #000)">
              ${escapeHtml(subject.name)}
            </div>
            <h1>${escapeHtml(lesson.title)}</h1>
            <p class="lesson-description">${escapeHtml(lesson.description)}</p>
            <div class="lesson-meta">
              <span class="difficulty-badge diff-${escapeHtml(lesson.difficulty)}">${escapeHtml(lesson.difficulty)}</span>
              <span class="meta-item">${icon('clock', 16)} ${lesson.estimatedMinutes} min</span>
              <span class="meta-item xp-item">${icon('zap', 16)} ${lesson.xpReward} XP</span>
              ${done ? `<span class="meta-item lesson-done-badge" data-done-badge>${icon('check', 16)} Completed</span>` : ''}
            </div>
          </header>

          <div class="lesson-progress-wrap">
            <div class="lesson-progress-bar" id="reading-progress"></div>
          </div>

          <article class="lesson-content">
            <section class="lesson-objectives" aria-labelledby="lesson-objectives">
              <h2 id="lesson-objectives">What you will learn</h2>
              <ul>${lesson.objectives.map((o) => `<li>${rich(o)}</li>`).join('')}</ul>
            </section>

            ${lesson.sections.map(renderSection).join('')}

            <section class="lesson-summary" aria-labelledby="lesson-summary">
              <h2 id="lesson-summary">${icon('star', 18)} High-yield recap</h2>
              <ul>${lesson.summary.map((s) => `<li>${rich(s)}</li>`).join('')}</ul>
            </section>

            ${questions.length ? `
            <section class="lesson-checks" aria-labelledby="lesson-check">
              <h2 id="lesson-check">Check your understanding</h2>
              <p class="lesson-checks__intro">Answer from memory before looking back — retrieving it is what makes it stick. These don't use your daily quiz allowance.</p>
              ${questions.map(renderCheck).join('')}
              ${locked > 0 ? `<p class="lesson-checks__locked">${icon('lock', 14)} ${locked} more question${locked === 1 ? '' : 's'} on this topic with <a href="#/subscription">Pro</a>.</p>` : ''}
            </section>` : ''}
          </article>

          <div class="lesson-footer">
            ${completeControl(lesson, done)}
            ${topicQuizzes.length ? `
            <div class="lesson-quizzes">
              <span class="lesson-quizzes__label">Practise this topic</span>
              ${topicQuizzes.map((q) => `
                <a href="#/quiz/${escapeHtml(q.id)}" class="lesson-quizzes__link">
                  ${icon('edit', 16)} ${escapeHtml(q.title)} quiz
                  <span class="lesson-quizzes__count">${q.questions.length} questions</span>
                </a>`).join('')}
            </div>` : ''}
          </div>

          ${related.length ? `
          <section class="lesson-related">
            <h3 class="lesson-related__title">Related lessons</h3>
            <div class="lesson-related__list">
              ${related.map((r) => `
                <a href="#/lesson/${escapeHtml(r.id)}" class="lesson-related__item">
                  <span class="lesson-related__name">${escapeHtml(r.title)}</span>
                  <span class="lesson-related__meta">${r.estimatedMinutes} min${isLessonComplete(r.id) ? ' · Completed' : ''}</span>
                </a>`).join('')}
            </div>
          </section>` : ''}

          <nav class="lesson-pager" aria-label="Lesson navigation">
            ${prev
              ? `<a href="#/lesson/${escapeHtml(prev.id)}" class="lesson-pager__link lesson-pager__link--prev">
                   ${icon('arrow-left', 16)}
                   <span><span class="lesson-pager__dir">Previous</span><span class="lesson-pager__name">${escapeHtml(prev.title)}</span></span>
                 </a>`
              : '<span></span>'}
            ${next
              ? `<a href="#/lesson/${escapeHtml(next.id)}" class="lesson-pager__link lesson-pager__link--next">
                   <span><span class="lesson-pager__dir">Next</span><span class="lesson-pager__name">${escapeHtml(next.title)}</span></span>
                   ${icon('arrow-right', 16)}
                 </a>`
              : '<span></span>'}
          </nav>
        </div>

        <aside class="lesson-sidebar" aria-label="Lesson contents">
          <div class="toc-card">
            <h3>Contents</h3>
            <ul class="toc-list">
              ${toc.map((t) => `<li><a href="#${t.href}" class="toc-link" data-toc="${t.href}">${escapeHtml(t.title)}</a></li>`).join('')}
            </ul>
          </div>
        </aside>
      </div>
    `;

    return createAppShell(content, 'learning');
  },

  mount(container, params) {
    const lesson = lessonById(params?.id);
    if (!lesson) return;
    recordLessonOpened(lesson.id);

    const root = container.querySelector('.lesson-main');
    const progressBar = container.querySelector('#reading-progress');

    // Reading progress
    if (root && progressBar) {
      const update = () => {
        const max = document.body.offsetHeight - window.innerHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 100;
        progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      };
      window.addEventListener('scroll', update, { passive: true });
      update();
      this._scroll = update;
    }

    const onClick = (e) => {
      // Contents links
      const toc = e.target.closest('[data-toc]');
      if (toc) {
        e.preventDefault();
        const target = document.getElementById(toc.dataset.toc);
        if (target) scrollToElement(target);
        return;
      }

      // Case answers
      const reveal = e.target.closest('[data-reveal]');
      if (reveal) {
        const answer = document.getElementById(reveal.getAttribute('aria-controls'));
        if (answer) {
          answer.hidden = false;
          reveal.setAttribute('aria-expanded', 'true');
          reveal.hidden = true;
        }
        return;
      }

      // Check-your-understanding answers
      const option = e.target.closest('[data-option]');
      if (option) {
        const check = option.closest('[data-check]');
        if (!check || check.dataset.answered) return;
        check.dataset.answered = 'true';

        const chosen = Number(option.dataset.option);
        const correctIndex = Number(check.dataset.answer);
        const correct = chosen === correctIndex;

        check.querySelectorAll('[data-option]').forEach((btn) => {
          const i = Number(btn.dataset.option);
          btn.disabled = true;
          if (i === correctIndex) btn.classList.add('is-correct');
          else if (i === chosen) btn.classList.add('is-wrong');
        });
        const feedback = check.querySelector('.lesson-check__feedback');
        feedback.textContent = correct ? 'Correct.' : 'Not quite — the correct answer is highlighted.';
        feedback.classList.add(correct ? 'is-correct' : 'is-wrong');
        feedback.hidden = false;
        check.querySelector('.lesson-check__explanation').hidden = false;

        recordPracticeAnswer({ questionId: check.dataset.question, correct });
        return;
      }

      // Completion
      if (e.target.closest('[data-complete]')) {
        const result = recordLessonComplete({ lessonId: lesson.id, xp: lesson.xpReward });
        const area = container.querySelector('[data-complete-area]');
        if (area) {
          area.outerHTML = completeControl(lesson, true).replace(
            '<span>Lesson complete</span>',
            `<span>Lesson complete${result?.xpGained ? ` — +${result.xpGained} XP` : ''}</span>`
          );
        }
        const meta = container.querySelector('.lesson-meta');
        if (meta && !meta.querySelector('[data-done-badge]')) {
          meta.insertAdjacentHTML(
            'beforeend',
            `<span class="meta-item lesson-done-badge" data-done-badge>${icon('check', 16)} Completed</span>`
          );
        }
      }
    };

    container.addEventListener('click', onClick);
    this._container = container;
    this._click = onClick;
  },

  unmount() {
    if (this._scroll) window.removeEventListener('scroll', this._scroll);
    this._container?.removeEventListener('click', this._click);
    this._scroll = this._click = this._container = null;
  },
};
