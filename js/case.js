/* ============================================================
   Case study page: renders a project from js/data.js.
   The page shell sets <html data-project="slug">.
   ============================================================ */

(function () {
  'use strict';
  const SK = window.SK;
  const slug = document.documentElement.dataset.project;
  const idx = SK.projects.findIndex((p) => p.slug === slug);
  if (idx < 0) return;
  const p = SK.projects[idx];
  const next = SK.projects[(idx + 1) % SK.projects.length];
  const $ = (s) => document.querySelector(s);

  const draw = $('#caseDraw');
  draw.innerHTML = SK.plan(p.slug);
  SK.stagger(draw.firstElementChild);
  requestAnimationFrame(() => draw.firstElementChild.classList.add('is-drawing'));

  function render() {
    document.title = SK.pick(p.name) + ' | Samuel Kammerman';
    $('#caseTitle').textContent = SK.pick(p.name);
    $('#caseSummary').textContent = SK.pick(p.summary);
    $('#caseLoc').textContent = SK.pick(p.location);
    $('#caseSize').textContent = SK.pick(p.size);
    $('#caseType').textContent = SK.pick(p.type);
    $('#caseRole').textContent = SK.pick(p.role);
    $('#caseSheet').textContent = p.sheet;

    const ul = $('#caseDid');
    ul.innerHTML = '';
    SK.pick(p.did).forEach((t) => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });

    const stat = $('#caseStat');
    stat.hidden = !p.stat;
    if (p.stat) {
      $('#caseStatValue').textContent = p.stat.value;
      $('#caseStatLabel').textContent = SK.pick(p.stat.label);
    }

    const n = $('#caseNext');
    n.href = '../' + next.slug + '/';
    $('#caseNextName').textContent = SK.pick(next.name);
  }
  render();
  SK.onLang(render);

  /* Photos: any gallery file named <slug>-*.jpg etc. */
  const section = $('#casePhotos');
  if (section && SK.loadMedia) {
    SK.loadMedia().then((items) => {
      const mine = items.filter((i) => i.project === p.slug);
      if (!mine.length) return;
      const grid = section.querySelector('.case-photos-grid');
      mine.forEach((item, i) => {
        const a = document.createElement('a');
        a.href = item.url;
        a.setAttribute('aria-label', item.caption + ' ' + (i + 1));
        a.appendChild(SK.mediaEl(item));
        a.addEventListener('click', (e) => { e.preventDefault(); SK.openLightbox(mine, i); });
        grid.appendChild(a);
      });
      section.hidden = false;
    });
  }
})();
