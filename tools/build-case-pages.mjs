// Regenerates work/<slug>/index.html for every project in js/data.js.
// The pages render themselves from data.js in the browser; this script
// only writes the shells so each URL has real titles and share metadata.
//
//   node tools/build-case-pages.mjs
//
// Run it after adding, removing or renaming a project.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { stampAssets } from './stamp-assets.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
sandbox.window.SK = {};
sandbox.SK = sandbox.window.SK;
vm.runInNewContext(readFileSync(join(root, 'js/data.js'), 'utf8'), sandbox);
const { projects } = sandbox.SK;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const page = (p) => `<!DOCTYPE html>
<html lang="en" data-page="case" data-root="../../" data-project="${p.slug}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.name.en)} | Samuel Kammerman</title>
  <meta name="description" content="${esc(p.summary.en)}">
  <meta name="theme-color" content="#0B1622">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(p.name.en)} | Samuel Kammerman">
  <meta property="og:description" content="${esc(p.summary.en)}">
  <meta property="og:image" content="../../assets/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Noto+Sans+KR:wght@300..800&display=swap">
  <link rel="stylesheet" href="../../css/style.css">
  <script>(function(){var d=document.documentElement,l;try{l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('sk-lang')}catch(e){}if(!l){l=(navigator.language||'').slice(0,2).toLowerCase();}if(l!=='ja'&&l!=='ko')l='en';if(l!=='en'){d.lang=l;d.classList.add('i18n-pending');setTimeout(function(){d.classList.remove('i18n-pending')},1500)}d.classList.add('js');setTimeout(function(){document.body&&document.body.classList.add('is-loaded')},2500)})();</script>
  <script defer src="../../js/config.js"></script>
  <script defer src="../../js/i18n.js"></script>
  <script defer src="../../js/data.js"></script>
  <script defer src="../../js/plans.js"></script>
  <script defer src="../../js/app.js"></script>
  <script defer src="../../js/media.js"></script>
  <script defer src="../../js/case.js"></script>
</head>
<body>
  <a class="skip" href="#main" data-i18n="skip">Skip to content</a>

  <header class="nav">
    <a class="nav-mark" href="../../index.html" data-i18n-attr="aria-label:nav.home" aria-label="Samuel Kammerman, home">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3c7 0 13 5 13 12s-6 14-13 14S3 23 3 16 9 3 16 3Z"/><path d="M16 9c4 0 7 3 7 7s-3 8-7 8-7-3-7-7 3-8 7-8Z"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>
      <span>Samuel Kammerman</span>
    </a>
    <nav class="nav-links" data-i18n-attr="aria-label:nav.primary" aria-label="Primary">
      <a href="../../index.html#about" data-i18n="nav.about">About</a>
      <a href="../../index.html#work" data-i18n="nav.work" aria-current="page">Work</a>
      <a href="../../index.html#now" data-i18n="nav.now">Now</a>
      <a href="../../index.html#downloads" data-downloads-link hidden data-i18n="nav.downloads">Résumé</a>
      <a href="../../index.html#contact" data-i18n="nav.contact">Contact</a>
      <a href="../../gallery.html" data-gallery-link hidden data-i18n="nav.gallery">Gallery</a>
    </nav>
    <div class="nav-tools">
      <div class="lang" role="group" data-i18n-attr="aria-label:nav.lang" aria-label="Language">
        <button type="button" data-lang="en" aria-pressed="true">EN</button>
        <button type="button" data-lang="ja" aria-pressed="false" lang="ja">日本語</button>
        <button type="button" data-lang="ko" aria-pressed="false" lang="ko">한국어</button>
      </div>
      <button type="button" class="menu-btn" data-palette-open>
        <span class="menu-btn-label" data-i18n="nav.menu">Menu</span>
        <kbd data-kbd>⌘K</kbd>
      </button>
    </div>
  </header>

  <main id="main">
    <section class="case-hero" data-tone="wow">
      <div class="wrap case-hero-grid">
        <div>
          <a class="back-link" href="../../index.html#work"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg><span data-i18n="case.back">All work</span></a>
          <h1 class="case-title" id="caseTitle">${esc(p.name.en)}</h1>
          <p class="case-summary" id="caseSummary">${esc(p.summary.en)}</p>
        </div>
        <figure class="case-sheet">
          <div class="sheet-draw" id="caseDraw"></div>
          <dl class="titleblock sheet-block">
            <div class="tb-wide"><dt data-i18n="case.location">Location</dt><dd id="caseLoc">${esc(p.location.en)}</dd></div>
            <div><dt data-i18n="case.size">Size</dt><dd id="caseSize">${esc(p.size.en)}</dd></div>
            <div><dt data-i18n="case.type">Type</dt><dd id="caseType">${esc(p.type.en)}</dd></div>
            <div><dt data-i18n="work.sheet">Sheet</dt><dd id="caseSheet">${p.sheet}</dd></div>
            <div class="tb-wide tb-note"><dd data-i18n="work.diagram">Diagram, not to scale</dd></div>
          </dl>
        </figure>
      </div>
    </section>

    <section class="case-body" data-tone="dim">
      <div class="wrap">
        <div class="case-body-grid">
          <div>
            <h2 class="h-quiet" data-i18n="case.facts">Project facts</h2>
            <dl class="case-facts">
              <div><dt data-i18n="case.role">My role</dt><dd id="caseRole">${esc(p.role.en)}</dd></div>
            </dl>
          </div>
          <div>
            <h2 class="h-quiet" data-i18n="case.did">What I did</h2>
            <ul class="case-did" id="caseDid">${p.did.en.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          </div>
          <div class="case-stat" id="caseStat"${p.stat ? '' : ' hidden'}>
            <span class="case-stat-value" id="caseStatValue">${p.stat ? esc(p.stat.value) : ''}</span>
            <span class="case-stat-label" id="caseStatLabel">${p.stat ? esc(p.stat.label.en) : ''}</span>
          </div>
        </div>

        <div class="case-photos" id="casePhotos" hidden>
          <h2 class="h-quiet" data-i18n="case.photos">Photos</h2>
          <div class="case-photos-grid"></div>
        </div>

        <a class="case-next" id="caseNext" href="../">
          <small data-i18n="case.next">Next project</small>
          <span id="caseNextName"></span>
        </a>
      </div>
    </section>
  </main>

  <footer class="footer">
    <dl class="titleblock footer-block">
      <div><dt data-i18n="footer.drawn">Drawn by</dt><dd>Samuel Kammerman</dd></div>
      <div><dt data-i18n="footer.based">Based</dt><dd data-i18n="hero.basedVal">Irvine, CA + New York, New York</dd></div>
      <div><dt data-i18n="footer.pt">Pacific</dt><dd class="tnum" data-clock="America/Los_Angeles">--:--</dd></div>
      <div><dt data-i18n="footer.et">Eastern</dt><dd class="tnum" data-clock="America/New_York">--:--</dd></div>
      <div><dt data-i18n="footer.revised">Revised</dt><dd data-revised></dd></div>
      <div class="tb-link"><dd><a href="#main" data-i18n="footer.top">Back to top</a></dd></div>
    </dl>
  </footer>
</body>
</html>
`;

const workDir = join(root, 'work');
mkdirSync(workDir, { recursive: true });
const wanted = new Set(projects.map((p) => p.slug));
if (existsSync(workDir)) {
  for (const d of readdirSync(workDir)) if (!wanted.has(d)) rmSync(join(workDir, d), { recursive: true });
}
for (const p of projects) {
  mkdirSync(join(workDir, p.slug), { recursive: true });
  writeFileSync(join(workDir, p.slug, 'index.html'), page(p));
}
console.log(`Wrote ${projects.length} case pages.`);
console.log(`Stamped asset versions in ${stampAssets()} HTML file(s).`);
