/* Capítulo K · La discordancia. Portada: un corte de roca que se transforma entre seis tipos de discordancia.
   Las capas de abajo giran, la superficie de erosión cambia de forma y las capas de arriba la cubren. */
(function () {
  var svg = document.getElementById('strata');
  if (!svg) return;
  var NS = 'http://www.w3.org/2000/svg';
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mk(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
  var X0 = 40, X1 = 320, Y0 = 18, Y1 = 182, PY = 95, NB = 10, BH = 24, NP = 41;

  // Texturas, como en los cortes geológicos dibujados a mano
  var defs = mk('defs', {});
  function pat(id, w, h, draw) { var p = mk('pattern', { id: id, width: w, height: h, patternUnits: 'userSpaceOnUse' }, defs); draw(p); }
  pat('kp-lines', 10, 5, function (p) { mk('path', { 'class': 'st-pat', d: 'M0 2.5H10' }, p); });
  pat('kp-dots', 7, 7, function (p) { mk('circle', { 'class': 'st-patf', cx: 2, cy: 2, r: .85 }, p); mk('circle', { 'class': 'st-patf', cx: 5.5, cy: 5.5, r: .85 }, p); });
  pat('kp-dash', 14, 6, function (p) { mk('path', { 'class': 'st-pat', d: 'M1 3H7' }, p); mk('path', { 'class': 'st-pat', d: 'M8 6H13M-6 0H-1' }, p); });
  pat('kp-brick', 16, 8, function (p) { mk('path', { 'class': 'st-pat', d: 'M0 0H16M0 4H16M4 0V4M12 4V8' }, p); });
  pat('kp-cross', 14, 14, function (p) { mk('path', { 'class': 'st-pat', d: 'M3 1V5M1 3H5M9 8L12 11M12 8L9 11' }, p); });
  pat('kp-blank', 8, 8, function () {});
  var lowerPats = ['kp-lines', 'kp-dots', 'kp-blank', 'kp-dash', 'kp-lines', 'kp-dots', 'kp-blank', 'kp-dash', 'kp-lines', 'kp-dots'];
  var upperPats = ['kp-brick', 'kp-blank', 'kp-dots'];
  var cpL = mk('clipPath', { id: 'k-low' }, defs), cpLp = mk('path', {}, cpL);
  var cpU = mk('clipPath', { id: 'k-up' }, defs), cpUp = mk('path', {}, cpU);
  var cpB = mk('clipPath', { id: 'k-box' }, defs); mk('rect', { x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 }, cpB);

  var all = mk('g', { 'clip-path': 'url(#k-box)' });
  var low = mk('g', { 'clip-path': 'url(#k-low)' }, all);
  var strata = mk('g', {}, low), bands = [];
  for (var i = NB - 1; i >= 0; i--) {   // se dibujan de abajo hacia arriba: la de encima tapa a la de abajo
    var g = mk('g', {}, strata), y = PY + i * BH;
    mk('rect', { x: -200, y: y, width: 760, height: BH, fill: 'var(--paper)' }, g);
    mk('rect', { x: -200, y: y, width: 760, height: BH, fill: 'url(#' + lowerPats[i] + ')' }, g);
    mk('path', { 'class': 'st-band-line', d: 'M-200 ' + y + 'H560' }, g);
    bands[i] = g;
  }
  var cryst = mk('g', {}, low);
  mk('rect', { 'class': 'st-cryst', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 }, cryst);
  mk('rect', { x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0, fill: 'url(#kp-cross)' }, cryst);
  var up = mk('g', { 'clip-path': 'url(#k-up)' }, all);
  [[Y0, 48], [48, 74], [74, 140]].forEach(function (b, k) {
    mk('rect', { x: X0, y: b[0], width: X1 - X0, height: b[1] - b[0], fill: 'var(--paper)' }, up);
    mk('rect', { x: X0, y: b[0], width: X1 - X0, height: b[1] - b[0], fill: 'url(#' + upperPats[k] + ')' }, up);
    if (k) mk('path', { 'class': 'st-band-line', d: 'M' + X0 + ' ' + b[0] + 'H' + X1 }, up);
  });
  var pebG = mk('g', {}, all), pebs = [];
  for (var q = 0; q < 6; q++) pebs.push(mk('ellipse', { 'class': 'st-peb', rx: 3.2, ry: 2.3 }, pebG));
  var uSolid = mk('path', { 'class': 'st-u' }), uDash = mk('path', { 'class': 'st-u dash' });
  mk('rect', { 'class': 'st-box', x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0 });

  var PROF = {
    flat: function () { return 0; },
    wave: function (t) { return Math.sin(2 * Math.PI * 1.25 * t + .4); },
    rough: function (t) { return .6 * Math.sin(2 * Math.PI * 1.7 * t) + .35 * Math.sin(2 * Math.PI * 4.3 * t + 1) + .25 * Math.sin(2 * Math.PI * 7.1 * t + 2); },
    soft: function (t) { return .7 * Math.sin(2 * Math.PI * .9 * t + 1) + .3 * Math.sin(2 * Math.PI * 2.6 * t); }
  };
  function surf(name, amp) { var a = []; for (var k = 0; k < NP; k++) a.push(PY + amp * PROF[name](k / (NP - 1))); return a; }
  function same(v) { var a = []; for (var k = 0; k < NB; k++) a.push(v); return a; }
  function fan() { var a = []; for (var k = 0; k < NB; k++) a.push(-(3 + k * 3.4)); return a; }
  var STATES = [
    { n: 'Paraconformidad', d: 'Capas paralelas y un contacto que parece normal. Entre ellas, sin embargo, falta tiempo.', ang: same(0), u: surf('flat', 0), c: 0, p: 0, s: 0 },
    { n: 'Discordancia angular', d: 'Las capas de abajo se inclinaron y la erosión las aplanó. Las nuevas se depositan horizontales encima.', ang: same(-20), u: surf('flat', 0), c: 0, p: 0, s: 1 },
    { n: 'Disconformidad', d: 'Capas paralelas separadas por una superficie de erosión irregular, a veces con cantos de la capa de abajo.', ang: same(0), u: surf('wave', 7), c: 0, p: 1, s: 1 },
    { n: 'Discordancia sintectónica', d: 'Las capas se depositan mientras el terreno se sigue inclinando: cada una queda menos inclinada que la anterior, en abanico.', ang: fan(), u: surf('flat', 0), c: 0, p: 0, s: 1 },
    { n: 'Discordancia angular erosiva', d: 'Capas inclinadas cortadas por una erosión profunda e irregular antes de quedar cubiertas.', ang: same(-24), u: surf('rough', 13), c: 0, p: 1, s: 1 },
    { n: 'Inconformidad', d: 'Rocas sedimentarias sobre rocas ígneas o metamórficas que la erosión dejó expuestas.', ang: same(0), u: surf('soft', 6), c: 1, p: .7, s: 1 }
  ];
  var cur = { ang: STATES[0].ang.slice(), u: STATES[0].u.slice(), c: 0, p: 0, s: 0 }, idx = 0, raf = 0;
  function xs(k) { return X0 + (X1 - X0) * k / (NP - 1); }
  function render(st) {
    for (var k = 0; k < NB; k++) bands[k].setAttribute('transform', 'rotate(' + st.ang[k].toFixed(2) + ' ' + X0 + ' ' + PY + ')');
    var line = '', back = '';
    for (var j = 0; j < NP; j++) line += (j ? 'L' : 'M') + xs(j).toFixed(1) + ' ' + st.u[j].toFixed(1);
    for (var j2 = NP - 1; j2 >= 0; j2--) back += 'L' + xs(j2).toFixed(1) + ' ' + st.u[j2].toFixed(1);
    cpLp.setAttribute('d', line + 'L' + X1 + ' ' + (Y1 + 5) + 'L' + X0 + ' ' + (Y1 + 5) + 'Z');
    cpUp.setAttribute('d', 'M' + X0 + ' ' + (Y0 - 5) + 'L' + X1 + ' ' + (Y0 - 5) + back.replace(/^L/, 'L') + 'Z');
    uSolid.setAttribute('d', line); uDash.setAttribute('d', line);
    uSolid.style.opacity = st.s; uDash.style.opacity = 1 - st.s;
    strata.style.opacity = 1 - st.c; cryst.style.opacity = st.c;
    pebs.forEach(function (e, n) {
      var j = (1 + n * 2.4) * (NP - 1) / 14, k0 = Math.floor(j), f = j - k0, yy = st.u[k0] * (1 - f) + st.u[Math.min(NP - 1, k0 + 1)] * f;
      e.setAttribute('cx', (X0 + (X1 - X0) * j / (NP - 1)).toFixed(1)); e.setAttribute('cy', (yy - 3.6).toFixed(1));
      e.style.opacity = st.p;
    });
  }
  var nameEl = document.getElementById('st-n'), descEl = document.getElementById('st-d'), cntEl = document.getElementById('st-c');
  function caption() {
    nameEl.textContent = STATES[idx].n; descEl.textContent = STATES[idx].d;
    cntEl.textContent = (idx + 1) + ' / ' + STATES.length + ' · toca para cambiar';
    svg.setAttribute('aria-label', 'Corte de roca: ' + STATES[idx].n + '. Toca para pasar al siguiente tipo de discordancia.');
  }
  function go(n) {
    idx = n; caption();
    var from = { ang: cur.ang.slice(), u: cur.u.slice(), c: cur.c, p: cur.p, s: cur.s }, to = STATES[idx];
    if (still) { cur = { ang: to.ang.slice(), u: to.u.slice(), c: to.c, p: to.p, s: to.s }; render(cur); return; }
    cancelAnimationFrame(raf);
    var t0 = null;
    (function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / 1100), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      for (var a = 0; a < NB; a++) cur.ang[a] = from.ang[a] + (to.ang[a] - from.ang[a]) * e;
      for (var b = 0; b < NP; b++) cur.u[b] = from.u[b] + (to.u[b] - from.u[b]) * e;
      cur.c = from.c + (to.c - from.c) * e; cur.p = from.p + (to.p - from.p) * e; cur.s = from.s + (to.s - from.s) * e;
      render(cur);
      if (k < 1) raf = requestAnimationFrame(step);
    })(performance.now());
  }
  svg.addEventListener('click', function () { go((idx + 1) % STATES.length); });
  svg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go((idx + 1) % STATES.length); } });
  render(cur); caption();
})();

