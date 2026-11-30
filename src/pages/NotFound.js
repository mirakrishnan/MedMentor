export default {
  render() {
    return `
      <main id="main-content" class="page-main">
      <div class="not-found-page" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; text-align: center; background: var(--color-background); padding: 2rem;">
        
        <!-- Animated floating stethoscope SVG -->
        <div class="animate-float" style="margin-bottom: 2rem;">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
            <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/>
            <circle cx="20" cy="10" r="2"/>
          </svg>
        </div>

        <h1 style="font-size: 6rem; font-weight: 800; margin: 0; background: linear-gradient(135deg, var(--color-primary), #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; line-height: 1;">404</h1>
        
        <h2 style="font-size: 2rem; color: var(--color-text); margin: 1rem 0;">Page not found</h2>
        
        <p style="color: var(--color-text-secondary); font-size: 1.125rem; max-width: 400px; margin-bottom: 0.5rem;">
          The page you're looking for doesn't exist.
        </p>
        <p style="color: var(--color-text-tertiary); font-style: italic; margin-bottom: 2rem;">
          Even the best doctors take wrong turns sometimes. <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg>
        </p>

        <div style="display: flex; gap: 1rem; align-items: center;">
          <a href="/" data-link style="background: var(--color-primary); color: white; padding: 0.75rem 1.5rem; border-radius: var(--radius-md); text-decoration: none; font-weight: 600; transition: background 0.2s;">Go to Dashboard</a>
          <a href="#" onclick="window.history.back(); return false;" style="color: var(--color-primary); text-decoration: none; font-weight: 600;">Back to Home</a>
        </div>
      </div>
      </main>
      <style>
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
      </style>
    `;
  },
  mount() {},
  unmount() {}
};
