import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-800.css';
import '@fontsource/exo-2/latin-700.css';
import '@fontsource/libre-baskerville/latin-400.css';
import { App } from '@/app/App';
import '@/styles/index.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Elemento #root não encontrado em index.html');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
