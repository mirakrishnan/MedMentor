import '../styles/landing.css';
import { icon, $ } from '../utils/dom.js';

let listeners = [];

export default {
  render(params) {
    return `
      <main id="main-content" class="page-main">
      <div class="landing">
        <nav class="landing-nav" id="landing-nav">
          <a href="#" class="landing-nav-logo">
            ${icon('stethoscope', 28, 2)}
            MedMentor<span>AI</span>
          </a>
          <div class="landing-nav-links">
            <a href="#features" class="landing-nav-link">Features</a>
            <a href="#how-it-works" class="landing-nav-link">How It Works</a>
            <a href="#testimonials" class="landing-nav-link">Testimonials</a>
          </div>
          <div class="landing-nav-actions">
            <a href="#/signin" class="landing-btn-signin">Sign In</a>
            <a href="#/signup" class="landing-btn-getstarted">Get Started</a>
          </div>
        </nav>

        <section class="landing-hero">
          <svg class="landing-floating-element" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"></path></svg>
          <svg class="landing-floating-element" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"></path></svg>
          <svg class="landing-floating-element" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
          <svg class="landing-floating-element" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.5 19 12l-6-6-8.5 8.5a4.24 4.24 0 0 0 0 6 4.24 4.24 0 0 0 6 0z"></path><path d="m14.5 9.5-4 4"></path></svg>

          <div class="landing-hero-content">
            <h1 class="landing-hero-title">
              Master Medicine.
              <span class="landing-hero-title-line2">One Concept at a Time.</span>
            </h1>
            <p class="landing-hero-subtitle">
              The world's most advanced AI-powered medical education platform. Adaptive flashcards, personalized study plans, and interactive quizzes designed for modern healthcare students.
            </p>
            <div class="landing-hero-actions">
              <a href="#/signup" class="landing-btn-primary">Start Learning Free</a>
              <a href="#features" class="landing-btn-outline">Explore Features</a>
            </div>
          </div>
        </section>

        <section class="landing-stats">
          <div class="landing-stat-item">
            <div class="landing-stat-value" data-target="500000">0</div>
            <div class="landing-stat-label">Students</div>
          </div>
          <div class="landing-stat-item">
            <div class="landing-stat-value" data-target="10000">0</div>
            <div class="landing-stat-label">Flashcards</div>
          </div>
          <div class="landing-stat-item">
            <div class="landing-stat-value" data-target="50">0</div>
            <div class="landing-stat-label">Subjects</div>
          </div>
          <div class="landing-stat-item">
            <div class="landing-stat-value" data-target="98" data-suffix="%">0</div>
            <div class="landing-stat-label">Satisfaction</div>
          </div>
        </section>

        <section id="features" class="landing-features">
          <h2 class="landing-section-title">Why Students Love MedMentor</h2>
          <div class="landing-features-grid">
            <div class="landing-feature-card">
              <div class="landing-feature-icon">${icon('brain', 24)}</div>
              <h3 class="landing-feature-title">Spaced Repetition</h3>
              <p class="landing-feature-desc">Our smart algorithm ensures you review concepts exactly when you're about to forget them, maximizing retention.</p>
            </div>
            <div class="landing-feature-card">
              <div class="landing-feature-icon">${icon('target', 24)}</div>
              <h3 class="landing-feature-title">Personalized Plans</h3>
              <p class="landing-feature-desc">Tell us your exam date and we'll create a daily schedule that covers exactly what you need to know.</p>
            </div>
            <div class="landing-feature-card">
              <div class="landing-feature-icon">${icon('activity', 24)}</div>
              <h3 class="landing-feature-title">High-Yield Content</h3>
              <p class="landing-feature-desc">Focus on what matters most. Our content is curated by top medical professionals for board relevance.</p>
            </div>
            <div class="landing-feature-card">
              <div class="landing-feature-icon">${icon('bar-chart', 24)}</div>
              <h3 class="landing-feature-title">Detailed Analytics</h3>
              <p class="landing-feature-desc">Track your mastery across different subjects and identify weak points before test day.</p>
            </div>
            <div class="landing-feature-card">
              <div class="landing-feature-icon">${icon('smartphone', 24)}</div>
              <h3 class="landing-feature-title">Learn Anywhere</h3>
              <p class="landing-feature-desc">Seamless sync across web, tablet, and mobile. Study on the commute, in the library, or on the wards.</p>
            </div>
            <div class="landing-feature-card">
              <div class="landing-feature-icon">${icon('users', 24)}</div>
              <h3 class="landing-feature-title">Community Driven</h3>
              <p class="landing-feature-desc">Join study groups, share decks, and compete on leaderboards with students worldwide.</p>
            </div>
          </div>
        </section>

        <section id="how-it-works" class="landing-how">
          <h2 class="landing-section-title" style="color: #fff;">How It Works</h2>
          <div class="landing-timeline">
            <div class="landing-timeline-step">
              <div class="landing-timeline-number">1</div>
              <h3 class="landing-timeline-title">Tell us your goals</h3>
              <p class="landing-timeline-desc">Select your field of study, current level, and upcoming exams. MedMentor tailors the curriculum to you.</p>
            </div>
            <div class="landing-timeline-step">
              <div class="landing-timeline-number">2</div>
              <h3 class="landing-timeline-title">Study actively</h3>
              <p class="landing-timeline-desc">Engage with high-yield flashcards, interactive clinical vignettes, and dynamic anatomy models.</p>
            </div>
            <div class="landing-timeline-step">
              <div class="landing-timeline-number">3</div>
              <h3 class="landing-timeline-title">Master the material</h3>
              <p class="landing-timeline-desc">Watch your knowledge grow through our mastery dashboard and walk into exams with total confidence.</p>
            </div>
          </div>
        </section>

        <section id="testimonials" class="landing-testimonials">
          <h2 class="landing-section-title">Success Stories</h2>
          <div class="landing-test-grid">
            <div class="landing-test-card">
              <svg class="landing-test-quote-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
              <p class="landing-test-text">"MedMentor completely changed how I study for Step 1. The adaptive algorithm knows exactly what I need to review. I couldn't have scored in the 95th percentile without it."</p>
              <div class="landing-test-author">
                <div class="landing-test-author-avatar">SJ</div>
                <div class="landing-test-author-info">
                  <span class="landing-test-author-name">Sarah Jenkins</span>
                  <span class="landing-test-author-role">M2, Johns Hopkins</span>
                </div>
              </div>
            </div>
            <div class="landing-test-card">
              <svg class="landing-test-quote-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
              <p class="landing-test-text">"As a nursing student, finding relevant pharmacology resources was tough. MedMentor's specialized nursing tracks made learning meds actually enjoyable."</p>
              <div class="landing-test-author">
                <div class="landing-test-author-avatar">MR</div>
                <div class="landing-test-author-info">
                  <span class="landing-test-author-name">Michael Rodriguez</span>
                  <span class="landing-test-author-role">BSN Student, NYU</span>
                </div>
              </div>
            </div>
            <div class="landing-test-card">
              <svg class="landing-test-quote-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
              <p class="landing-test-text">"The interface is gorgeous and the clinical vignettes are top-notch. It feels less like studying and more like solving puzzles. Highly recommended for any premed."</p>
              <div class="landing-test-author">
                <div class="landing-test-author-avatar">AL</div>
                <div class="landing-test-author-info">
                  <span class="landing-test-author-name">Amanda Lee</span>
                  <span class="landing-test-author-role">Pre-med, UCLA</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="landing-cta">
          <div class="landing-cta-card">
            <h2 class="landing-cta-title">Ready to transform your medical education?</h2>
            <p class="landing-cta-subtitle">Join 500,000+ students mastering medicine faster.</p>
            <form class="landing-cta-form" id="landing-cta-form">
              <input type="email" class="landing-cta-input" placeholder="Enter your email address" required>
              <button type="submit" class="landing-cta-btn">Get Started</button>
            </form>
          </div>
        </section>

        <footer class="landing-footer">
          <div class="landing-footer-grid">
            <div>
              <a href="#" class="landing-footer-brand-logo">
                ${icon('stethoscope', 24, 2)}
                MedMentor<span>AI</span>
              </a>
              <p class="landing-footer-brand-desc">Mastering medicine, one concept at a time. The premier AI learning platform for healthcare students worldwide.</p>
            </div>
            <div>
              <h4 class="landing-footer-title">Product</h4>
              <div class="landing-footer-links">
                <a href="#" class="landing-footer-link">Features</a>
                <a href="#" class="landing-footer-link">Pricing</a>
                <a href="#" class="landing-footer-link">Flashcards</a>
                <a href="#" class="landing-footer-link">Mobile App</a>
              </div>
            </div>
            <div>
              <h4 class="landing-footer-title">Resources</h4>
              <div class="landing-footer-links">
                <a href="#" class="landing-footer-link">Blog</a>
                <a href="#" class="landing-footer-link">Study Guides</a>
                <a href="#" class="landing-footer-link">Webinars</a>
                <a href="#" class="landing-footer-link">Community</a>
              </div>
            </div>
            <div>
              <h4 class="landing-footer-title">Company</h4>
              <div class="landing-footer-links">
                <a href="#" class="landing-footer-link">About Us</a>
                <a href="#" class="landing-footer-link">Careers</a>
                <a href="#" class="landing-footer-link">Privacy Policy</a>
                <a href="#" class="landing-footer-link">Terms of Service</a>
              </div>
            </div>
          </div>
          <div class="landing-footer-bottom">
            &copy; 2026 MedMentor AI Inc. All rights reserved.
          </div>
        </footer>
      </div>
      </main>
    `;
  },
  
  mount(container, params) {
    const nav = $('#landing-nav');
    
    // Scroll listener for nav
    const handleScroll = () => {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
      
      // Animate steps
      const steps = document.querySelectorAll('.landing-timeline-step');
      steps.forEach(step => {
        const rect = step.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          step.classList.add('visible');
        }
      });
      
      // Animate stats
      const statsSection = document.querySelector('.landing-stats');
      if (statsSection && !statsSection.dataset.animated) {
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          statsSection.dataset.animated = 'true';
          animateNumbers();
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    listeners.push({ type: 'scroll', target: window, fn: handleScroll });
    
    // Initial check
    handleScroll();
    
    // CTA Form Submit
    const ctaForm = $('#landing-cta-form');
    if (ctaForm) {
      const handleFormSubmit = (e) => {
        e.preventDefault();
        window.location.hash = '#/signup';
      };
      ctaForm.addEventListener('submit', handleFormSubmit);
      listeners.push({ type: 'submit', target: ctaForm, fn: handleFormSubmit });
    }
    
    function animateNumbers() {
      const statElements = document.querySelectorAll('.landing-stat-value');
      statElements.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const suffix = el.getAttribute('data-suffix') || '+';
        let current = 0;
        const increment = target / 50; // 50 steps
        
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            el.innerText = Math.ceil(current).toLocaleString() + suffix;
            requestAnimationFrame(updateCounter);
          } else {
            el.innerText = target.toLocaleString() + suffix;
          }
        };
        
        updateCounter();
      });
    }
  },
  
  unmount() {
    listeners.forEach(({ type, target, fn }) => {
      target.removeEventListener(type, fn);
    });
    listeners = [];
  }
};
