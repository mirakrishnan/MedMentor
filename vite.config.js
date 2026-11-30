import { defineConfig } from 'vite';

// MedMentor AI — vanilla JS SPA. No framework plugins; the app is
// hash-routed, so a single entry point is all that's needed.
export default defineConfig({
  // Netlify (and any root-domain host) serves from '/'.
  // GitHub Pages project sites serve from '/<repo>/' instead — set
  // VITE_BASE_PATH=/MedMentor/ in that build if you ever go back to it.
  base: process.env.VITE_BASE_PATH || '/',

  server: {
    port: 3030,
    open: false,
  },

  preview: {
    port: 4173,
  },

  build: {
    target: 'es2022',
    outDir: 'dist',
    assetsDir: 'assets',
    // Source maps make the shipped bundle debuggable without a rebuild.
    sourcemap: true,
    cssCodeSplit: true,
    // Pages are already code-split by the router's dynamic imports; the
    // default 500 kB warning fires on nothing we can act on.
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Chart.js is only pulled in by the progress views — keep it
          // out of the entry chunk.
          if (id.includes('node_modules/chart.js')) return 'chartjs';
          if (id.includes('node_modules/gsap')) return 'gsap';

          // Firebase is large and changes far less often than app code.
          // Splitting auth from firestore lets the sign-in path load
          // without dragging the database client along, and keeps both
          // cached across app deploys.
          if (id.includes('node_modules/@firebase/firestore')) return 'firebase-firestore';
          if (id.includes('node_modules/@firebase/auth')) return 'firebase-auth';
          // Only the tutor page needs the AI client, and only projects with
          // a site key need App Check — neither belongs in the boot chunk.
          if (id.includes('node_modules/@firebase/ai')) return 'firebase-ai';
          if (id.includes('node_modules/@firebase/app-check')) return 'firebase-appcheck';
          if (id.includes('node_modules/@firebase') || id.includes('node_modules/firebase')) {
            return 'firebase-core';
          }
          return undefined;
        },
      },
    },
  },
});