/* Las ilustraciones de Karen, redibujadas con la paleta del libro */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function svgEl(id, vb) { var host = document.getElementById(id); if (!host) return null; host.innerHTML = '<svg viewBox="' + vb + '" aria-hidden="true"></svg>'; return host.firstChild; }
  function mk(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
  function txt(p, x, y, s, cls, anchor) { var t = mk('text', { 'class': 'kf-lab ' + (cls || ''), x: x, y: y, 'text-anchor': anchor || 'start' }, p); t.textContent = s; return t; }

  // Hiato: la columna de roca frente a la columna del tiempo
  var s = svgEl('fig-hiato', '0 0 360 180');
  if (s) {
    var head = function (x, w) { var t = mk('text', { 'class': 'kf-head', x: x, y: 13, 'text-anchor': 'middle' }, s); t.textContent = w; };
    head(95, 'Roca'); head(222, 'Tiempo');
    mk('rect', { 'class': 'kf-young', x: 30, y: 22, width: 130, height: 36 }, s);
    mk('rect', { 'class': 'kf-mid', x: 30, y: 58, width: 130, height: 50 }, s);
    mk('rect', { 'class': 'kf-old', x: 30, y: 108, width: 130, height: 62 }, s);
    mk('rect', { 'class': 'kf-edge', x: 30, y: 22, width: 130, height: 148 }, s);
    mk('path', { 'class': 'kf-in', d: 'M30 108H160' }, s);
    mk('path', { 'class': 'kf-u', d: 'M30 58H160' }, s);
    mk('rect', { 'class': 'kf-young', x: 207, y: 22, width: 30, height: 20 }, s);
    mk('rect', { 'class': 'kf-mid', x: 207, y: 82, width: 30, height: 38 }, s);
    mk('rect', { 'class': 'kf-old', x: 207, y: 120, width: 30, height: 50 }, s);
    mk('rect', { 'class': 'kf-edge', x: 207, y: 22, width: 30, height: 148 }, s);
    mk('rect', { 'class': 'kf-ud', x: 207, y: 42, width: 30, height: 40 }, s);
    mk('path', { 'class': 'kf-gone', d: 'M160 58L207 42M160 58L207 82' }, s);
    txt(s, 247, 36, 'Capa joven');
    txt(s, 247, 59, 'Hiato: el tiempo pasó,', 'h'); txt(s, 247, 73, 'pero no dejó capa', 'h');
    txt(s, 247, 105, 'Capas intermedias');
    txt(s, 247, 149, 'Capas antiguas');
  }

  // Paraconformidad: un contacto que parece normal
  s = svgEl('fig-para', '0 0 360 170');
  if (s) {
    mk('rect', { 'class': 'kf-young', x: 40, y: 15, width: 140, height: 32 }, s);
    mk('rect', { 'class': 'kf-pink', x: 40, y: 47, width: 140, height: 36 }, s);
    mk('rect', { 'class': 'kf-mid', x: 40, y: 83, width: 140, height: 34 }, s);
    mk('rect', { 'class': 'kf-old', x: 40, y: 117, width: 140, height: 40 }, s);
    mk('path', { 'class': 'kf-in', d: 'M40 47H180M40 117H180' }, s);
    mk('rect', { 'class': 'kf-edge', x: 40, y: 15, width: 140, height: 142 }, s);
    mk('path', { 'class': 'kf-ud', d: 'M40 83H180' }, s);
    mk('path', { 'class': 'kf-in', d: 'M186 83H198', style: 'opacity:.8;stroke:var(--hot)' }, s);
    txt(s, 204, 35, 'Capas paralelas,', 'm'); txt(s, 204, 49, 'sin erosión visible', 'm');
    txt(s, 204, 80, 'El contacto parece normal,', 'h'); txt(s, 204, 94, 'pero aquí falta tiempo', 'h');
    txt(s, 204, 135, 'Solo la delatan las edades', 'm'); txt(s, 204, 149, 'o los fósiles', 'm');
  }

  // Figuras en tres pasos: tocar para avanzar
  function stepper(id, build, labels) {
    var host = document.getElementById(id); if (!host) return;
    var s = svgEl(id, '0 0 360 170'), steps = build(s), n = 0;
    host.classList.add('kfig-step'); host.setAttribute('role', 'button'); host.setAttribute('tabindex', '0');
    var lab = document.createElement('span'); lab.className = 'kf-steplab'; host.appendChild(lab);
    var dots = document.createElement('span'); dots.className = 'kf-dots'; dots.setAttribute('aria-hidden', 'true');
    labels.forEach(function () { dots.appendChild(document.createElement('i')); }); host.appendChild(dots);
    function show() {
      steps.forEach(function (g, k) { g.classList.toggle('on', k <= n && (k === n || g.getAttribute('data-keep'))); });
      lab.textContent = labels[n];
      Array.prototype.forEach.call(dots.children, function (d, k) { d.classList.toggle('on', k === n); });
      host.setAttribute('aria-label', labels[n] + '. Toca para el siguiente paso.');
    }
    host.addEventListener('click', function () { n = (n + 1) % labels.length; show(); });
    host.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); n = (n + 1) % labels.length; show(); } });
    show();
  }
  function g(p, cls) { return mk('g', { 'class': 'stp ' + (cls || '') }, p); }

  stepper('fig-angular', function (s) {
    var X0 = 100, X1 = 260, B = 150;
    function cut(k, p) { var ya = 110 + k * 13, yb = 52 + k * 13, t = (ya - 110) / (ya - yb); mk('path', { 'class': 'kf-in', d: 'M' + X0 + ' ' + ya + 'L' + (X0 + (X1 - X0) * t).toFixed(1) + ' 110' }, p); }
    // 1. capas depositadas e inclinadas
    var a = g(s);
    mk('path', { 'class': 'kf-mid', d: 'M' + X0 + ' 110L' + X1 + ' 52V' + B + 'H' + X0 + 'Z' }, a);
    for (var k = 1; k < 4; k++) mk('path', { 'class': 'kf-in', d: 'M' + X0 + ' ' + (110 + k * 13) + 'L' + X1 + ' ' + (52 + k * 13) }, a);
    mk('path', { 'class': 'kf-edge', d: 'M' + X0 + ' 110L' + X1 + ' 52V' + B + 'H' + X0 + 'Z' }, a);
    // 2. la erosión las aplana
    var b = g(s);
    mk('path', { 'class': 'kf-mid', d: 'M' + X0 + ' 110H' + X1 + 'V' + B + 'H' + X0 + 'Z' }, b);
    for (var k2 = 1; k2 < 4; k2++) cut(k2, b);
    mk('path', { 'class': 'kf-gone', d: 'M' + X0 + ' 110L' + X1 + ' 52V110' }, b);
    mk('path', { 'class': 'kf-edge', d: 'M' + X0 + ' 110H' + X1 + 'V' + B + 'H' + X0 + 'Z' }, b);
    mk('path', { 'class': 'kf-u', d: 'M' + X0 + ' 110H' + X1 }, b);
    // 3. capas nuevas, horizontales
    var c = g(s);
    mk('path', { 'class': 'kf-mid', d: 'M' + X0 + ' 110H' + X1 + 'V' + B + 'H' + X0 + 'Z' }, c);
    for (var k3 = 1; k3 < 4; k3++) cut(k3, c);
    mk('rect', { 'class': 'kf-pink', x: X0, y: 74, width: X1 - X0, height: 36 }, c);
    mk('rect', { 'class': 'kf-young', x: X0, y: 38, width: X1 - X0, height: 36 }, c);
    mk('path', { 'class': 'kf-in', d: 'M' + X0 + ' 74H' + X1 }, c);
    mk('rect', { 'class': 'kf-edge', x: X0, y: 38, width: X1 - X0, height: B - 38 }, c);
    mk('path', { 'class': 'kf-u', d: 'M' + X0 + ' 110H' + X1 }, c);
    return [a, b, c];
  }, ['1. Se depositan y se inclinan', '2. La erosión las aplana', '3. Capas nuevas, horizontales']);

  stepper('fig-discon', function (s) {
    var X0 = 100, X1 = 260, B = 150;
    function wave() { var d = ''; for (var k = 0; k <= 24; k++) { var t = k / 24; d += (k ? 'L' : 'M') + (X0 + (X1 - X0) * t).toFixed(1) + ' ' + (98 + 6 * Math.sin(2 * Math.PI * (1.1 * t + .55))).toFixed(1); } return d; }
    var W = wave();
    var a = g(s);
    mk('rect', { 'class': 'kf-mid', x: X0, y: 74, width: X1 - X0, height: 44 }, a);
    mk('rect', { 'class': 'kf-old', x: X0, y: 118, width: X1 - X0, height: 32 }, a);
    mk('rect', { 'class': 'kf-edge', x: X0, y: 74, width: X1 - X0, height: B - 74 }, a);
    mk('path', { 'class': 'kf-in', d: 'M' + X0 + ' 118H' + X1 }, a);
    var b = g(s);
    mk('path', { 'class': 'kf-mid', d: W + 'L' + X1 + ' 118H' + X0 + 'Z' }, b);
    mk('rect', { 'class': 'kf-old', x: X0, y: 118, width: X1 - X0, height: 32 }, b);
    mk('rect', { 'class': 'kf-gone', x: X0, y: 74, width: X1 - X0, height: 30 }, b);
    mk('path', { 'class': 'kf-edge', d: W + 'L' + X1 + ' ' + B + 'H' + X0 + 'Z' }, b);
    mk('path', { 'class': 'kf-in', d: 'M' + X0 + ' 118H' + X1 }, b);
    mk('path', { 'class': 'kf-u', d: W }, b);
    var c = g(s);
    mk('rect', { 'class': 'kf-young', x: X0, y: 58, width: X1 - X0, height: 52 }, c);
    mk('path', { 'class': 'kf-mid', d: W + 'L' + X1 + ' 118H' + X0 + 'Z' }, c);
    mk('rect', { 'class': 'kf-old', x: X0, y: 118, width: X1 - X0, height: 32 }, c);
    mk('rect', { 'class': 'kf-pink', x: X0, y: 34, width: X1 - X0, height: 24 }, c);
    mk('path', { 'class': 'kf-in', d: 'M' + X0 + ' 58H' + X1 + 'M' + X0 + ' 118H' + X1 }, c);
    mk('rect', { 'class': 'kf-edge', x: X0, y: 34, width: X1 - X0, height: B - 34 }, c);
    mk('path', { 'class': 'kf-u', d: W }, c);
    [[122, 95], [176, 90], [232, 97]].forEach(function (p) { mk('ellipse', { cx: p[0], cy: p[1] - 4, rx: 3.4, ry: 2.4, fill: 'var(--ink)', opacity: .55 }, c); });
    return [a, b, c];
  }, ['1. Capas paralelas', '2. La erosión se lleva una parte', '3. La siguiente capa se apoya encima']);
})();
