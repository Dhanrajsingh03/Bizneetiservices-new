// Build-time only: renders the page to static HTML so search engines and
// slow phones get full content before any JavaScript runs.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { schemaJson } from './data/schema';

export function render(pathname = '/'): string {
  return renderToString(
    <StrictMode>
      <App pathname={pathname} />
    </StrictMode>
  );
}
