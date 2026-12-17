/* ============================================================
   Shared behavior for every page:
   language (EN / 日本語), command palette (⌘K), toasts,
   section tone (the page dims in quiet sections), nav state,
   dual clocks, résumé detection, contact wiring.
   ============================================================ */

(function () {
  'use strict';
  const SK = window.SK = window.SK || {};
  const doc = document.documentElement;
  const cfg = SK.config || {};

  SK.root = doc.dataset.root || '';
  SK.reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  SK.finePointer = matchMedia('(pointer: fine)').matches;
  SK.isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  SK.langs = ['en', 'ja', 'ko'];
  SK.lang = SK.langs.includes(doc.lang) ? doc.lang : 'en';
  SK.hasEmail = Boolean(cfg.email);

  /* Gallery link stays in the markup, hidden until config.showGallery. */
  if (cfg.showGallery) {
    const reveal = () => document.querySelectorAll('[data-gallery-link]').forEach((a) => { a.hidden = false; });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', reveal); else reveal();
  }

  /* ---------- i18n ---------- */
  const langListeners = [];
  SK.t = function (key, vars) {
    const d = SK.dict[SK.lang] || {};
    let s = key in d ? d[key] : (key in SK.dict.en ? SK.dict.en[key] : key);
    if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : ''));
    return s;
  };
  /* Pick the current language from an {en, ja} object. */
  SK.pick = (o) => (o && typeof o === 'object' ? (o[SK.lang] != null ? o[SK.lang] : o.en) : o);
  SK.onLang = (fn) => langListeners.push(fn);

  SK.formatMonth = function (ym) {
    const [y, m] = ym.split('-').map(Number);
    if (SK.lang === 'ja') return `${y}年${m}月`;
    if (SK.lang === 'ko') return `${y}년 ${m}월`;
    return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  };

  SK.applyI18n = function (scope) {
    const root = scope || document;
    root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = SK.t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':').map((s) => s && s.trim());
        if (attr && key) el.setAttribute(attr, SK.t(key));
      });
    });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === SK.lang)));
    if (doc.dataset.titleKey) document.title = SK.t(doc.dataset.titleKey) + ' | Samuel Kammerman';
  };

  SK.setLang = function (lang) {
    if (!SK.langs.includes(lang)) return;
    SK.lang = lang;
    doc.lang = lang;
    try { localStorage.setItem('sk-lang', lang); } catch (e) { /* private mode */ }
    SK.applyI18n();
    langListeners.forEach((fn) => fn(lang));
  };

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => SK.setLang(b.dataset.lang)));

  /* ---------- Contact wiring (single source: js/config.js) ---------- */
  document.querySelectorAll('[data-email-link]').forEach((a) => { if (SK.hasEmail) a.href = 'mailto:' + cfg.email; });
  document.querySelectorAll('[data-email-text]').forEach((el) => { el.textContent = cfg.email || ''; });
  document.querySelectorAll('[data-needs-email]').forEach((el) => { el.hidden = !SK.hasEmail; });
  document.querySelectorAll('[data-linkedin]').forEach((a) => { if (cfg.linkedin) a.href = cfg.linkedin; });

  /* ---------- Toast ---------- */
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  let toastTimer;
  SK.toast = function (msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2600);
  };

  SK.copyEmail = async function () {
    if (!SK.hasEmail) return;
    try {
      await navigator.clipboard.writeText(cfg.email);
      SK.toast(SK.t('toast.copied'));
    } catch (e) {
      SK.toast(SK.t('toast.copyFailed'));
    }
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-copy-email]')) { e.preventDefault(); SK.copyEmail(); }
  });

  /* ---------- Nav state + section tone ---------- */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const toned = document.querySelectorAll('[data-tone]');
  if (toned.length) {
    document.body.dataset.tone = toned[0].dataset.tone;
    const navLinks = document.querySelectorAll('.nav-links a[href*="#"]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        document.body.dataset.tone = en.target.dataset.tone;
        const id = en.target.id;
        navLinks.forEach((a) => {
          if (id && a.hash === '#' + id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-48% 0px -48% 0px' });
    toned.forEach((s) => io.observe(s));
  }

  /* ---------- Clocks (Pacific + Eastern) ---------- */
  const clocks = document.querySelectorAll('[data-clock]');
  function tickClocks() {
    const now = new Date();
    clocks.forEach((el) => {
      el.textContent = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.clock });
    });
  }
  if (clocks.length) { tickClocks(); setInterval(tickClocks, 20000); }

  /* ---------- Revised date ---------- */
  function paintRevised() {
    document.querySelectorAll('[data-revised]').forEach((el) => { el.textContent = SK.formatMonth(SK.updated); });
  }
  paintRevised();
  SK.onLang(paintRevised);

  /* ---------- Downloads: list only the files that exist ---------- */
  SK.downloads = [];
  const probe = (d) => fetch(SK.root + d.file, { method: 'HEAD' })
    .then((r) => {
      const type = r.headers.get('content-type') || '';
      if (!r.ok || type.includes('html')) return null;
      return Object.assign({}, d, { size: Number(r.headers.get('content-length')) || 0 });
    })
    .catch(() => null);
  SK.downloadsReady = (location.protocol.startsWith('http') ? Promise.all((cfg.downloads || []).map(probe)) : Promise.resolve([]))
    .then((found) => {
      SK.downloads = found.filter(Boolean);
      if (SK.downloads.length) document.querySelectorAll('[data-downloads-link], [data-resume]').forEach((el) => { el.hidden = false; });
      return SK.downloads;
    });

  /* ---------- Command palette ---------- */
  const isHome = doc.dataset.page === 'home';
  const home = (hash) => (isHome ? hash : SK.root + 'index.html' + hash);

  function actions() {
    const list = [
      { group: 'palette.go', key: 'pa.home', kw: 'home top start ホーム', run: () => go(isHome ? '#top' : SK.root + 'index.html') },
      { group: 'palette.go', key: 'pa.about', kw: 'about bio education 経歴', run: () => go(home('#about')) },
      { group: 'palette.go', key: 'pa.work', kw: 'work projects portfolio 実績', run: () => go(home('#work')) },
      { group: 'palette.go', key: 'pa.now', kw: 'now current sports golf soccer いま', run: () => go(home('#now')) },
      { group: 'palette.go', key: 'pa.contact', kw: 'contact email hire 連絡', run: () => go(home('#contact')) },
      SK.downloads.length && { group: 'palette.go', key: 'pa.downloads', kw: 'resume cv pdf download downloads 履歴書 이력서', run: () => go(home('#downloads')) },
      cfg.showGallery && { group: 'palette.go', key: 'pa.gallery', kw: 'gallery photos video ギャラリー 写真', run: () => go(SK.root + 'gallery.html') }
    ];
    (SK.projects || []).forEach((p) => {
      list.push({
        group: 'palette.projects',
        label: () => SK.pick(p.name),
        meta: () => SK.pick(p.location),
        kw: [p.name.en, p.name.ja, p.location.en, p.type.en, p.slug].join(' '),
        run: () => go(SK.root + 'work/' + p.slug + '/')
      });
    });
    if (SK.hasEmail) {
      list.push(
        { group: 'palette.actions', key: 'pa.copy', kw: 'copy email address clipboard コピー メール', run: () => SK.copyEmail() },
        { group: 'palette.actions', key: 'pa.email', kw: 'email mail write メール', run: () => { location.href = 'mailto:' + cfg.email; } }
      );
    }
    if (cfg.linkedin) list.push({ group: 'palette.actions', key: 'pa.linkedin', kw: 'linkedin social profile', run: () => window.open(cfg.linkedin, '_blank', 'noopener') });
    SK.downloads.forEach((d) => {
      list.push({
        group: 'palette.actions',
        label: () => SK.t('pa.resume') + ': ' + SK.pick(d.title),
        kw: 'resume cv pdf download 履歴書 이력서 ' + d.title.en,
        run: () => { const a = document.createElement('a'); a.href = SK.root + d.file; a.download = d.saveAs || ''; document.body.appendChild(a); a.click(); a.remove(); }
      });
    });
    list.push(
      ...LANG_ACTIONS.filter((l) => l.code !== SK.lang).map((l) => ({ group: 'palette.actions', label: () => l.label, kw: l.kw, run: () => SK.setLang(l.code) })),
      { group: 'palette.actions', key: 'pa.top', kw: 'top scroll up 上部', run: () => window.scrollTo({ top: 0, behavior: SK.reduceMotion ? 'auto' : 'smooth' }) }
    );
    return list.filter(Boolean);
  }

  /* Each language offers itself in its own words, whatever the page is in. */
  const LANG_ACTIONS = [
    { code: 'en', label: 'Switch to English', kw: 'language english 英語 영어 lang' },
    { code: 'ja', label: '日本語で表示', kw: 'language japanese 日本語 일본어 lang' },
    { code: 'ko', label: '한국어로 보기', kw: 'language korean 韓国語 한국어 lang' }
  ];

  function go(url) {
    if (url.startsWith('#')) {
      const el = document.querySelector(url);
      if (el) {
        el.scrollIntoView({ behavior: SK.reduceMotion ? 'auto' : 'smooth' });
        history.replaceState(null, '', url);
        return;
      }
    }
    location.href = url;
  }

  function score(q, text) {
    q = q.toLowerCase(); text = text.toLowerCase();
    if (!q) return 1;
    const idx = text.indexOf(q);
    if (idx >= 0) return 100 - idx;
    let ti = 0, s = 0;
    for (const ch of q) {
      const found = text.indexOf(ch, ti);
      if (found < 0) return 0;
      s += found === ti ? 3 : 1;
      ti = found + 1;
    }
    /* Loose subsequences ("e…l…p…r" scattered across a sentence) aren't matches. */
    return s >= q.length * 2 ? s : 0;
  }

  const palette = document.createElement('dialog');
  palette.className = 'palette';
  palette.innerHTML = `
    <div class="palette-box">
      <input class="palette-input" type="text" role="combobox" aria-expanded="true" aria-controls="paletteList" aria-autocomplete="list" autocomplete="off" spellcheck="false">
      <ul class="palette-list" id="paletteList" role="listbox"></ul>
      <p class="palette-hint"></p>
    </div>`;
  document.body.appendChild(palette);
  const pInput = palette.querySelector('.palette-input');
  const pList = palette.querySelector('.palette-list');
  const pHint = palette.querySelector('.palette-hint');
  let current = [], active = 0;

  const labelOf = (a) => (a.label ? a.label() : SK.t(a.key));

  function renderPalette() {
    const q = pInput.value.trim();
    current = actions()
      .map((a, i) => ({ a, i, s: score(q, labelOf(a) + ' ' + (a.kw || '')) }))
      .filter((x) => x.s > 0)
      .sort((x, y) => (q ? y.s - x.s : x.i - y.i))
      .map((x) => x.a);
    active = Math.min(active, Math.max(0, current.length - 1));
    pList.innerHTML = '';
    if (!current.length) {
      const li = document.createElement('li');
      li.className = 'palette-empty';
      li.textContent = SK.t('palette.empty');
      pList.appendChild(li);
      pInput.removeAttribute('aria-activedescendant');
      return;
    }
    let lastGroup = null;
    current.forEach((a, i) => {
      if (!q && a.group !== lastGroup) {
        const g = document.createElement('li');
        g.className = 'palette-group';
        g.setAttribute('role', 'presentation');
        g.textContent = SK.t(a.group);
        pList.appendChild(g);
        lastGroup = a.group;
      }
      const li = document.createElement('li');
      li.id = 'pa-' + i;
      li.className = 'palette-item';
      li.setAttribute('role', 'option');
      const label = document.createElement('span');
      label.textContent = labelOf(a);
      li.appendChild(label);
      if (a.meta) {
        const meta = document.createElement('small');
        meta.textContent = a.meta();
        li.appendChild(meta);
      }
      li.addEventListener('pointermove', () => { if (active !== i) { active = i; markActive(false); } });
      li.addEventListener('click', () => runActive(i));
      pList.appendChild(li);
    });
    markActive(true);
  }

  function markActive(scroll) {
    pList.querySelectorAll('.palette-item').forEach((li) => {
      const on = li.id === 'pa-' + active;
      li.setAttribute('aria-selected', String(on));
      if (on) {
        pInput.setAttribute('aria-activedescendant', li.id);
        if (scroll) li.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function runActive(i) {
    const a = current[i == null ? active : i];
    if (!a) return;
    SK.closePalette();
    a.run();
  }

  SK.openPalette = function () {
    if (palette.open) return;
    pInput.placeholder = SK.t('palette.placeholder');
    pInput.setAttribute('aria-label', SK.t('palette.label'));
    pHint.textContent = SK.finePointer ? SK.t('palette.hint') : '';
    pInput.value = '';
    active = 0;
    renderPalette();
    palette.showModal();
    pInput.focus();
  };
  SK.closePalette = function () { if (palette.open) palette.close(); };

  pInput.addEventListener('input', () => { active = 0; renderPalette(); });
  pInput.addEventListener('keydown', (e) => {
    const n = Math.max(1, current.length);
    if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % n; markActive(true); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + n) % n; markActive(true); }
    else if (e.key === 'Enter') { e.preventDefault(); runActive(); }
  });
  palette.addEventListener('click', (e) => { if (e.target === palette) SK.closePalette(); });

  document.addEventListener('keydown', (e) => {
    const t = e.target || {};
    const typing = /INPUT|TEXTAREA|SELECT/.test(t.tagName || '') || t.isContentEditable;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palette.open ? SK.closePalette() : SK.openPalette();
    } else if (e.key === '/' && !typing && !palette.open) {
      e.preventDefault();
      SK.openPalette();
    }
  });
  document.querySelectorAll('[data-palette-open]').forEach((b) => b.addEventListener('click', SK.openPalette));
  document.querySelectorAll('[data-kbd]').forEach((k) => { k.textContent = SK.isMac ? '⌘K' : 'Ctrl K'; });
  SK.onLang(() => { if (palette.open) { pInput.placeholder = SK.t('palette.placeholder'); renderPalette(); } });

  /* ---------- Go ---------- */
  SK.applyI18n();
  doc.classList.remove('i18n-pending');
})();
