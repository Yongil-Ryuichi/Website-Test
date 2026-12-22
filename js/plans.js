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
      s += R(186, 136, 96, 80) + T(234, 174, 'Claude', 'tx tx-lg') + T(234, 196, 'ChatGPT', 'tx tx-sm');
      const agents = [96, 176, 256];
      const jobs = ['Pickup', 'Rates', 'Comps'];
      agents.forEach((y, i) => {
        s += P(`M282 176 C 300 176, 296 ${y}, 316 ${y}`, 'sl') + C(338, y, 22) + T(338, y + 4, jobs[i], 'tx tx-sm');
        s += P(`M360 ${y} C 376 ${y}, 372 176, 388 176`, 'sl');
      });
      s += T(338, 62, 'Agents', 'tx tx-sm');
      s += R(388, 116, 72, 120) + L(396, 226, 452, 226, 'sl');
      [[398, 30], [412, 52], [426, 40], [440, 70]].forEach(([x, h]) => { s += R(x, 226 - h, 8, h); });
      s += T(424, 108, 'Dashboards', 'tx tx-sm');
      return s;
    },

    'rincon': () => {
      // Traced from the site plan: two hotels, office over medical office,
      // daycare with play area, retail and pads on Pomona Rincon Road.
      const rot = (x, y, a, t) => `<text class="tx tx-sm" x="${x}" y="${y}" text-anchor="middle" transform="rotate(${a} ${x} ${y - 3})">${t}</text>`;
      let s = P('M352 14 L474 186', 'sl') + P('M362 8 L478 168', 'sl');
      s += P('M37 306 L48 242 L114 181 L194 41 L349 34 L391 100 L443 174 L464 286 L434 306 Z', 'sl dash');
      s += P('M8 318 Q240 308 472 314', 'sl') + P('M8 340 Q240 330 472 336', 'sl');
      s += T(240, 330, 'Pomona Rincon Road', 'tx tx-sm');
      s += join(range(196, 344, 8), (x) => L(x, 73, x, 83, 'sl'));
      s += join(range(94, 206, 8), (y) => L(196, y, 206, y, 'sl'));
      [276, 300, 322].forEach((cx) => { s += join(range(92, 204, 8), (y) => L(cx - 5, y, cx + 5, y, 'sl')); });
      s += join(range(196, 330, 8), (x) => L(x, 209, x, 219, 'sl'));
      [229, 253].forEach((y) => { s += join(range(130, 196, 8), (x) => L(x, y, x, y + 10, 'sl')); });
      s += L(262, 306, 262, 222, 'sl') + L(284, 306, 284, 222, 'sl');
      s += R(213, 42, 108, 24) + T(267, 58, 'Hotel');
      s += R(212, 116, 46, 42) + T(235, 141, 'Office', 'tx tx-sm');
      s += R(212, 164, 46, 32) + T(235, 184, 'Medical', 'tx tx-sm');
      s += P('M148 121 L162 121 L162 166 L123 166 Z', 'sl dash') + T(148, 158, 'Play', 'tx tx-sm');
      s += R(162, 128, 26, 64) + rot(175, 163, -90, 'Daycare');
      s += R(120, 166, 42, 26) + T(141, 183, 'Retail', 'tx tx-sm');
      s += R(76, 222, 46, 62, 'pl', 14) + T(99, 257, 'Retail', 'tx tx-sm');
      s += R(213, 230, 42, 36) + T(234, 252, 'Pad', 'tx tx-sm');
      s += R(292, 248, 42, 36) + T(313, 270, 'Pad', 'tx tx-sm');
      s += P('M336 140 L360 131 L398 232 L374 242 Z') + rot(367, 190, 69, 'Hotel');
      s += P('M408 170 L440 176 L452 250 L412 256 Z', 'sl dash') + T(430, 217, 'Basin', 'tx tx-sm');
      s += T(464, 355, '2 hotels, 235 rooms', 'tx tx-sm', 'end');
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
      // Traced from the 1st-floor plan: west wing of suites on a corridor,
      // north block (115/110), core with restrooms, stair and elevators,
      // south suites running to the east end, new stair #2 on the west.
      let s = P('M40 120 H195 V20 H364 V155 H460 V310 H40 Z', 'sl dash');
      s += P('M50 130 H203 V30 H356 V165 H450 V300 H50 Z');
      s += L(50, 136, 203, 136, 'sl dash') + L(50, 294, 240, 294, 'sl dash');
      s += L(50, 201, 240, 201, 'sl') + L(50, 221, 203, 221, 'sl');
      s += L(100, 130, 100, 201) + L(138, 130, 138, 201) + L(203, 130, 203, 221);
      [88, 126, 164, 203].forEach((x) => { s += L(x, 221, x, 300); });
      s += L(203, 221, 240, 221) + L(240, 170, 240, 300) + L(283, 170, 283, 300) + L(356, 165, 356, 300);
      s += L(240, 170, 356, 170) + L(356, 204, 450, 204);
      s += L(240, 130, 356, 130) + L(283, 30, 283, 130);
      s += R(208, 138, 28, 28, 'sl') + R(208, 170, 28, 26, 'sl');
      s += R(322, 136, 30, 22, 'sl') + join(range(326, 348, 4), (x) => L(x, 136, x, 158, 'sl'));
      s += R(298, 150, 10, 12, 'sl') + R(310, 150, 10, 12, 'sl');
      s += R(30, 156, 20, 44) + join(range(161, 196, 5), (y) => L(30, y, 50, y, 'sl'));
      [70, 110, 150].forEach((x) => { s += P(`M${x} 201 v-10 a10 10 0 0 1 10 10`, 'sl'); });
      [60, 98, 136, 174, 212].forEach((x) => { s += P(`M${x} 221 v10 a10 10 0 0 0 10 -10`, 'sl'); });
      [[75, 170, '155'], [119, 170, '135'], [170, 170, '125'], [243, 84, '115'], [320, 84, '110'],
       [69, 266, '170'], [107, 266, '165'], [145, 266, '160'], [184, 266, '150'], [221, 266, '130'],
       [262, 240, '120'], [320, 240, '108'], [403, 255, '105'], [403, 188, '100']]
        .forEach(([x, y, n]) => { s += T(x, y, n, 'tx tx-sm'); });
      s += T(145, 214, 'Corridor', 'tx tx-sm');
      s += T(450, 330, '36,045 SF', 'tx', 'end') + T(40, 330, 'Office renovation, 1st floor', 'tx tx-sm', 'start');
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
