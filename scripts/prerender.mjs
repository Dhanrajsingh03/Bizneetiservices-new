// Runs after `vite build` + the SSR build. Bakes rendered routes and their
// JSON-LD structured data into dist, then removes the temporary SSR bundle.
import { readFile, writeFile, rm, mkdir } from 'node:fs/promises';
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

const pages = [
  {
    pathname: '/',
    output: htmlPath,
    title: 'Digital Marketing Agency in Patna | SEO, Google &amp; Meta Ads | Bizneeti Services',
    description:
      'Bizneeti Services is a results-driven digital marketing agency in Patna, Bihar. SEO, Google & Meta ads, social media marketing, content and websites that turn clicks into customers. Get a free growth audit.',
    canonical: 'https://bizneetiservices.com/',
    socialTitle: 'Bizneeti Services — Digital Marketing Agency in Patna',
    socialDescription: 'Growth is not luck. We engineer it. SEO, Google & Meta ads and social media marketing that move your revenue — not just your likes.',
  },
  {
    pathname: '/about/',
    output: resolve(root, 'dist', 'about', 'index.html'),
    title: 'About Bizneeti Services | Digital Marketing Agency in Patna',
    description:
      'Learn about Bizneeti Services, a Patna-based digital marketing agency combining strategy, creative work, and performance insights to help businesses grow.',
    canonical: 'https://bizneetiservices.com/about/',
    socialTitle: 'About Bizneeti Services — Digital Growth Agency in Patna',
    socialDescription: 'Meet Bizneeti Services: a Patna-based team bringing strategy, creativity, and performance data together for business growth.',
  },
];

for (const page of pages) {
  let html = template
    .replace('<!--app-html-->', () => render(page.pathname))
    .replace('<!--schema-->', () => `<script type="application/ld+json">${schemaJson(page.pathname)}</script>`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${page.description}" />`)
    .replace(/<link\s+rel="canonical"[\s\S]*?\/>/, `<link rel="canonical" href="${page.canonical}" />`)
    .replace(/<meta\s+property="og:url"[\s\S]*?\/>/, `<meta property="og:url" content="${page.canonical}" />`)
    .replace(/<meta\s+property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${page.socialTitle}" />`)
    .replace(/<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${page.socialDescription}" />`)
    .replace(/<meta\s+name="twitter:title"[\s\S]*?\/>/, `<meta name="twitter:title" content="${page.socialTitle}" />`)
    .replace(/<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${page.socialDescription}" />`);

  await mkdir(dirname(page.output), { recursive: true });
  await writeFile(page.output, html);
  console.log(`prerender: wrote ${page.pathname} (${(html.length / 1024).toFixed(1)} KB)`);
}

await rm(ssrDir, { recursive: true, force: true });
