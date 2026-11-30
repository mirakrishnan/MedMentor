import '../styles/auth.css';
import { icon, $, $$ } from '../utils/dom.js';
import { userStore } from '../store.js';

let listeners = [];
let currentStep = 1;

export default {
  render(params) {
    const user = userStore.get().user;
    const name = user ? user.name.split(' ')[0] : 'there';
    
    return `
      <div class="onboarding-page">
        <header class="onboarding-header">
          <a href="#" class="auth-brand-logo" style="color: var(--text-primary);">
            ${icon('stethoscope', 24, 2)}
            MedMentor<span style="color: var(--color-teal-500);">AI</span>
          </a>
          <div class="onboarding-progress">
            <div class="onboarding-progress-step active" id="prog-1"></div>
            <div class="onboarding-progress-step" id="prog-2"></div>
            <div class="onboarding-progress-step" id="prog-3"></div>
            <div class="onboarding-progress-step" id="prog-4"></div>
          </div>
        </header>

        <main class="onboarding-content">
          <!-- Step 1 -->
          <div class="onboarding-step-container" id="step-1">
            <h2 class="onboarding-title">What best describes you?</h2>
            <div class="onboarding-grid" id="role-grid">
              <div class="onboarding-card" data-role="Pre-med">
                ${icon('book-open', 32)}
                <span class="onboarding-card-title">Pre-med</span>
              </div>
              <div class="onboarding-card" data-role="Medical Student">
                ${icon('stethoscope', 32)}
                <span class="onboarding-card-title">Medical Student</span>
              </div>
              <div class="onboarding-card" data-role="Nursing">
                ${icon('heart', 32)}
                <span class="onboarding-card-title">Nursing</span>
              </div>
              <div class="onboarding-card" data-role="PA">
                ${icon('activity', 32)}
                <span class="onboarding-card-title">PA</span>
              </div>
              <div class="onboarding-card" data-role="Biology">
                ${icon('dna', 32)}
                <span class="onboarding-card-title">Biology</span>
              </div>
              <div class="onboarding-card" data-role="HOSA">
                ${icon('award', 32)}
                <span class="onboarding-card-title">HOSA</span>
              </div>
              <div class="onboarding-card" data-role="Lifelong Learner">
                ${icon('globe', 32)}
                <span class="onboarding-card-title">Lifelong Learner</span>
              </div>
            </div>
            
            <div class="onboarding-nav">
              <div></div>
              <button class="onboarding-btn-next" id="next-1" disabled>Continue</button>
            </div>
          </div>

          <!-- Step 2 -->
          <div class="onboarding-step-container" id="step-2" style="display: none;">
            <h2 class="onboarding-title">What subjects interest you?</h2>
            <div class="onboarding-chips" id="subject-chips">
              <div class="onboarding-chip" data-subject="Anatomy">Anatomy</div>
              <div class="onboarding-chip" data-subject="Physiology">Physiology</div>
              <div class="onboarding-chip" data-subject="Pharmacology">Pharmacology</div>
              <div class="onboarding-chip" data-subject="Pathology">Pathology</div>
              <div class="onboarding-chip" data-subject="Biochemistry">Biochemistry</div>
              <div class="onboarding-chip" data-subject="Microbiology">Microbiology</div>
              <div class="onboarding-chip" data-subject="Immunology">Immunology</div>
              <div class="onboarding-chip" data-subject="Cardiology">Cardiology</div>
              <div class="onboarding-chip" data-subject="Neurology">Neurology</div>
            </div>
            
            <div class="onboarding-nav">
              <button class="onboarding-btn-back" id="back-2">Back</button>
              <button class="onboarding-btn-next" id="next-2" disabled>Continue</button>
            </div>
          </div>

          <!-- Step 3 -->
          <div class="onboarding-step-container" id="step-3" style="display: none;">
            <h2 class="onboarding-title">Set your daily goal</h2>
            <p style="color: var(--text-secondary); margin-bottom: 24px;">Consistency is key to mastering medicine.</p>
            <div style="max-width: 400px; margin: 0 auto;" id="goal-container">
              <button class="onboarding-goal-btn" data-goal="10">
                <span class="onboarding-goal-time">10 min / day</span>
                <span class="onboarding-goal-desc">Casual learner. Great for reviewing a few concepts.</span>
              </button>
              <button class="onboarding-goal-btn" data-goal="20">
                <span class="onboarding-goal-time">20 min / day</span>
                <span class="onboarding-goal-desc">Steady progress. Recommended for most students.</span>
              </button>
              <button class="onboarding-goal-btn" data-goal="30">
                <span class="onboarding-goal-time">30 min / day</span>
                <span class="onboarding-goal-desc">Dedicated prep. Ideal for upcoming exams.</span>
              </button>
              <button class="onboarding-goal-btn" data-goal="60">
                <span class="onboarding-goal-time">60 min / day</span>
                <span class="onboarding-goal-desc">Intensive study. Master material quickly.</span>
              </button>
            </div>
            
            <div class="onboarding-nav">
              <button class="onboarding-btn-back" id="back-3">Back</button>
              <button class="onboarding-btn-next" id="next-3" disabled>Continue</button>
            </div>
          </div>

          <!-- Step 4 -->
          <div class="onboarding-step-container" id="step-4" style="display: none;">
            <div style="margin-bottom: 24px; color: var(--color-teal-500);">
              ${icon('sparkles', 64)}
            </div>
            <h2 class="onboarding-title" style="margin-bottom: 16px;">Welcome to MedMentor, ${name}!</h2>
            <p style="color: var(--text-secondary); font-size: 1.1rem; max-width: 500px; margin: 0 auto 40px;">
              Your personalized curriculum is ready. We've curated the best flashcards and questions based on your profile.
            </p>
            
            <button class="onboarding-btn-next" id="finish-btn" style="font-size: 1.1rem; padding: 12px 32px;">Start Learning</button>
          </div>
        </main>
      </div>
    `;
  },
  
  mount(container, params) {
    currentStep = 1;
    
    const showStep = (step) => {
      [1, 2, 3, 4].forEach(s => {
        const el = $(`#step-${s}`);
        if (el) el.style.display = s === step ? 'block' : 'none';
        
        const prog = $(`#prog-${s}`);
        if (prog) {
          if (s < step) {
            prog.className = 'onboarding-progress-step completed';
          } else if (s === step) {
            prog.className = 'onboarding-progress-step active';
          } else {
            prog.className = 'onboarding-progress-step';
          }
        }
      });
      currentStep = step;
      
      if (step === 4) {
        createConfetti();
      }
    };

    // Step 1 logic
    const roleCards = $$('.onboarding-card');
    const next1 = $('#next-1');
    roleCards.forEach(card => {
      const handleRoleClick = () => {
        roleCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        next1.disabled = false;
      };
      card.addEventListener('click', handleRoleClick);
      listeners.push({ type: 'click', target: card, fn: handleRoleClick });
    });
    
    if (next1) {
      const handleNext1 = () => showStep(2);
      next1.addEventListener('click', handleNext1);
      listeners.push({ type: 'click', target: next1, fn: handleNext1 });
    }

    // Step 2 logic
    const chips = $$('.onboarding-chip');
    const next2 = $('#next-2');
    const back2 = $('#back-2');
    chips.forEach(chip => {
      const handleChipClick = () => {
        chip.classList.toggle('selected');
        const selectedCount = $$('.onboarding-chip.selected').length;
        next2.disabled = selectedCount === 0;
      };
      chip.addEventListener('click', handleChipClick);
      listeners.push({ type: 'click', target: chip, fn: handleChipClick });
    });

    if (next2) {
      const handleNext2 = () => showStep(3);
      next2.addEventListener('click', handleNext2);
      listeners.push({ type: 'click', target: next2, fn: handleNext2 });
    }
    if (back2) {
      const handleBack2 = () => showStep(1);
      back2.addEventListener('click', handleBack2);
      listeners.push({ type: 'click', target: back2, fn: handleBack2 });
    }

    // Step 3 logic
    const goalBtns = $$('.onboarding-goal-btn');
    const next3 = $('#next-3');
    const back3 = $('#back-3');
    goalBtns.forEach(btn => {
      const handleGoalClick = () => {
        goalBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        next3.disabled = false;
      };
      btn.addEventListener('click', handleGoalClick);
      listeners.push({ type: 'click', target: btn, fn: handleGoalClick });
    });

    if (next3) {
      const handleNext3 = () => showStep(4);
      next3.addEventListener('click', handleNext3);
      listeners.push({ type: 'click', target: next3, fn: handleNext3 });
    }
    if (back3) {
      const handleBack3 = () => showStep(2);
      back3.addEventListener('click', handleBack3);
      listeners.push({ type: 'click', target: back3, fn: handleBack3 });
    }

    // Step 4 logic
    const finishBtn = $('#finish-btn');
    if (finishBtn) {
      const handleFinish = () => {
        userStore.set({ onboardingComplete: true });
        window.location.hash = '#/dashboard';
      };
      finishBtn.addEventListener('click', handleFinish);
      listeners.push({ type: 'click', target: finishBtn, fn: handleFinish });
    }
    
    function createConfetti() {
      for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = -10 + 'px';
        confetti.style.backgroundColor = ['#14b8a6', '#0ea5e9', '#8b5cf6', '#f59e0b', '#ef4444'][Math.floor(Math.random() * 5)];
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
          { transform: `translate3d(0,0,0) rotate(0)`, opacity: 1 },
          { transform: `translate3d(${Math.random()*200 - 100}px, ${window.innerHeight}px, 0) rotate(${Math.random()*720}deg)`, opacity: 0 }
        ], {
          duration: Math.random() * 2000 + 1500,
          easing: 'cubic-bezier(.37,0,.63,1)',
          fill: 'forwards'
        });
        
        animation.onfinish = () => confetti.remove();
      }
    }
  },
  
  unmount() {
    listeners.forEach(({ type, target, fn }) => {
      target.removeEventListener(type, fn);
    });
    listeners = [];
  }
};
