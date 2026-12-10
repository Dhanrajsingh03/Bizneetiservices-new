// Runs after `vite build` + the SSR build. Bakes the fully rendered page and the
// JSON-LD structured data into dist/index.html, then removes the temporary SSR bundle.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = resolve(root, 'dist/index.html');
const ssrDir = resolve(root, 'dist-ssr');

const { render, schemaJson } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href);

const template = await readFile(htmlPath, 'utf8');
if (!template.includes('<!--app-html-->') || !template.includes('<!--schema-->')) {
  throw new Error('prerender: placeholders missing from dist/index.html');
}

const html = template
  .replace('<!--app-html-->', () => render())
  .replace('<!--schema-->', () => `<script type="application/ld+json">${schemaJson()}</script>`);

await writeFile(htmlPath, html);
await rm(ssrDir, { recursive: true, force: true });
console.log(`prerender: wrote ${(html.length / 1024).toFixed(1)} KB to dist/index.html`);
