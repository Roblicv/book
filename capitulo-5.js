/* Capítulo V: dos imanes con los motivos de El beso. El rectángulo (él) y el círculo (ella) se arrastran;
   al acercarse aparecen las líneas del campo y, a cierta distancia, se juntan solos. Se pueden volver a separar. */
(function () {
  var svg = document.getElementById('imanes');
  if (!svg) return;
  var cap = document.getElementById('i-cap');
  var NS = 'http://www.w3.org/2000/svg', W = 360, H = 170;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FIELD = 175, SNAP = 74, HALF = 24, R = 24, TOUCH = HALF + R + 1;
  function mk(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }

  var gF = mk('g', {});
  var lines = [-26, -13, 0, 13, 26].map(function () { return mk('path', { 'class': 'fl' }, gF); });
  var pulse = mk('circle', { 'class': 'im-pulse', r: 30 });

  // Él: un rectángulo con rectángulos, como el manto de la pintura
  var A = { x: 78, y: 92, g: mk('g', { 'class': 'im', tabindex: 0, role: 'button', 'aria-label': 'Imán rectangular. Arrastra o pulsa Enter para acercarlo al otro.' }) };
  mk('rect', { 'class': 'im-edge', x: -HALF, y: -HALF, width: HALF * 2, height: HALF * 2, rx: 2 }, A.g);
  [[-15, -15, 9, 14], [-3, -15, 7, 8], [7, -15, 8, 10], [-15, 2, 7, 12], [-5, -4, 9, 7], [7, -2, 8, 15], [-5, 6, 9, 9]].forEach(function (r, i) {
    mk('rect', { 'class': i % 2 ? 'im-b' : 'im-a', x: r[0], y: r[1], width: r[2], height: r[3] }, A.g);
  });
  // Ella: un círculo con círculos y flores, como el vestido
  var B = { x: 282, y: 78, g: mk('g', { 'class': 'im', tabindex: 0, role: 'button', 'aria-label': 'Imán circular. Arrastra o pulsa Enter para acercarlo al otro.' }) };
  mk('circle', { 'class': 'im-edge', r: R }, B.g);
  [[0, 0, 7], [-11, -9, 4.5], [11, -8, 5], [-10, 10, 4], [10, 11, 5.5], [0, -16, 3], [0, 16, 3]].forEach(function (c, i) {
    mk('circle', { 'class': 'im-b', cx: c[0], cy: c[1], r: c[2] }, B.g);
    if (i < 5) mk('circle', { 'class': 'im-c', cx: c[0], cy: c[1], r: Math.max(1.2, c[2] * .3) }, B.g);
  });
  [[-17, 0], [17, 0], [-6, -19], [6, 19]].forEach(function (p) {
    for (var k = 0; k < 5; k++) { var a = k * 1.2566; mk('circle', { 'class': 'im-c', cx: p[0] + 2.2 * Math.cos(a), cy: p[1] + 2.2 * Math.sin(a), r: .9 }, B.g); }
  });

  var joined = false, anim = 0;
  function dist() { return Math.hypot(B.x - A.x, B.y - A.y); }
  function clamp(o) { o.x = Math.max(30, Math.min(W - 30, o.x)); o.y = Math.max(30, Math.min(H - 30, o.y)); }
  function draw() {
    A.g.setAttribute('transform', 'translate(' + A.x.toFixed(1) + ' ' + A.y.toFixed(1) + ')');
    B.g.setAttribute('transform', 'translate(' + B.x.toFixed(1) + ' ' + B.y.toFixed(1) + ')');
    var d = dist(), k = Math.max(0, Math.min(1, (FIELD - d) / (FIELD - TOUCH)));
    var ux = (B.x - A.x) / (d || 1), uy = (B.y - A.y) / (d || 1), nx = -uy, ny = ux;
    [-26, -13, 0, 13, 26].forEach(function (o, i) {
      var sx = A.x + ux * HALF + nx * o * .45, sy = A.y + uy * HALF + ny * o * .45;
      var ex = B.x - ux * R + nx * o * .45, ey = B.y - uy * R + ny * o * .45;
      var bulge = o * (1.6 - k * .9);
      var mx = (sx + ex) / 2 + nx * bulge, my = (sy + ey) / 2 + ny * bulge;
      lines[i].setAttribute('d', 'M' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1));
    });
    gF.setAttribute('opacity', (joined ? 0 : k * .75).toFixed(2));
  }
  function say(t) { if (cap.textContent !== t) cap.textContent = t; }
  function status() {
    if (joined) say('Se corresponden.');
    else if (dist() < FIELD) say('Ya se sienten.');
    else say('Arrastra un imán hacia el otro.');
  }
  function join(moving) {   // el que no se está moviendo también avanza: los dos van al encuentro
    cancelAnimationFrame(anim);
    var other = moving === A ? B : A, t0 = null;
    var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, d = dist();
    var ux = (B.x - A.x) / (d || 1), uy = (B.y - A.y) / (d || 1);
    var ta = { x: mx - ux * TOUCH / 2, y: my - uy * TOUCH / 2 }, tb = { x: mx + ux * TOUCH / 2, y: my + uy * TOUCH / 2 };
    var fa = { x: A.x, y: A.y }, fb = { x: B.x, y: B.y };
    function done() {
      joined = true; draw(); status();
      pulse.setAttribute('cx', mx.toFixed(1)); pulse.setAttribute('cy', my.toFixed(1));
      pulse.style.transformOrigin = mx.toFixed(1) + 'px ' + my.toFixed(1) + 'px';
      pulse.classList.remove('go'); void pulse.getBBox(); pulse.classList.add('go');
      center();
    }
    if (still) { A.x = ta.x; A.y = ta.y; B.x = tb.x; B.y = tb.y; done(); return; }
    (function step(t) {
      if (t0 === null) t0 = t;
      var q = Math.min(1, (t - t0) / 420), e = q * q * q;   // acelera al acercarse, como la fuerza entre imanes
      A.x = fa.x + (ta.x - fa.x) * e; A.y = fa.y + (ta.y - fa.y) * e;
      B.x = fb.x + (tb.x - fb.x) * e; B.y = fb.y + (tb.y - fb.y) * e;
      draw();
      if (q < 1) anim = requestAnimationFrame(step); else done();
    })(performance.now());
  }
  function center() {   // ya juntos, se acomodan con calma en el centro
    if (still) return;
    var dx = W / 2 - (A.x + B.x) / 2, dy = H / 2 - (A.y + B.y) / 2, fa = { x: A.x, y: A.y }, fb = { x: B.x, y: B.y }, t0 = null;
    (function step(t) {
      if (t0 === null) t0 = t;
      var q = Math.min(1, (t - t0) / 900), e = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      A.x = fa.x + dx * e; A.y = fa.y + dy * e; B.x = fb.x + dx * e; B.y = fb.y + dy * e;
      draw();
      if (q < 1 && joined) anim = requestAnimationFrame(step);
    })(performance.now());
  }
  function pt(e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }

  [A, B].forEach(function (o) {
    var off = null;
    o.g.addEventListener('pointerdown', function (e) {
      e.preventDefault(); cancelAnimationFrame(anim);
      var p = pt(e); off = { x: o.x - p.x, y: o.y - p.y };
      o.g.classList.add('drag'); o.g.setPointerCapture(e.pointerId);
      svg.appendChild(o.g);
    });
    o.g.addEventListener('pointermove', function (e) {
      if (!off) return;
      var p = pt(e); o.x = p.x + off.x; o.y = p.y + off.y; clamp(o);
      if (joined && dist() > TOUCH + 18) joined = false;   // separarlos
      if (!joined && dist() < SNAP) { off = null; o.g.classList.remove('drag'); join(o); return; }
      draw(); status();
    });
    function end() {
      if (!off) return; off = null; o.g.classList.remove('drag');
      if (!joined && dist() < FIELD * .62) join(o);   // al soltarlo dentro del campo, se atraen
      else status();
    }
    o.g.addEventListener('pointerup', end); o.g.addEventListener('pointercancel', end);
    o.g.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (joined) { joined = false; A.x = 78; A.y = 92; B.x = 282; B.y = 78; draw(); status(); }
      else join(o);
    });
  });
  draw(); status();
})();
