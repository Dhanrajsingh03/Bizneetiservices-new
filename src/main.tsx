import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Production HTML is prerendered (see scripts/prerender.mjs) → hydrate it.
// In dev the root is empty → render normally.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
