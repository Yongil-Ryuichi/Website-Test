/* ============================================================
   Media loader: lists gallery/media.
   1. GitHub API (works while the repo is public, no config).
   2. Falls back to gallery/manifest.json (a hand-kept list).
   Files whose names start with a project slug
   (e.g. haven-gateway-01.jpg) are tagged with that project.
   Also provides a shared lightbox.
   ============================================================ */

(function () {
  'use strict';
  const SK = window.SK;

  const OWNER = 'Yongil-Ryuichi';
  const REPO = 'Website-Test';
  const DIR = 'gallery/media';
  const IMAGE = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif'];
  const VIDEO = ['mp4', 'webm', 'mov', 'm4v'];

  const ext = (n) => n.split('.').pop().toLowerCase();
  const kind = (n) => (IMAGE.includes(ext(n)) ? 'image' : VIDEO.includes(ext(n)) ? 'video' : null);
  const pretty = (n) => n.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\s+\d+$/, '').trim();

  function tag(item) {
    const lower = item.name.toLowerCase();
    const p = (SK.projects || []).find((x) => lower.startsWith(x.slug + '-') || lower.startsWith(x.slug + '.'));
    item.project = p ? p.slug : null;
    item.kind = kind(item.name);
    item.caption = p ? SK.pick(p.name) : pretty(item.name);
    return item;
  }

  async function fromApi() {
    const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/${DIR}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error('GitHub API ' + res.status);
    const items = await res.json();
    return items
      .filter((i) => i.type === 'file' && kind(i.name))
      .map((i) => ({ name: i.name, url: SK.root + DIR + '/' + encodeURIComponent(i.name), remote: i.download_url }));
  }

  async function fromManifest() {
    const res = await fetch(SK.root + 'gallery/manifest.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('No manifest');
    const list = await res.json();
    return (Array.isArray(list) ? list : [])
      .filter((n) => typeof n === 'string' && kind(n))
      .map((n) => ({ name: n, url: SK.root + DIR + '/' + encodeURIComponent(n) }));
  }

  let cache = null;
  SK.loadMedia = function () {
    if (!cache) {
      cache = fromApi()
        .catch(() => fromManifest())
        .catch(() => [])
        .then((items) => items.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })).map(tag));
    }
    return cache;
  };

  /* Prefer the site-hosted copy; fall back to GitHub's raw URL (e.g. on a fork preview). */
  SK.mediaEl = function (item, opts = {}) {
    let el;
    if (item.kind === 'video') {
      el = document.createElement('video');
      el.muted = !opts.controls;
      el.loop = !opts.controls;
      el.playsInline = true;
      el.controls = Boolean(opts.controls);
      el.autoplay = Boolean(opts.controls);
      el.preload = opts.controls ? 'auto' : 'metadata';
    } else {
      el = document.createElement('img');
      el.alt = item.caption;
      el.decoding = 'async';
      if (!opts.eager) el.loading = 'lazy';
    }
    el.src = item.url;
    if (item.remote) el.addEventListener('error', () => { if (el.src !== item.remote) el.src = item.remote; }, { once: true });
    return el;
  };

  /* ---------- Lightbox ---------- */
  let lb, stage, counter, items = [], index = 0;
  function build() {
    lb = document.createElement('dialog');
    lb.className = 'lightbox';
    lb.innerHTML = `
      <div class="lb-bar"><span class="lb-count tnum"></span><button type="button" class="lb-btn lb-close"></button></div>
      <div class="lb-stage"></div>
      <div class="lb-nav"><button type="button" class="lb-btn lb-prev"></button><button type="button" class="lb-btn lb-next"></button></div>`;
    document.body.appendChild(lb);
    stage = lb.querySelector('.lb-stage');
    counter = lb.querySelector('.lb-count');
    lb.querySelector('.lb-close').addEventListener('click', () => lb.close());
    lb.querySelector('.lb-prev').addEventListener('click', () => step(-1));
    lb.querySelector('.lb-next').addEventListener('click', () => step(1));
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target === stage) lb.close(); });
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    lb.addEventListener('close', () => { stage.innerHTML = ''; });
    /* Swipe left or right to move through the photos on a phone. */
    let sx = 0, sy = 0, swiped = false;
    stage.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; swiped = false; });
    stage.addEventListener('pointerup', (e) => {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (items.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { swiped = true; step(dx < 0 ? 1 : -1); }
    });
    stage.addEventListener('click', (e) => { if (swiped) { e.stopPropagation(); swiped = false; } }, true);
  }
  function paint() {
    stage.innerHTML = '';
    stage.appendChild(SK.mediaEl(items[index], { controls: true, eager: true }));
    counter.textContent = `${index + 1} / ${items.length}  ${items[index].caption}`;
    lb.querySelector('.lb-close').textContent = SK.t('gallery.close');
    lb.querySelector('.lb-prev').textContent = SK.t('gallery.prev');
    lb.querySelector('.lb-next').textContent = SK.t('gallery.next');
    lb.querySelector('.lb-nav').hidden = items.length < 2;
  }
  function step(d) { index = (index + d + items.length) % items.length; paint(); }

  SK.openLightbox = function (list, i) {
    if (!lb) build();
    items = list; index = i;
    paint();
    lb.showModal();
  };
})();
