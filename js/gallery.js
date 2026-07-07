/* ============================================================
   Gallery — auto-lists media from gallery/media.

   Strategy:
   1. Ask the GitHub API for the contents of gallery/media
      (works when the repo is public — no config needed).
   2. If that fails (private repo, rate limit, offline),
      fall back to gallery/manifest.json, a simple hand-edited
      list of filenames.
   ============================================================ */

(function () {
  'use strict';

  const OWNER = 'Yongil-Ryuichi';
  const REPO = 'Website-Test';
  const MEDIA_DIR = 'gallery/media';

  const IMAGE_EXT = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif'];
  const VIDEO_EXT = ['mp4', 'webm', 'mov', 'm4v'];

  const grid = document.getElementById('galleryGrid');
  const empty = document.getElementById('galleryEmpty');
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxClose = document.getElementById('lightboxClose');

  function extOf(name) {
    return name.split('.').pop().toLowerCase();
  }

  function kindOf(name) {
    const ext = extOf(name);
    if (IMAGE_EXT.includes(ext)) return 'image';
    if (VIDEO_EXT.includes(ext)) return 'video';
    return null;
  }

  function prettyName(filename) {
    return filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
  }

  async function fromGitHubApi() {
    const res = await fetch(
      `https://api.github.com/repos/${OWNER}/${REPO}/contents/${MEDIA_DIR}`,
      { headers: { Accept: 'application/vnd.github+json' } }
    );
    if (!res.ok) throw new Error('GitHub API responded ' + res.status);
    const items = await res.json();
    return items
      .filter((item) => item.type === 'file' && kindOf(item.name))
      .map((item) => ({ name: item.name, url: item.download_url || `${MEDIA_DIR}/${item.name}` }));
  }

  async function fromManifest() {
    const res = await fetch('gallery/manifest.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('No manifest');
    const list = await res.json();
    return (Array.isArray(list) ? list : [])
      .filter((name) => typeof name === 'string' && kindOf(name))
      .map((name) => ({ name, url: `${MEDIA_DIR}/${name}` }));
  }

  function openLightbox(item) {
    lightboxContent.innerHTML = '';
    let el;
    if (kindOf(item.name) === 'video') {
      el = document.createElement('video');
      el.src = item.url;
      el.controls = true;
      el.autoplay = true;
    } else {
      el = document.createElement('img');
      el.src = item.url;
      el.alt = prettyName(item.name);
    }
    lightboxContent.appendChild(el);
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightboxContent.innerHTML = '';
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  function render(items) {
    if (!items.length) {
      empty.hidden = false;
      return;
    }
    items.forEach((item, i) => {
      const tile = document.createElement('div');
      tile.className = 'gallery-tile reveal';
      tile.setAttribute('data-cursor', 'view');
      tile.style.transitionDelay = (i % 6) * 60 + 'ms';

      let media;
      if (kindOf(item.name) === 'video') {
        media = document.createElement('video');
        media.src = item.url;
        media.muted = true;
        media.loop = true;
        media.playsInline = true;
        media.preload = 'metadata';
        tile.addEventListener('mouseenter', () => media.play().catch(() => {}));
        tile.addEventListener('mouseleave', () => media.pause());
      } else {
        media = document.createElement('img');
        media.src = item.url;
        media.alt = prettyName(item.name);
        media.loading = 'lazy';
      }

      const caption = document.createElement('span');
      caption.className = 'gallery-tile-name';
      caption.textContent = prettyName(item.name);

      tile.appendChild(media);
      tile.appendChild(caption);
      tile.addEventListener('click', () => openLightbox(item));
      grid.appendChild(tile);

      requestAnimationFrame(() => tile.classList.add('is-visible'));
    });
  }

  (async function load() {
    let items = [];
    try {
      items = await fromGitHubApi();
    } catch (_) {
      try {
        items = await fromManifest();
      } catch (_) {
        items = [];
      }
    }
    render(items);
  })();
})();
