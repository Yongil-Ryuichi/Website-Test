/* ============================================================
   Gallery page: masonry grid, project filters, lightbox.
   ============================================================ */

(function () {
  'use strict';
  const SK = window.SK;
  const grid = document.getElementById('galleryGrid');
  const filters = document.getElementById('filters');
  const status = document.getElementById('galleryStatus');
  const empty = document.getElementById('galleryEmpty');

  let all = [];
  let filter = new URLSearchParams(location.search).get('project') || 'all';

  function renderFilters() {
    const groups = [];
    SK.projects.forEach((p) => { if (all.some((i) => i.project === p.slug)) groups.push([p.slug, SK.pick(p.name)]); });
    const hasOther = all.some((i) => !i.project);
    filters.innerHTML = '';
    filters.hidden = groups.length === 0;
    if (filters.hidden) return;
    [['all', SK.t('gallery.all')], ...groups, ...(hasOther ? [['other', SK.t('gallery.other')]] : [])].forEach(([key, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.setAttribute('aria-pressed', String(filter === key));
      b.addEventListener('click', () => {
        filter = key;
        const url = new URL(location.href);
        if (key === 'all') url.searchParams.delete('project'); else url.searchParams.set('project', key);
        history.replaceState(null, '', url);
        renderFilters();
        renderGrid();
      });
      filters.appendChild(b);
    });
  }

  function visible() {
    if (filter === 'all') return all;
    if (filter === 'other') return all.filter((i) => !i.project);
    return all.filter((i) => i.project === filter);
  }

  function renderGrid() {
    const list = visible();
    grid.innerHTML = '';
    list.forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tile' + (item.kind === 'video' ? ' tile-video' : '');
      b.setAttribute('aria-label', item.caption);
      const media = SK.mediaEl(item);
      b.appendChild(media);
      const cap = document.createElement('span');
      cap.className = 'tile-cap';
      cap.textContent = item.caption;
      b.appendChild(cap);
      if (item.kind === 'video') {
        b.addEventListener('pointerenter', () => media.play().catch(() => {}));
        b.addEventListener('pointerleave', () => media.pause());
      }
      b.addEventListener('click', () => SK.openLightbox(list, i));
      grid.appendChild(b);
    });
  }

  status.textContent = SK.t('gallery.loading');
  SK.loadMedia().then((items) => {
    all = items;
    status.hidden = true;
    if (!all.length) { empty.hidden = false; return; }
    if (filter !== 'all' && !visible().length) filter = 'all';
    renderFilters();
    renderGrid();
  });

  SK.onLang(() => {
    all.forEach((i) => { const p = SK.projects.find((x) => x.slug === i.project); if (p) i.caption = SK.pick(p.name); });
    if (all.length) { renderFilters(); renderGrid(); }
  });
})();
