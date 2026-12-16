/* ============================================================
   Plan-view line drawings, one per project (viewBox 480 × 360).
   Diagrammatic, not to scale. SK.plan(slug) returns an <svg>.
   Classes: pl = primary line, sl = secondary line,
   dash = boundary, tx = label, pt = point.
   ============================================================ */

(function () {
  'use strict';
  const SK = window.SK = window.SK || {};

  const range = (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-6; x += s) r.push(x); return r; };
  const L = (x1, y1, x2, y2, c = 'pl') => `<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" pathLength="1"/>`;
  const R = (x, y, w, h, c = 'pl', rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} pathLength="1"/>`;
  const C = (cx, cy, r, c = 'pl') => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}" pathLength="1"/>`;
  const P = (d, c = 'pl') => `<path class="${c}" d="${d}" pathLength="1"/>`;
  const T = (x, y, s, c = 'tx', a = 'middle') => `<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const join = (arr, fn) => arr.map(fn).join('');

  const plans = {
    'brea-corporate-park': () => {
      let s = P('M24 24 H456 V320 H24 Z', 'sl dash');
      s += R(52, 48, 376, 252, 'sl', 26);
      const b = [[76, 72, 96, 56], [192, 72, 96, 56], [308, 72, 96, 56], [76, 148, 72, 64], [332, 148, 72, 64], [120, 232, 100, 44], [260, 232, 100, 44]];
      b.forEach(([x, y, w, h], i) => { s += R(x, y, w, h) + T(x + w / 2, y + h / 2 + 5, `B${i + 1}`, 'tx tx-sm'); });
      [[150, 174], [186, 210]].forEach(([y1, y2]) => { s += join(range(168, 312, 12), (x) => L(x, y1, x, y2, 'sl')); });
      s += T(24, 344, 'Office campus, sold by building', 'tx tx-sm', 'start');
      s += T(456, 344, '7 buildings, 230,675 SF', 'tx tx-sm', 'end');
      return s;
    },

    'site-diligence': () => {
      let s = L(20, 40, 460, 40, 'sl') + L(20, 62, 460, 62, 'sl') + L(20, 51, 460, 51, 'sl dash');
      s += T(24, 32, 'Freeway', 'tx tx-sm', 'start');
      s += P('M50 90 H430 V318 H50 Z');
      s += L(250, 90, 250, 318, 'sl') + L(340, 90, 340, 318, 'sl') + L(250, 204, 430, 204, 'sl');
      s += L(30, 150, 450, 150, 'sl dash') + T(422, 142, '500 FT', 'tx tx-sm', 'end');
      [[176, 8], [214, 8], [252, 7]].forEach(([y, n]) => { s += join(range(64, 64 + (n - 1) * 21, 21), (x) => R(x, y, 16, 24, 'sl')); });
      s += T(148, 300, '23 entitled units', 'tx tx-sm');
      s += T(295, 184, 'Phase I', 'tx tx-sm') + T(385, 184, 'ALTA', 'tx tx-sm') + T(295, 266, 'Zoning', 'tx tx-sm') + T(385, 266, 'Appraisal', 'tx tx-sm');
      [[50, 90], [430, 90], [430, 318], [50, 318]].forEach(([x, y]) => { s += C(x, y, 4, 'pt'); });
      s += T(456, 344, '3 sites', 'tx tx-sm', 'end');
      return s;
    },

    'pickleball': () => {
      let s = R(30, 40, 420, 260);
      const court = (x, y) =>
        R(x, y, 64, 104) + L(x - 6, y + 52, x + 70, y + 52, 'sl') +
        L(x, y + 36, x + 64, y + 36, 'sl') + L(x, y + 68, x + 64, y + 68, 'sl') +
        L(x + 32, y, x + 32, y + 36, 'sl') + L(x + 32, y + 68, x + 32, y + 104, 'sl');
      [50, 155, 260, 365].forEach((x) => { s += court(x, 56); });
      [102, 208, 314].forEach((x) => { s += court(x, 180); });
      range(30, 450, 105).forEach((x) => { s += R(x - 4, 166, 8, 8, 'pt'); });
      s += T(30, 326, 'Columns kept', 'tx tx-sm', 'start');
      s += T(450, 326, '7 courts, about 25,000 SF', 'tx tx-sm', 'end');
      return s;
    },

    'haven-gateway': () =>
      P('M30 36 H450 V332 H30 Z', 'sl dash') +
      L(70, 66, 410, 66, 'sl') + join(range(74, 404, 11), (x) => L(x, 44, x, 66, 'sl')) +
      R(70, 84, 340, 132) +
      join(range(90, 390, 20), (x) => L(x, 84, x, 92)) +
      join(range(84, 392, 16), (x) => R(x, 216, 9, 6)) +
      R(70, 226, 340, 50, 'sl') +
      join(range(74, 406, 12), (x) => L(x, 282, x, 318, 'sl')) +
      L(70, 318, 410, 318, 'sl') +
      T(240, 146, '281,000 SF', 'tx tx-lg') +
      T(240, 170, 'Class A distribution') +
      T(240, 256, 'Truck court', 'tx tx-sm') +
      T(40, 326, '14 AC', 'tx tx-sm', 'start'),

    'hotel-automation': () => {
      let s = '';
      const hotels = [60, 150, 240];
      hotels.forEach((y, i) => { s += R(28, y, 92, 48) + T(74, y + 29, `Hotel ${i + 1}`); });
      s += T(74, 50, '325 rooms', 'tx tx-sm');
      hotels.forEach((y) => { s += P(`M120 ${y + 24} C 155 ${y + 24}, 150 176, 186 176`, 'sl'); });
      s += R(186, 136, 96, 80) + T(234, 174, 'n8n', 'tx tx-lg') + T(234, 196, 'Python', 'tx tx-sm');
      const agents = [96, 176, 256];
      agents.forEach((y) => {
        s += P(`M282 176 C 300 176, 296 ${y}, 316 ${y}`, 'sl') + C(338, y, 22) + T(338, y + 4, 'LLM', 'tx tx-sm');
        s += P(`M360 ${y} C 376 ${y}, 372 176, 388 176`, 'sl');
      });
      s += T(338, 62, 'Checks', 'tx tx-sm');
      s += R(388, 116, 72, 120) + L(396, 226, 452, 226, 'sl');
      [[398, 30], [412, 52], [426, 40], [440, 70]].forEach(([x, h]) => { s += R(x, 226 - h, 8, h); });
      s += T(424, 108, 'Dashboards', 'tx tx-sm');
      return s;
    },

    'rincon': () => {
      let s = '';
      s += R(36, 36, 128, 64) + T(100, 73, 'Hotel');
      s += P('M184 36 H268 V124 H232 V84 H184 Z') + T(226, 64, 'Hotel');
      s += R(300, 36, 144, 72) + T(372, 77, 'Medical office');
      [150, 204].forEach((y) => { s += L(36, y, 444, y, 'sl') + join(range(36, 444, 12), (x) => L(x, y - 12, x, y + 12, 'sl')); });
      s += R(36, 248, 408, 56) + join([104, 172, 240, 308, 376], (x) => L(x, 248, x, 304));
      s += T(240, 328, 'Multi-tenant retail', 'tx tx-sm');
      s += T(444, 238, '2 hotels, 235 rooms', 'tx tx-sm', 'end');
      return s;
    },

    'ev-charging': () => {
      let s = '';
      [20, 170, 320].forEach((x0, i) => {
        s += R(x0 + 10, 44, 120, 84) + T(x0 + 70, 90, ['Medical office', 'Hotel', 'Hotel'][i]);
        s += L(x0 + 10, 206, x0 + 130, 206, 'sl') + join(range(x0 + 10, x0 + 130, 15), (x) => L(x, 182, x, 206, 'sl'));
        [x0 + 32, x0 + 92].forEach((cx) => {
          s += R(cx - 6, 214, 12, 18, 'pl', 2) + P(`M${cx + 1} 217 L${cx - 2} 223 H${cx + 2} L${cx - 1} 229`);
          s += L(cx, 232, cx, 280, 'sl');
        });
      });
      s += L(30, 280, 450, 280) + T(240, 304, 'Utility service', 'tx tx-sm');
      s += T(240, 330, '3 sites, SCE Charge Ready', 'tx tx-sm');
      return s;
    },

    'el-prado': () => {
      let s = P('M30 120 L60 40 L200 30 L360 40 L450 80 L460 250 L420 330 L120 340 L30 320 Z', 'sl dash');
      const holes = [
        ['M60 300 Q90 230 72 162', 70, 150],
        ['M100 150 Q150 140 188 82', 196, 70],
        ['M230 70 Q290 50 338 70', 352, 74],
        ['M384 94 Q420 140 410 198', 408, 212],
        ['M380 240 Q330 280 272 290', 258, 292],
        ['M230 304 Q180 290 142 312', 128, 314],
        ['M150 232 Q200 200 248 215', 262, 217],
        ['M304 192 Q324 150 302 124', 298, 110]
      ];
      holes.forEach(([d, gx, gy]) => {
        s += `<path class="fairway" d="${d}"/>` + P(d, 'sl') + C(gx, gy, 9) + L(gx, gy, gx, gy - 16) + P(`M${gx} ${gy - 16} L${gx + 8} ${gy - 12} L${gx} ${gy - 9}`);
      });
      s += P('M318 238 C 340 226, 368 236, 362 256 C 356 272, 326 270, 318 256 C 312 248, 312 242, 318 238 Z', 'sl');
      s += R(196, 138, 64, 34) + T(228, 160, 'Clubhouse', 'tx tx-sm');
      s += T(450, 346, '36 holes, 314 AC', 'tx tx-sm', 'end');
      return s;
    },

    'hacienda-heights': () => {
      let s = R(40, 40, 400, 260);
      range(40, 440, 50).forEach((x) => [40, 105, 170, 235, 300].forEach((y) => { s += `<circle class="pt" cx="${x}" cy="${y}" r="2.4"/>`; }));
      s += R(210, 140, 60, 60) + L(210, 140, 270, 200) + L(270, 140, 210, 200);
      s += L(40, 150, 210, 150) + L(270, 150, 440, 150) + L(40, 190, 210, 190) + L(270, 190, 440, 190);
      [125, 210, 300, 370].forEach((x) => { s += L(x, 40, x, 140); });
      [110, 190, 290, 370].forEach((x) => { s += L(x, 200, x, 300); });
      [70, 150, 235, 320, 395].forEach((x) => { s += P(`M${x} 150 v-16 a16 16 0 0 1 16 16`, 'sl'); });
      [60, 140, 220, 320, 400].forEach((x) => { s += P(`M${x} 190 v16 a16 16 0 0 0 16 -16`, 'sl'); });
      s += T(82, 100, 'Unit', 'tx tx-sm') + T(167, 100, 'Unit', 'tx tx-sm') + T(335, 100, 'Unit', 'tx tx-sm') + T(240, 260, 'Unit', 'tx tx-sm');
      s += T(440, 326, '36,045 SF', 'tx', 'end') + T(40, 326, 'Office renovation, trade bids', 'tx tx-sm', 'start');
      return s;
    },

    'lic-venue': () => {
      let s = P('M40 150 V40 H440 V316 H40 V200');
      s += L(40, 108, 440, 108) + join(range(90, 390, 50), (x) => L(x, 40, x, 108));
      s += L(40, 248, 440, 248) + join(range(90, 390, 50), (x) => L(x, 248, x, 316));
      range(40, 390, 50).forEach((x) => { s += T(x + 25, 78, 'KTV', 'tx tx-sm') + T(x + 25, 286, 'KTV', 'tx tx-sm'); });
      s += R(80, 146, 170, 28, 'pl', 14) + join(range(95, 235, 20), (x) => C(x, 188, 5, 'sl')) + T(165, 218, 'Bar', 'tx tx-sm');
      [[300, 156], [350, 156], [400, 156], [300, 204], [350, 204], [400, 204]].forEach(([x, y]) => { s += C(x, y, 13); });
      s += T(350, 236, 'Dining', 'tx tx-sm');
      s += P('M6 175 H34', 'sl') + P('M26 169 L34 175 L26 181', 'sl') + T(8, 164, 'Entry', 'tx tx-sm', 'start');
      return s;
    }
  };

  SK.plan = function (slug, title) {
    const fn = plans[slug];
    const body = fn ? fn() : '';
    const label = title ? `<title>${title}</title>` : '';
    return `<svg class="plan" viewBox="0 0 480 360" role="img" aria-hidden="${title ? 'false' : 'true'}" xmlns="http://www.w3.org/2000/svg">${label}${body}</svg>`;
  };

  /* Stagger draw-in order so lines sketch themselves in sequence. */
  SK.stagger = function (svg) {
    const lines = svg.querySelectorAll('.pl:not(.dash), .sl:not(.dash)');
    const step = Math.min(22, 900 / Math.max(1, lines.length));
    lines.forEach((n, i) => n.style.setProperty('--d', Math.round(i * step) + 'ms'));
  };
})();
