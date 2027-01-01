import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const rawAuthDomain = (process.env.VITE_FIREBASE_AUTH_DOMAIN ?? '').trim();
const VALID_AUTH_DOMAIN_RE = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i;
const firebaseFrameOrigin = VALID_AUTH_DOMAIN_RE.test(rawAuthDomain)
  ? `https://${rawAuthDomain}`
  : '';
const frameSources = ['https://accounts.google.com', firebaseFrameOrigin]
  .filter(Boolean)
  .join(' ');

const PROD_CSP = [
  "default-src 'self'",
  "script-src 'self' https://apis.google.com",
  "style-src 'self'",
  "img-src 'self' data: https://*.googleusercontent.com",
  "font-src 'self'",
  "connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://apis.google.com",
  `frame-src ${frameSources}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const DEV_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://apis.google.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.googleusercontent.com",
  "font-src 'self'",
  "connect-src 'self' ws: wss: http://localhost:* http://127.0.0.1:* https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://apis.google.com",
  `frame-src ${frameSources}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

function cspPlugin(): Plugin {
  let isServe = false;
  return {
    name: 'ff4tay-strict-csp',
    configResolved(config) {
      isServe = config.command === 'serve';
    },
    transformIndexHtml(html) {
      return html.replace('__CSP__', isServe ? DEV_CSP : PROD_CSP);
    },
  };
}

export default defineConfig({
  base: '/FFIV-TAY-Guide/',
  plugins: [react(), cspPlugin()],
  build: {
    assetsInlineLimit: 0,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes('firebase') &&
            !dep.includes('encyclopedia-reference') &&
            !dep.includes('bestiary-catalog') &&
            !dep.includes('achievements-data') &&
            !dep.includes('moon-tails-data') &&
            !dep.includes('bands-endgame-data'),
        ),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
            return 'firebase';
          }
          if (id.includes('src/data/encyclopediaData')) {
            return 'encyclopedia-reference';
          }
          if (id.includes('src/data/bestiaryCatalog')) {
            return 'bestiary-catalog';
          }
          if (id.includes('src/data/achievementsData')) {
            return 'achievements-data';
          }
          if (id.includes('src/data/moonTailsData')) {
            return 'moon-tails-data';
          }
          if (id.includes('src/data/bandsEndgameData')) {
            return 'bands-endgame-data';
          }
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'vendor';
          }
          return undefined;
        },
      },
    },
  },
});
