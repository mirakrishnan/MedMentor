import '../styles/paywall.css';
import { createAppShell } from '../components/layout/AppShell.js';
import { quizzes } from '../data/quizzes.js';
import '../styles/quiz.css';

import { recordQuizResult } from '../utils/progress.js';
import {
  accessibleQuestions,
  canAccessQuiz,
  countPracticeQuestions,
  hasDailyAllowance,
  isPro,
  lockReason,
  questionsRemainingToday,
} from '../services/entitlements.js';
import { DailyLimitReached, Paywall } from '../components/ui/Paywall.js';

export default {
  render(params) {
    // Initial render is just a shell container. Content is injected by mount()
    return createAppShell(`
      <div class="quiz-container" id="quiz-root">
        <!-- Content injected by JS -->
      </div>
    `, 'learning');
  },

  mount(container, params) {
    const fullQuiz = quizzes.find(q => q.id === params.id) || quizzes[0];
    if (!fullQuiz) {
      container.querySelector('#quiz-root').innerHTML = '<h2>Quiz not found</h2>';
      return;
    }

    const root = container.querySelector('#quiz-root');

    // A whole quiz kind can be Pro-only (exams, drills). Show the paywall
    // rather than an empty quiz.
    if (!canAccessQuiz(fullQuiz)) {
      root.innerHTML = Paywall({
        title: `${fullQuiz.title} is a Pro quiz`,
        reason: lockReason(fullQuiz),
      });
      return;
    }

    // Otherwise run the quiz over the questions this plan may answer.
    const quiz = { ...fullQuiz, questions: accessibleQuestions(fullQuiz.questions) };
    const lockedCount = fullQuiz.questions.length - quiz.questions.length;

    if (!quiz.questions.length) {
      root.innerHTML = Paywall({
        title: `${fullQuiz.title} needs Pro`,
        reason: lockReason(fullQuiz),
      });
      return;
    }

    if (!hasDailyAllowance()) {
      root.innerHTML = DailyLimitReached();
      return;
    }
    
    // State
    let currentState = 'start'; // start, question, result
    let currentQuestionIndex = 0;
    let score = 0;
    const answerLog = [];
    let selectedOptionIndex = null;
    let isAnswerRevealed = false;
    // Guards against double-counting when the result view re-renders.
    let resultRecorded = false;
    let lastOutcome = null;

    const renderStart = () => {
      root.innerHTML = `
        <div class="quiz-start-view">
          <div class="quiz-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>
          </div>
          <h1>${quiz.title}</h1>
          <p>${quiz.questions.length} question${quiz.questions.length === 1 ? '' : 's'} to test your knowledge</p>
          ${lockedCount > 0 ? Paywall({ reason: `${lockedCount} more question${lockedCount === 1 ? ' is' : 's are'} Pro`, compact: true }) : ''}
          ${isPro() ? '' : `<p class="quiz-allowance">${questionsRemainingToday()} of today's free questions left</p>`}
          <button class="quiz-btn primary-btn" id="start-btn">Start Quiz</button>
        </div>
      `;
      root.querySelector('#start-btn').addEventListener('click', () => {
        currentState = 'question';
        renderQuestion();
      });
    };

    const renderQuestion = () => {
      const q = quiz.questions[currentQuestionIndex];
      const progress = ((currentQuestionIndex) / quiz.questions.length) * 100;
      
      const labels = ['A', 'B', 'C', 'D'];

      root.innerHTML = `
        <div class="quiz-q-view">
          <div class="quiz-header">
            <span class="q-counter">Question ${currentQuestionIndex + 1} of ${quiz.questions.length}</span>
            <div class="quiz-progress-wrap">
              <div class="quiz-progress-bar" style="width: ${progress}%"></div>
            </div>
          </div>
          
          <h2 class="q-text">${q.text}</h2>
          
          <div class="options-grid">
            ${q.options.map((opt, i) => `
              <button class="option-btn" data-index="${i}">
                <span class="opt-label">${labels[i]}</span>
                <span class="opt-text">${opt}</span>
                <span class="opt-icon"></span>
              </button>
            `).join('')}
          </div>

          <div class="feedback-area" style="display: none;">
            <div class="feedback-badge"></div>
            <p class="explanation-text">${q.explanation}</p>
            <button class="quiz-btn primary-btn" id="next-btn">
              ${currentQuestionIndex === quiz.questions.length - 1 ? 'See Results' : 'Next Question'}
            </button>
          </div>
        </div>
      `;

      const options = root.querySelectorAll('.option-btn');
      const feedbackArea = root.querySelector('.feedback-area');
      const feedbackBadge = root.querySelector('.feedback-badge');
      const nextBtn = root.querySelector('#next-btn');

      options.forEach(btn => {
        btn.addEventListener('click', () => {
          if (isAnswerRevealed) return;
          
          isAnswerRevealed = true;
          const selectedIdx = parseInt(btn.dataset.index);
          const isCorrect = selectedIdx === q.correctIndex;
          
          if (isCorrect) score++;

          // Keep the per-question outcome so recordQuizResult can store it;
          // the running score alone cannot say which questions were missed.
          answerLog.push({ questionId: q.id, correct: isCorrect });

          // Count against the free daily allowance as the question is
          // answered, not when the quiz ends — an abandoned quiz still
          // consumed the questions it showed.
          countPracticeQuestions(1);

          // Styling options
          options.forEach(obtn => {
            const idx = parseInt(obtn.dataset.index);
            obtn.classList.add('revealed');
            obtn.disabled = true;

            const iconSpan = obtn.querySelector('.opt-icon');
            if (idx === q.correctIndex) {
              obtn.classList.add('correct');
              iconSpan.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
            } else if (idx === selectedIdx && !isCorrect) {
              obtn.classList.add('wrong');
              iconSpan.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
            }
          });

          // Show feedback
          feedbackArea.style.display = 'block';
          if (isCorrect) {
            feedbackBadge.className = 'feedback-badge correct-badge';
            feedbackBadge.textContent = 'Correct!';
          } else {
            feedbackBadge.className = 'feedback-badge wrong-badge';
            feedbackBadge.textContent = 'Incorrect';
          }
        });
      });

      nextBtn.addEventListener('click', () => {
        isAnswerRevealed = false;
        const hasMore = currentQuestionIndex < quiz.questions.length - 1;

        // Running out of allowance mid-quiz still banks what was answered,
        // so the attempt counts rather than being thrown away.
        if (hasMore && !hasDailyAllowance()) {
          currentState = 'result';
          renderResult();
          root.insertAdjacentHTML('beforeend', DailyLimitReached());
          return;
        }

        if (hasMore) {
          currentQuestionIndex++;
          renderQuestion();
        } else {
          currentState = 'result';
          renderResult();
        }
      });
    };

    const renderResult = () => {
      // Score against questions actually answered, not the full set. A quiz
      // cut short by the daily allowance would otherwise record 3/3 correct
      // as 37% and store that as the student's best.
      const attempted = answerLog.length || quiz.questions.length;
      const percent = Math.round((score / attempted) * 100);

      // Persist the attempt once per completion, not on every re-render.
      let xp = 0;
      if (!resultRecorded) {
        resultRecorded = true;
        const outcome = recordQuizResult({
          answers: answerLog,
          quizId: quiz.id,
          correct: score,
          total: attempted,
        });
        xp = outcome.xpGained;
        lastOutcome = outcome;
      } else {
        xp = lastOutcome?.xpGained || 0;
      }
      
      let msg = 'Good effort!';
      if (percent >= 80) msg = 'Excellent work!';
      if (percent === 100) msg = 'Perfect score!';

      root.innerHTML = `
        <div class="quiz-result-view">
          <h2>${msg}</h2>
          
          <div class="score-circle-wrap">
            <svg viewBox="0 0 36 36" class="score-circle">
              <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <path class="circle-path" stroke-dasharray="${percent}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              <text x="18" y="20.5" class="score-text">${percent}%</text>
            </svg>
          </div>

          <div class="result-stats">
            <div class="r-stat">
              <span class="r-val">${score}/${attempted}</span>
              <span class="r-label">Correct</span>
            </div>
            <div class="r-stat">
              <span class="r-val xp">+${xp}</span>
              <span class="r-label">XP Earned</span>
            </div>
          </div>

          <div class="result-actions">
            <button class="quiz-btn secondary-btn" id="retry-btn">Try Again</button>
            <a href="#/learning" class="quiz-btn primary-btn">Back to Hub</a>
          </div>
        </div>
      `;

      root.querySelector('#retry-btn').addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        resultRecorded = false;
        lastOutcome = null;
        isAnswerRevealed = false;
        currentState = 'question';
        renderQuestion();
      });
    };

    // Start
    renderStart();
  },

  unmount() {}
};
