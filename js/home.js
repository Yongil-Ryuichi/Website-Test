/* ============================================================
   Homepage: hero type, project list + plan sheet,
   Now / Off the clock panels, contact finale, portrait slot.
   ============================================================ */

(function () {
  'use strict';
  const SK = window.SK;
  const $ = (s) => document.querySelector(s);

  /* ---------- Hero name: letters widen into place ---------- */
  document.querySelectorAll('[data-split]').forEach((line, li) => {
    const text = line.textContent;
    line.textContent = '';
    line.setAttribute('aria-hidden', 'true');
    [...text].forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.style.setProperty('--i', i + li * 4);
      s.textContent = ch;
      line.appendChild(s);
    });
  });
  requestAnimationFrame(() => document.body.classList.add('is-loaded'));

  function paintHint() {
    const el = $('#heroHint');
    if (el) el.textContent = SK.t(SK.finePointer ? 'hero.hint.fine' : 'hero.hint.touch');
  }

  /* ---------- Portrait slot ---------- */
  const portrait = $('.portrait');
  if (portrait) {
    const img = portrait.querySelector('img');
    const ok = () => portrait.classList.add('has-photo');
    if (img.complete && img.naturalWidth) ok();
    img.addEventListener('load', ok);
    img.addEventListener('error', () => img.remove());
  }

  /* ---------- Work list + plan sheet ---------- */
  const list = $('#workList');
  const sheetDraw = $('#sheetDraw');
  let activeSlug = null;

  function renderWork() {
    list.innerHTML = '';
    SK.projects.forEach((p) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'work-item';
      a.href = 'work/' + p.slug + '/';
      a.dataset.slug = p.slug;
      a.innerHTML = '<span class="work-name"></span><span class="work-meta"><span></span><span></span></span><span class="work-thumb" aria-hidden="true"></span>';
      a.querySelector('.work-name').textContent = SK.pick(p.name);
      const [loc, size] = a.querySelectorAll('.work-meta span');
      loc.textContent = SK.pick(p.location);
      size.textContent = SK.pick(p.size);
      a.querySelector('.work-thumb').innerHTML = SK.plan(p.slug);
      a.addEventListener('pointerenter', () => show(p.slug));
      a.addEventListener('focus', () => show(p.slug));
      li.appendChild(a);
      list.appendChild(li);
    });
    const keep = activeSlug;
    activeSlug = null;
    show(keep || SK.projects[0].slug, true);
    watchScroll();
  }

  /* No hover on phones: whichever project crosses the middle of the
     screen becomes active, and its little plan draws itself once. */
  const narrow = matchMedia('(max-width: 60rem)');
  let scrollIO = null;
  function watchScroll() {
    if (scrollIO) scrollIO.disconnect();
    if (!('IntersectionObserver' in window)) return;
    scrollIO = new IntersectionObserver((entries) => {
      if (!narrow.matches) return;
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const a = en.target;
        show(a.dataset.slug, true);
        const svg = a.querySelector('.work-thumb svg');
        if (svg && !a.dataset.drawn && !SK.reduceMotion) {
          a.dataset.drawn = '1';
          SK.stagger(svg);
          svg.classList.add('is-drawing');
        }
      });
    }, { rootMargin: '-42% 0px -42% 0px' });
    list.querySelectorAll('.work-item').forEach((a) => scrollIO.observe(a));
  }

  function show(slug, quiet) {
    if (slug === activeSlug) return;
    activeSlug = slug;
    const p = SK.projects.find((x) => x.slug === slug);
    if (!p) return;
    list.querySelectorAll('.work-item').forEach((a) => a.classList.toggle('is-active', a.dataset.slug === slug));
    sheetDraw.innerHTML = SK.plan(slug);
    const svg = sheetDraw.firstElementChild;
    SK.stagger(svg);
    if (!quiet || !SK.reduceMotion) svg.classList.add('is-drawing');
    $('#sheetName').textContent = SK.pick(p.name);
    $('#sheetLoc').textContent = SK.pick(p.location);
    $('#sheetSize').textContent = SK.pick(p.size);
    $('#sheetNo').textContent = p.sheet;
  }

  /* Draw the first sheet when the section scrolls in, not on load. */
  const sheet = $('#sheet');
  if (sheet) {
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const svg = sheetDraw.firstElementChild;
      if (svg) { svg.classList.remove('is-drawing'); void svg.getBoundingClientRect(); svg.classList.add('is-drawing'); }
    }, { threshold: 0.35 });
    io.observe(sheet);
  }

  /* ---------- Now + sports ---------- */
  function renderNow() {
    $('#nowUpdated').textContent = SK.t('now.updated', { date: SK.formatMonth(SK.updated) });
    const ul = $('#nowList');
    ul.innerHTML = '';
    SK.now.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = SK.pick(item);
      ul.appendChild(li);
    });

    const ol = $('#sportsList');
    ol.innerHTML = '';
    SK.sports.forEach((s) => {
      const li = document.createElement('li');
      li.innerHTML = '<span class="sport-name"></span><span class="sport-note"></span>';
      li.firstChild.textContent = SK.pick(s.name);
      li.lastChild.textContent = SK.pick(s.note);
      ol.appendChild(li);
    });

    $('#golfHcp').textContent = SK.golf.handicap;
    $('#golfCourse').textContent = SK.pick(SK.golf.course);
    $('#golfPlace').textContent = SK.pick(SK.golf.place);
  }

  const holes = $('.scorecard-holes');
  if (holes) {
    for (let i = 1; i <= 18; i++) {
      const c = document.createElement('span');
      c.textContent = i;
      holes.appendChild(c);
    }
  }

  /* ---------- Contact: letters swell toward the cursor ---------- */
  const title = $('#contactTitle');
  let chars = [];
  function splitTitle() {
    const text = SK.t('contact.title');
    title.textContent = '';
    title.setAttribute('aria-label', text);
    chars = [];
    text.split(/(\s+)/).flatMap((part) => part.split(/(?<=[、。])/)).forEach((part) => {
      if (/^\s+$/.test(part)) { title.appendChild(document.createTextNode(' ')); return; }
      /* Japanese has no spaces: break after its commas instead. */
      if (title.lastChild && title.lastChild.nodeType === 1) title.appendChild(document.createElement('wbr'));
      const word = document.createElement('span');
      word.className = 'word';
      word.setAttribute('aria-hidden', 'true');
      [...part].forEach((ch) => {
        const s = document.createElement('span');
        s.className = 'ch';
        s.textContent = ch;
        word.appendChild(s);
        chars.push(s);
      });
      title.appendChild(word);
    });
    measure();
  }

  let centers = [];
  function measure() {
    chars.forEach((c) => c.style.setProperty('--p', 0));
    centers = chars.map((c) => {
      const r = c.getBoundingClientRect();
      return [r.left + r.width / 2 + window.scrollX, r.top + r.height / 2 + window.scrollY];
    });
  }

  let px = -9999, py = -9999, raf = 0, radius = 260;
  const paint = () => {
    raf = 0;
    chars.forEach((c, i) => {
      if (!centers[i]) return;
      const dx = centers[i][0] - px, dy = centers[i][1] - py;
      const p = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
      c.style.setProperty('--p', (p * p * (3 - 2 * p)).toFixed(3));
    });
  };

  if (title && !SK.reduceMotion && !SK.finePointer) {
    /* No cursor on touch screens: as the headline scrolls up the screen,
       a point of light travels through it, top-left to bottom-right. */
    const sweep = () => {
      raf = 0;
      if (!centers.length) return;
      const r = title.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const prog = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (innerHeight * 0.6)));
      const xs = centers.map((c) => c[0]), ys = centers.map((c) => c[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const t = prog * 1.5 - 0.25;
      radius = Math.max(110, (x1 - x0) * 0.42);
      px = x0 + (x1 - x0) * t;
      py = y0 + (y1 - y0) * t;
      paint();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sweep); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => { measure(); onScroll(); });
    SK.onLang(() => requestAnimationFrame(onScroll));
  }

  if (title && !SK.reduceMotion && SK.finePointer) {
    const host = $('.contact');
    host.addEventListener('pointerenter', measure);
    host.addEventListener('pointermove', (e) => {
      px = e.pageX; py = e.pageY;
      if (!raf) raf = requestAnimationFrame(paint);
    });
    host.addEventListener('pointerleave', () => { px = py = -9999; if (!raf) raf = requestAnimationFrame(paint); });
    window.addEventListener('resize', measure);
  }

  /* ---------- Résumé downloads (files listed in config.js) ---------- */
  function fmtSize(n) {
    if (!n) return '';
    return n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
  }
  function renderDownloads() {
    const section = $('#downloads');
    const ul = $('#dlList');
    if (!section || !ul) return;
    section.hidden = !SK.downloads.length;
    // One résumé up front (the one marked featured, else the first);
    // every other version sits in the dropdown underneath.
    const main = SK.downloads.find((d) => d.featured) || SK.downloads[0];
    const rest = SK.downloads.filter((d) => d !== main);
    const more = $('#dlMore');
    const moreList = $('#dlMoreList');
    ul.innerHTML = '';
    if (moreList) moreList.innerHTML = '';
    if (more) {
      more.hidden = !rest.length;
      $('#dlMoreLabel').textContent = SK.t('dl.more', { n: rest.length });
    }
    [main, ...rest].filter(Boolean).forEach((d, i) => {
      const href = SK.root + d.file;
      const li = document.createElement('li');
      li.className = 'dl-item';
      li.innerHTML =
        '<span class="dl-sheet"></span>' +
        '<div class="dl-body"><h3 class="dl-name"></h3><p class="dl-note"></p></div>' +
        '<p class="dl-meta"></p>' +
        '<div class="dl-actions">' +
          '<a class="btn btn-quiet" target="_blank" rel="noopener"></a>' +
          '<a class="btn btn-loud"></a>' +
        '</div>';
      li.querySelector('.dl-sheet').textContent = 'R-' + String(i + 1).padStart(2, '0');
      li.querySelector('.dl-name').textContent = SK.pick(d.title);
      li.querySelector('.dl-note').textContent = SK.pick(d.note);
      li.querySelector('.dl-meta').textContent = ['PDF', fmtSize(d.size), d.updated ? SK.t('dl.updated', { date: SK.formatMonth(d.updated) }) : '']
        .filter(Boolean).join('  ·  ');
      const [view, dl] = li.querySelectorAll('.dl-actions a');
      view.href = href;
      view.textContent = SK.t('dl.view');
      view.setAttribute('aria-label', SK.t('dl.view') + ': ' + SK.pick(d.title));
      dl.href = href;
      dl.download = d.saveAs || '';
      dl.textContent = SK.t('dl.download');
      dl.setAttribute('aria-label', SK.t('dl.download') + ': ' + SK.pick(d.title));
      (i === 0 || !moreList ? ul : moreList).appendChild(li);
    });
  }
  if (SK.downloadsReady) SK.downloadsReady.then(renderDownloads);

  /* ---------- Route: where I've lived ---------- */
  const route = $('#route');
  function renderRoute() {
    if (!route || !SK.route) return;
    route.innerHTML = '';
    SK.route.forEach((stop, i) => {
      const li = document.createElement('li');
      li.className = 'route-stop' + (stop.now ? ' is-now' : '');
      li.style.setProperty('--i', i);
      li.innerHTML = '<span class="route-years"></span><span class="route-dot" aria-hidden="true"></span><span class="route-place"></span><span class="route-note"></span>';
      li.querySelector('.route-years').textContent = typeof stop.years === 'string' ? stop.years : SK.pick(stop.years);
      li.querySelector('.route-place').textContent = SK.pick(stop.place);
      li.querySelector('.route-note').textContent = SK.pick(stop.note);
      if (stop.schools && stop.schools.length) {
        const ol = document.createElement('ol');
        ol.className = 'route-schools';
        stop.schools.forEach((s) => {
          const item = document.createElement('li');
          item.textContent = typeof s === 'string' ? s : SK.pick(s);
          ol.appendChild(item);
        });
        li.appendChild(ol);
      }
      if (stop.now) li.setAttribute('aria-current', 'true');
      route.appendChild(li);
    });

    const roots = $('#roots');
    if (!roots || !SK.roots) return;
    roots.innerHTML = '';
    SK.roots.forEach((r) => {
      const row = document.createElement('div');
      row.innerHTML = '<dt></dt><dd><span class="roots-place"></span><span class="roots-note"></span></dd>';
      row.querySelector('dt').textContent = SK.pick(r.who);
      row.querySelector('.roots-place').textContent = SK.pick(r.place);
      row.querySelector('.roots-note').textContent = SK.pick(r.note);
      roots.appendChild(row);
    });
  }
  /* Trace the route in, stop by stop, the first time it scrolls into view. */
  if (route && !SK.reduceMotion && 'IntersectionObserver' in window) {
    route.classList.add('will-draw');
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      route.classList.add('is-drawn');
    }, { threshold: 0.4 });
    io.observe(route);
  }

  /* ---------- Language changes ---------- */
  function renderAll() {
    renderRoute();
    paintHint();
    renderWork();
    renderNow();
    renderDownloads();
    if (title) splitTitle();
  }
  renderAll();
  SK.onLang(renderAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
})();
