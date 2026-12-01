// Runs after `vite build`: bakes the rendered page, JSON-LD and sitemap into dist/
// so crawlers that don't run JavaScript still see the full content.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
// Kept in node_modules so dev servers and editors don't watch (and lock) it.
const ssrDir = resolve(root, 'node_modules/.cache/ssr');
const indexPath = resolve(root, 'dist/index.html');

const { renderApp, jsonLd, sitemap } = await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
);

const { head, body } = renderApp();
const ld = JSON.stringify(jsonLd()).replace(/</g, '\u003c');

let html = await readFile(indexPath, 'utf8');
if (!html.includes('<div id="app"></div>')) throw new Error('app mount point not found');
html = html
  .replace('<div id="app"></div>', `<div id="app">${body}</div>`)
  .replace('</head>', `${head}<script type="application/ld+json">${ld}</script>\n</head>`);

await writeFile(indexPath, html);
await writeFile(resolve(root, 'dist/sitemap.xml'), sitemap());
// Cleanup is best-effort: a locked temp folder must not fail the build.
await rm(ssrDir, { recursive: true, force: true, maxRetries: 3 }).catch(() => {});

console.log(`prerendered ${body.length} chars of HTML, ${ld.length} chars of JSON-LD`);
