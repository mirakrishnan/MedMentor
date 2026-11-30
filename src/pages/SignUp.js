import '../styles/auth.css';
import { icon, $ } from '../utils/dom.js';
import {
  describeAuthError,
  signInWithGoogle,
  signUp,
} from '../services/auth.js';

let listeners = [];

export default {
  render(params) {
    return `
      <main id="main-content" class="page-main">
      <div class="auth-page">
        <div class="auth-brand">
          <a href="#" class="auth-brand-logo">
            ${icon('stethoscope', 32, 2)}
            MedMentor<span>AI</span>
          </a>
          
          <svg class="auth-floating-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"></path></svg>
          <svg class="auth-floating-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.5 19 12l-6-6-8.5 8.5a4.24 4.24 0 0 0 0 6 4.24 4.24 0 0 0 6 0z"></path><path d="m14.5 9.5-4 4"></path></svg>
          <svg class="auth-floating-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>

          <div class="auth-brand-content">
            <h1 class="auth-brand-tagline">
              Master Medicine.<br>
              <span class="auth-brand-tagline-highlight">One Concept at a Time.</span>
            </h1>
            <p>Join the premier AI-powered learning platform for modern healthcare students.</p>
          </div>
        </div>
        
        <div class="auth-form-container">
          <div class="auth-form-wrapper">
            <div class="auth-form-header">
              <h2 class="auth-form-title">Create an account</h2>
              <p class="auth-form-subtitle">Start your 7-day free trial today</p>
            </div>
            
            <form class="auth-form" id="signup-form">
              <div class="auth-form-group">
                <label class="auth-label" for="fullname">Full Name</label>
                <div class="auth-input-wrapper">
                  <input type="text" id="fullname" class="auth-input" placeholder="Alex Thompson" required>
                </div>
              </div>

              <div class="auth-form-group">
                <label class="auth-label" for="email">Email</label>
                <div class="auth-input-wrapper">
                  <input type="email" id="email" class="auth-input" placeholder="alex@example.com" required>
                </div>
              </div>
              
              <div class="auth-form-group">
                <label class="auth-label" for="password">Password</label>
                <div class="auth-input-wrapper">
                  <input type="password" id="password" class="auth-input" placeholder="••••••••" required>
                  <span class="auth-input-icon" id="toggle-password">${icon('eye', 20)}</span>
                </div>
                <div class="auth-password-strength">
                  <div class="auth-strength-bar" id="strength-1"></div>
                  <div class="auth-strength-bar" id="strength-2"></div>
                  <div class="auth-strength-bar" id="strength-3"></div>
                </div>
              </div>

              <div class="auth-form-group">
                <label class="auth-label" for="confirm-password">Confirm Password</label>
                <div class="auth-input-wrapper">
                  <input type="password" id="confirm-password" class="auth-input" placeholder="••••••••" required>
                </div>
              </div>
              
              <div class="auth-form-options" style="margin-top: 8px;">
                <label class="auth-checkbox-group">
                  <input type="checkbox" class="auth-checkbox" required>
                  <span class="auth-label" style="font-weight: 400; font-size: 13px;">I agree to the Terms of Service and Privacy Policy</span>
                </label>
              </div>
              
              <p class="auth-alert" id="auth-alert" role="alert" hidden></p>

              <button type="submit" class="auth-btn" id="signup-submit">Create Account</button>
            </form>
            
            <div class="auth-divider">Or continue with</div>
            
            <div class="auth-oauth-group">
              <button class="auth-oauth-btn" id="google-signin" type="button">
                <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Google
              </button>
              <button class="auth-oauth-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.8 1.19.05 2.16.45 2.87 1.11-2.45 1.45-2.15 4.31.22 5.25-.56 1.73-1.33 3.48-2.67 4.61zm-1.89-13.88c.67-1.16.59-2.61-.17-3.4-.95-.69-2.41-.67-3.17.45-.69 1.09-.67 2.53.07 3.38 1 .91 2.38.83 3.27-.43z"/></svg>
                Apple
              </button>
            </div>
            
            <div class="auth-footer">
              Already have an account? <a href="#/signin" class="auth-link">Sign In</a>
            </div>
          </div>
        </div>
      </div>
      </main>
    `;
  },
  
  mount(container, params) {
    const toggleBtn = $('#toggle-password');
    const pwdInput = $('#password');
    
    if (toggleBtn && pwdInput) {
      const handleToggle = () => {
        const type = pwdInput.getAttribute('type') === 'password' ? 'text' : 'password';
        pwdInput.setAttribute('type', type);
      };
      toggleBtn.addEventListener('click', handleToggle);
      listeners.push({ type: 'click', target: toggleBtn, fn: handleToggle });
    }

    // Password strength meter
    if (pwdInput) {
      const handleInput = (e) => {
        const val = e.target.value;
        const b1 = $('#strength-1');
        const b2 = $('#strength-2');
        const b3 = $('#strength-3');
        
        b1.className = 'auth-strength-bar';
        b2.className = 'auth-strength-bar';
        b3.className = 'auth-strength-bar';
        
        if (val.length > 0) {
          if (val.length < 4) {
            b1.classList.add('weak');
          } else if (val.length < 8) {
            b1.classList.add('fair');
            b2.classList.add('fair');
          } else {
            b1.classList.add('good');
            b2.classList.add('good');
            b3.classList.add('good');
          }
        }
      };
      pwdInput.addEventListener('input', handleInput);
      listeners.push({ type: 'input', target: pwdInput, fn: handleInput });
    }
    
    // ---- Inline status messaging ----
    const alertEl = $('#auth-alert');
    const submitBtn = $('#signup-submit');

    const showAlert = (message, tone = 'error') => {
      if (!alertEl) return;
      alertEl.textContent = message;
      alertEl.className = `auth-alert auth-alert--${tone}`;
      alertEl.hidden = false;
    };
    const clearAlert = () => {
      if (alertEl) alertEl.hidden = true;
    };
    const setBusy = (busy) => {
      if (!submitBtn) return;
      submitBtn.disabled = busy;
      submitBtn.textContent = busy ? 'Creating account…' : 'Create Account';
    };

    const form = $('#signup-form');
    if (form) {
      const handleSubmit = async (e) => {
        e.preventDefault();
        clearAlert();

        const name = $('#fullname').value.trim();
        const email = $('#email').value.trim();
        const password = $('#password').value;
        const confirm = $('#confirm-password').value;

        // Checked here rather than by Firebase, which only sees one password.
        if (password !== confirm) {
          showAlert('Passwords do not match.');
          $('#confirm-password').focus();
          return;
        }
        if (password.length < 6) {
          showAlert('Password must be at least 6 characters.');
          $('#password').focus();
          return;
        }

        setBusy(true);
        try {
          await signUp({ name, email, password });
          window.location.hash = '#/onboarding';
        } catch (err) {
          showAlert(describeAuthError(err));
          setBusy(false);
        }
      };
      form.addEventListener('submit', handleSubmit);
      listeners.push({ type: 'submit', target: form, fn: handleSubmit });
    }

    // ---- Google OAuth ----
    const googleBtn = $('#google-signin');
    if (googleBtn) {
      const handleGoogle = async () => {
        clearAlert();
        googleBtn.disabled = true;
        try {
          await signInWithGoogle();
          window.location.hash = '#/onboarding';
        } catch (err) {
          showAlert(describeAuthError(err));
        } finally {
          googleBtn.disabled = false;
        }
      };
      googleBtn.addEventListener('click', handleGoogle);
      listeners.push({ type: 'click', target: googleBtn, fn: handleGoogle });
    }
  },
  
  unmount() {
    listeners.forEach(({ type, target, fn }) => {
      target.removeEventListener(type, fn);
    });
    listeners = [];
  }
};
