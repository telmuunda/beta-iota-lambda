import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/literata/400.css';
import '@fontsource/literata/400-italic.css';
import '@fontsource/literata/600.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import 'katex/dist/katex.min.css';
import './styles.css';
import App from './App';
import { LangProvider } from './lib/i18n';

// Every deploy renames the page chunks. A tab left open across a deploy would ask for files that are
// gone, so load the new version instead — at most once a minute, in case the network is the problem.
window.addEventListener('vite:preloadError', () => {
  try {
    const last = Number(sessionStorage.getItem('bil.reload') ?? 0);
    if (Date.now() - last < 60_000) return;
    sessionStorage.setItem('bil.reload', String(Date.now()));
  } catch {
    return;
  }
  window.location.reload();
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>,
);
