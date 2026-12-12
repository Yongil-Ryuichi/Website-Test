/* ============================================================
   Topographic contour field (WebGL2).
   Any <canvas data-topo="hero|quiet"> gets a live terrain whose
   contour lines rise to meet the pointer. Optional readout:
   data-readout="#id" shows elevation + lat/long under the cursor.
   Pauses off-screen; renders on demand with reduced motion.
   ============================================================ */

(function () {
  'use strict';
  const SK = window.SK = window.SK || {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VERT = `#version 300 es
in vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

  const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime, uAmt, uIntro, uQuiet, uSeed, uStyle, uDot;
uniform vec2 uMouse;
out vec4 o;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
  return v;
}
float height(vec2 uv){
  float t = uTime * 0.025;
  vec2 p = uv * 1.5 + uSeed;
  float h = fbm(p + vec2(t, -0.6 * t));
  h += 0.4 * fbm(p * 0.45 - vec2(0.35 * t, 0.1 * t) + 3.1);
  float d = length(uv - uMouse);
  h += uAmt * 0.38 * exp(-d * d * 7.0);
  return h;
}
float iso(float v, float w){
  float fw = fwidth(v);
  return 1.0 - smoothstep(0.0, fw * w, abs(fract(v - 0.5) - 0.5));
}
const float N = 22.0;
const vec3 BG    = vec3(0.043, 0.086, 0.133);
const vec3 SLATE = vec3(0.235, 0.325, 0.420);
const vec3 BRASS = vec3(0.824, 0.682, 0.427);

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 s = gl_FragCoord.xy / uRes;
  float q = 1.0 - uQuiet * 0.45;
  float d = length(uv - uMouse);
  vec3 col = BG;
  /* Calmer styles keep the lower left (where the text sits) darkest. */
  vec2 vc = uStyle < 0.5 ? vec2(0.62, 0.62) : vec2(0.72, 0.7);
  float vig = smoothstep(1.25, 0.25, length((s - vc) * vec2(1.0, 1.25)));

  if (uStyle > 1.5 && uStyle < 2.5) {
    /* STIPPLE: the terrain as a field of survey dots. Dots on a contour
       line swell and the index lines turn brass; the cursor lifts them. */
    vec2 c = (floor(gl_FragCoord.xy / uDot) + 0.5) * uDot;
    vec2 cuv = (c - 0.5 * uRes) / uRes.y;
    float h = height(cuv);
    float on  = 1.0 - smoothstep(0.04, 0.12, abs(fract(h * N - 0.5) - 0.5));
    float onM = 1.0 - smoothstep(0.008, 0.025, abs(fract(h * N / 5.0 - 0.5) - 0.5));
    float dc = length(cuv - uMouse);
    float lamp = uAmt * exp(-dc * dc * 7.0);
    float r = uDot * (0.06 + 0.12 * on + 0.1 * lamp * on);
    float dotm = 1.0 - smoothstep(r - 0.7, r + 0.7, length(gl_FragCoord.xy - c));
    float reveal = smoothstep(h - 0.05, h + 0.05, uIntro * 1.9 - 0.1);
    col = mix(col, SLATE, dotm * (0.12 + 0.4 * on) * reveal * q);
    col = mix(col, BRASS, dotm * max(onM * 0.45, lamp * on * 0.95) * reveal * q);
    col = mix(BG * 0.72, col, vig);
    o = vec4(col, 1.0);
    return;
  }

  float h = height(uv);
  float minor = iso(h * N, 1.1);
  float major = iso(h * N / 5.0, 1.6);
  float reveal = smoothstep(h - 0.05, h + 0.05, uIntro * 1.9 - 0.1);

  if (uStyle < 0.5) {
    /* ORIGINAL: full-strength contours, brass index lines. */
    float glow = uAmt * exp(-d * d * 5.0);
    col = mix(col, SLATE, minor * 0.5 * reveal * q);
    col = mix(col, BRASS, major * (0.5 + 0.5 * glow) * reveal * q);
    col = mix(col, BRASS, minor * glow * 0.55 * reveal);
  } else if (uStyle < 1.5) {
    /* LANTERN: the map is barely there until the cursor (or, on a
       phone, a drifting light) shines on it. */
    float lamp = uAmt * exp(-d * d * 9.0);
    col = mix(col, SLATE, minor * 0.13 * reveal * q);
    col = mix(col, SLATE, major * 0.3 * reveal * q);
    col = mix(col, BRASS, major * lamp * 0.95 * reveal);
    col = mix(col, BRASS * 0.8, minor * lamp * 0.6 * reveal);
    col += BRASS * lamp * 0.03;
  } else {
    /* CALM: the same drawing, quieter: thin slate lines, faint brass. */
    float glow = uAmt * exp(-d * d * 6.0);
    col = mix(col, SLATE, minor * 0.24 * reveal * q);
    col = mix(col, BRASS, major * (0.22 + 0.4 * glow) * reveal * q);
    col = mix(col, BRASS, minor * glow * 0.25 * reveal);
  }
  col = mix(BG * 0.72, col, vig);
  o = vec4(col, 1.0);
}`;

  /* --- JS mirror of the height field, for the readout --- */
  const fract = (x) => x - Math.floor(x);
  function hash(x, y) {
    x = fract(x * 123.34); y = fract(y * 456.21);
    const d = x * (x + 45.32) + y * (y + 45.32);
    return fract((x + d) * (y + d));
  }
  function noise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
    return (a + (b - a) * ux) * (1 - uy) + (c + (d - c) * ux) * uy;
  }
  function fbm(x, y) {
    let v = 0, a = 0.5;
    for (let i = 0; i < 5; i++) { v += a * noise(x, y); const nx = 1.6 * x - 1.2 * y, ny = 1.2 * x + 1.6 * y; x = nx; y = ny; a *= 0.5; }
    return v;
  }
  function height(ux, uy, time, seed) {
    const t = time * 0.025;
    const px = ux * 1.5 + seed, py = uy * 1.5 + seed;
    return fbm(px + t, py - 0.6 * t) + 0.4 * fbm(px * 0.45 - 0.35 * t + 3.1, py * 0.45 - 0.1 * t + 3.1);
  }

  function compile(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
    return sh;
  }

  /* Background style. Default lives in js/config.js; ?bg=<name> previews
     another for the rest of the visit. */
  const STYLES = { original: 0, lantern: 1, stipple: 2, calm: 3 };
  const SPEED = { original: 1, lantern: 0.35, stipple: 0.3, calm: 0.3 };
  let style = (SK.config && SK.config.background) || 'lantern';
  try {
    const asked = new URLSearchParams(location.search).get('bg');
    if (asked && asked in STYLES) sessionStorage.setItem('sk-bg', asked);
    const kept = sessionStorage.getItem('sk-bg');
    if (kept && kept in STYLES) style = kept;
  } catch (e) { /* storage blocked: use the default */ }
  if (!(style in STYLES)) style = 'lantern';
  SK.background = style;
  document.documentElement.dataset.bg = style;

  function Topo(canvas) {
    const mode = canvas.dataset.topo || 'hero';
    const host = canvas.closest('[data-topo-host]') || canvas.parentElement;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) { host.classList.add('topo-off'); return; }

    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    } catch (e) { host.classList.add('topo-off'); return; }

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const U = {};
    ['uRes', 'uTime', 'uAmt', 'uIntro', 'uQuiet', 'uSeed', 'uMouse', 'uStyle', 'uDot'].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });

    const seed = mode === 'quiet' ? 7.3 : 0.0;
    gl.uniform1f(U.uQuiet, mode === 'quiet' ? 1 : 0);
    gl.uniform1f(U.uSeed, seed);
    gl.uniform1f(U.uStyle, STYLES[style]);
    const speed = SPEED[style];

    const readout = canvas.dataset.readout ? document.querySelector(canvas.dataset.readout) : null;
    /* Lantern keeps a light resting on the map so the hero isn't blank
       before the cursor arrives; it glides back there when the cursor leaves. */
    const rest = style === 'lantern' && mode === 'hero' ? { x: 0.42, y: 0.16, a: 0.6 } : null;
    const state = { w: 1, h: 1, tx: 0.35, ty: 0.05, mx: 0.35, my: 0.05, amt: 0, amtT: 0, visible: false, introStart: 0, raf: 0, dirty: true };
    if (rest) { state.tx = state.mx = rest.x; state.ty = state.my = rest.y; state.amtT = rest.a; }
    const T0 = 40;
    let time = T0;

    function resize() {
      const r = canvas.getBoundingClientRect();
      state.w = Math.max(1, r.width); state.h = Math.max(1, r.height);
      const budget = Math.sqrt(2.4e6 / (state.w * state.h));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5, budget);
      canvas.width = Math.round(state.w * dpr);
      canvas.height = Math.round(state.h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.uniform1f(U.uDot, 11 * dpr);
      state.dirty = true; kick();
    }

    function toUV(clientX, clientY) {
      const r = canvas.getBoundingClientRect();
      return [(clientX - r.left - r.width / 2) / r.height, (r.height / 2 - (clientY - r.top)) / r.height];
    }

    /* Touch screens have no cursor, so the hill wanders on its own and
       follows a finger while one is down. */
    const wander = !reduce && !matchMedia('(pointer: fine)').matches;
    let wanderAt = wander ? 0 : Infinity;
    function onMove(e) {
      if (e.pointerType !== 'mouse') wanderAt = Infinity;
      const [x, y] = toUV(e.clientX, e.clientY);
      state.tx = x; state.ty = y; state.amtT = mode === 'quiet' ? 0.7 : 1;
      state.dirty = true; kick();
      if (readout && e.pointerType === 'mouse') updateReadout(e, x, y);
    }
    function onLeave(e) {
      if (wander && e && e.pointerType !== 'mouse') { wanderAt = performance.now() + 1400; return; }
      if (rest) { state.tx = rest.x; state.ty = rest.y; state.amtT = rest.a; } else state.amtT = 0;
      state.dirty = true; kick(); if (readout) readout.classList.remove('is-on'); }

    function updateReadout(e, x, y) {
      const h = height(x, y, time, seed) + state.amt * 0.38;
      const ft = Math.round(260 + Math.max(0, h - 0.35) * 2400);
      const r = canvas.getBoundingClientRect();
      const lat = 34.15 - ((e.clientY - r.top) / r.height) * 0.3;
      const lon = 117.95 - ((e.clientX - r.left) / r.width) * 0.5;
      readout.querySelector('[data-ro="el"]').textContent = ft.toLocaleString('en-US') + ' ft';
      readout.querySelector('[data-ro="ll"]').textContent = lat.toFixed(3) + '° N  ' + lon.toFixed(3) + '° W';
      readout.style.transform = `translate(${e.clientX - r.left + 18}px, ${e.clientY - r.top + 18}px)`;
      readout.classList.add('is-on');
    }

    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerdown', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave, { passive: true });
    host.addEventListener('pointercancel', onLeave, { passive: true });

    function frame(now) {
      state.raf = 0;
      if (!state.visible || document.hidden) return;
      if (!state.introStart) state.introStart = now;
      const ip = reduce ? 1 : Math.min(1, (now - state.introStart) / 2600);
      const intro = 1 - Math.pow(1 - ip, 3);

      if (now >= wanderAt) {
        const t = now / 1000, a = state.w / state.h;
        state.tx = a * 0.34 * Math.sin(t * 0.21) + a * 0.08 * Math.sin(t * 0.57);
        state.ty = 0.26 * Math.sin(t * 0.17 + 1.3) - 0.04;
        state.amtT = mode === 'quiet' ? 0.55 : 0.85;
      }
      state.mx += (state.tx - state.mx) * 0.08;
      state.my += (state.ty - state.my) * 0.08;
      state.amt += (state.amtT - state.amt) * 0.05;
      if (!reduce) time = T0 + (now / 1000) * speed;

      gl.uniform1f(U.uTime, time);
      gl.uniform1f(U.uAmt, state.amt);
      gl.uniform1f(U.uIntro, intro);
      gl.uniform2f(U.uMouse, state.mx, state.my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      const settling = Math.abs(state.tx - state.mx) + Math.abs(state.ty - state.my) + Math.abs(state.amtT - state.amt) > 0.002;
      state.dirty = false;
      if (!reduce || settling || ip < 1) kick();
    }
    function kick() { if (!state.raf && state.visible && !document.hidden) state.raf = requestAnimationFrame(frame); }

    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([en]) => { state.visible = en.isIntersecting; kick(); }, { rootMargin: '80px' }).observe(canvas);
    document.addEventListener('visibilitychange', kick);
    resize();
    host.classList.add('topo-on');
  }

  SK.Topo = Topo;
  document.querySelectorAll('canvas[data-topo]').forEach((c) => Topo(c));
})();
