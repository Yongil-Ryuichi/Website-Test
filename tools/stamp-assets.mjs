// Cache-busting: rewrites every local CSS/JS reference in the site's HTML to
// carry ?v=<content hash>, e.g. css/style.css?v=3f9a1c2b.
//
// GitHub Pages lets browsers cache files for 10 minutes. Without a version,
// a visitor can get new HTML with an old cached stylesheet, which looks broken.
// With it, any change to a file changes its URL, so pages always load
// matching CSS and JS.
//
//   node tools/stamp-assets.mjs
//
// Run after editing any file in css/ or js/ (build-case-pages runs it too).

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['.git', 'node_modules', 'gallery', 'tools', '.impeccable']);

function htmlFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...htmlFiles(p));
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

const hashes = new Map();
function hashOf(file) {
  if (!hashes.has(file)) hashes.set(file, createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 8));
  return hashes.get(file);
}

const REF = /(\b(?:href|src)=")((?:\.\.\/)*(?:css|js)\/[^"?#]+\.(?:css|js))(?:\?v=[^"]*)?(")/g;

export function stampAssets() {
  let changed = 0;
  for (const file of htmlFiles(root)) {
    const before = readFileSync(file, 'utf8');
    const after = before.replace(REF, (m, pre, path, post) => {
      const target = resolve(dirname(file), path);
      if (!existsSync(target)) throw new Error(`${relative(root, file)} references missing ${path}`);
      return `${pre}${path}?v=${hashOf(target)}${post}`;
    });
    if (after !== before) { writeFileSync(file, after); changed++; }
  }
  return changed;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(`Stamped asset versions in ${stampAssets()} HTML file(s).`);
}
