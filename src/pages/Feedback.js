import { createAppShell } from '../components/layout/AppShell.js';

export default {
  render() {
    const html = `
      <div class="feedback-page" style="padding: var(--spacing-6); max-width: 600px; margin: 0 auto;">
        <header style="text-align: center; margin-bottom: var(--spacing-8);">
          <div style="font-size: 3rem; margin-bottom: var(--spacing-4);"><svg class="icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg></div>
          <h1 style="font-size: 2rem; color: var(--color-text); margin-bottom: var(--spacing-2);">Send Feedback</h1>
          <p style="color: var(--color-text-secondary);">Help us improve MedMentor AI for all medical students.</p>
        </header>

        <form id="feedbackForm" style="background: var(--color-surface); padding: var(--spacing-8); border-radius: var(--radius-xl); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);">
          
          <div style="margin-bottom: var(--spacing-6); text-align: center;">
            <label style="display: block; font-weight: 600; margin-bottom: var(--spacing-4); color: var(--color-text);">How would you rate your experience?</label>
            <div class="emoji-rating" style="display: flex; justify-content: center; gap: 1rem; font-size: 2.5rem; cursor: pointer;">
              <span class="emoji-btn" style="opacity: 0.4; transition: transform 0.2s, opacity 0.2s;" data-val="1"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg></span>
              <span class="emoji-btn" style="opacity: 0.4; transition: transform 0.2s, opacity 0.2s;" data-val="2"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 16s-1-1.5-4-1.5-4 1.5-4 1.5"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg></span>
              <span class="emoji-btn" style="opacity: 0.4; transition: transform 0.2s, opacity 0.2s;" data-val="3"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 15h8"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg></span>
              <span class="emoji-btn" style="opacity: 0.4; transition: transform 0.2s, opacity 0.2s;" data-val="4"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg></span>
              <span class="emoji-btn" style="opacity: 0.4; transition: transform 0.2s, opacity 0.2s;" data-val="5"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0891B2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 10L10 8L11 10z"/><path d="M15 10L16 8L17 10z"/></svg></span>
            </div>
            <input type="hidden" id="ratingValue" required>
          </div>

          <div style="margin-bottom: var(--spacing-6);">
            <label style="display: block; font-weight: 600; margin-bottom: var(--spacing-2); color: var(--color-text);">Category</label>
            <select style="width: 100%; padding: 0.75rem; border-radius: var(--radius-md); border: 1px solid var(--color-border); background: var(--color-background); color: var(--color-text); font-family: inherit; font-size: 1rem; outline: none;">
              <option value="" disabled selected>Select an option</option>
              <option value="bug">Report a Bug</option>
              <option value="feature">Feature Request</option>
              <option value="content">Content Error (Flashcard/Lesson)</option>
              <option value="general">General Feedback</option>
            </select>
          </div>

          <div style="margin-bottom: var(--spacing-6);">
            <label style="display: block; font-weight: 600; margin-bottom: var(--spacing-2); color: var(--color-text);">Details</label>
            <textarea placeholder="Tell us more about it..." rows="5" required style="width: 100%; padding: 0.75rem; border-radius: var(--radius-md); border: 1px solid var(--color-border); background: var(--color-background); color: var(--color-text); font-family: inherit; font-size: 1rem; outline: none; resize: vertical;"></textarea>
          </div>

          <button type="submit" id="submitBtn" style="width: 100%; padding: 1rem; background: var(--color-primary); color: white; border: none; border-radius: var(--radius-md); font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: background 0.2s;">
            Submit Feedback
          </button>
        </form>

        <div id="successState" style="display: none; text-align: center; padding: 4rem 2rem; background: var(--color-surface); border-radius: var(--radius-xl); border: 1px solid var(--color-border);">
          <div style="font-size: 4rem; margin-bottom: 1rem;"><svg class="icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0D9488" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg></div>
          <h2 style="margin-bottom: 0.5rem;">Thank You!</h2>
          <p style="color: var(--color-text-secondary); margin-bottom: 2rem;">Your feedback helps us make MedMentor AI better.</p>
          <button id="resetBtn" style="background: transparent; border: 1px solid var(--color-primary); color: var(--color-primary); padding: 0.5rem 1rem; border-radius: var(--radius-md); font-weight: 600; cursor: pointer;">Send Another</button>
        </div>
      </div>
    `;
    return createAppShell(html, 'feedback');
  },
  
  mount(container) {
    const emojis = container.querySelectorAll('.emoji-btn');
    const input = container.querySelector('#ratingValue');
    const form = container.querySelector('#feedbackForm');
    const success = container.querySelector('#successState');
    const reset = container.querySelector('#resetBtn');

    emojis.forEach(emoji => {
      emoji.addEventListener('click', () => {
        emojis.forEach(e => {
          e.style.opacity = '0.4';
          e.style.transform = 'scale(1)';
        });
        emoji.style.opacity = '1';
        emoji.style.transform = 'scale(1.2)';
        input.value = emoji.dataset.val;
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!input.value) {
        alert('Please select a rating emoji first!');
        return;
      }
      form.style.display = 'none';
      success.style.display = 'block';
    });

    reset.addEventListener('click', () => {
      form.reset();
      input.value = '';
      emojis.forEach(e => {
        e.style.opacity = '0.4';
        e.style.transform = 'scale(1)';
      });
      success.style.display = 'none';
      form.style.display = 'block';
    });
  },
  unmount() {}
};
