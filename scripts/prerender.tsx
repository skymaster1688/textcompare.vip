/**
 * Build-time prerender for SEO.
 *
 * The Vite build emits an SPA shell (`<div id="root"></div>`) with no crawlable
 * text. This script renders the full React tree with react-dom/server and injects
 * the markup into dist/index.html. src/main.tsx detects existing children and
 * uses hydrateRoot(), so the page keeps full interactivity.
 *
 * Run via `npm run prerender` — always AFTER `vite build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import {renderToString} from 'react-dom/server';
import App from '../src/App';

const distHtml = path.resolve('dist/index.html');
const shell = '<div id="root"></div>';

if (!fs.existsSync(distHtml)) {
  console.error('✗ dist/index.html not found — run `vite build` first.');
  process.exit(1);
}

const source = fs.readFileSync(distHtml, 'utf8');
if (!source.includes(shell)) {
  console.error('✗ Could not find the SPA mount point in dist/index.html.');
  process.exit(1);
}

const markup = renderToString(<App />);
const output = source.replace(shell, `<div id="root">${markup}</div>`);

fs.writeFileSync(distHtml, output, 'utf8');

const textChars = markup.replace(/<[^>]*>/g, '').replace(/<!--[^>]*-->/g, '').length;
console.log(`✓ Prerendered ${markup.length} bytes of HTML (~${textChars} chars of crawlable text) into dist/index.html`);
