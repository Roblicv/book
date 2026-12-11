/* Capítulo VI: una persona atravesada por neutrinos. Llegan en diagonal, como desde el Sol, la atraviesan sin
   tocar nada y cambian de sabor (de color) mientras viajan. Tocar la escena lanza una ráfaga y el corazón late.
   El contador estima cuántos neutrinos han atravesado a quien lee desde que abrió la página. */
(function () {
  var stage = document.getElementById('nu');
  if (!stage) return;
  var cv = stage.querySelector('canvas'), g = cv.getContext('2d'), heart = document.getElementById('nu-heart');
  var cap = document.getElementById('nu-cap');
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 360, H = 220, dpr = 1, live = [], t0 = performance.now(), last = t0, acc = 0;
  var cs = getComputedStyle(document.documentElement);
  function col(n) { return cs.getPropertyValue(n).trim() || '#E8702A'; }
  var C = [col('--nu1'), col('--nu2'), col('--nu3')];
  function size() {
    var r = stage.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = r.width * dpr; cv.height = r.height * dpr; g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
  }
  size(); addEventListener('resize', size);
  // Dirección fija, desde arriba a la derecha: todos vienen del mismo lado, como desde el Sol
  var DX = -Math.cos(0.5), DY = Math.sin(0.5);
  function spawn(fast) {
    var along = Math.random() * 1.0 - 0.2;   // reparte los puntos de entrada a lo largo del borde superior y derecho
    var x = along < 0.6 ? 80 + along / 0.6 * 300 : W + 10, y = along < 0.6 ? -10 : (along - 0.6) / 0.4 * H;
    live.push({ x: x, y: y, dx: DX, dy: DY, v: (fast ? 260 : 150) + Math.random() * 90, ph: Math.random() * 3, osc: 0.8 + Math.random() * 1.4, r: 1.3 + Math.random() * 0.9 });
  }
  // El corazón late siempre; al tocarlo late más rápido por un momento y pasa una ráfaga
  var fastT = 0;
  function burst() {
    for (var i = 0; i < 18; i++) spawn(true);
    heart.classList.add('fast');
    clearTimeout(fastT); fastT = setTimeout(function () { heart.classList.remove('fast'); }, 2600);
  }
  stage.addEventListener('click', burst);
  // Contador: unos 3,25 × 10^14 neutrinos por segundo atraviesan la silueta de una persona
  var RATE = 3.25e14, fmt = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
  function count(now) {
    var n = RATE * (now - t0) / 1000, txt;
    if (n < 1e12) txt = fmt.format(Math.round(n / 1e6)) + ' millones';
    else txt = fmt.format(Math.round(n / 1e12)) + ' billones';
    cap.textContent = 'Neutrinos que te han atravesado desde que abriste esta página: ' + txt;
  }
  if (still) {   // sin movimiento: una sola imagen con trayectorias quietas y el contador al día cada segundo
    for (var i = 0; i < 16; i++) { spawn(false); var d = live[i]; var k = 60 + Math.random() * 260; d.x += d.dx * k; d.y += d.dy * k; }
    live.forEach(function (d, i) { g.strokeStyle = C[i % 3]; g.globalAlpha = .55; g.lineWidth = 1; g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(d.x - d.dx * 30, d.y - d.dy * 30); g.stroke(); });
    setInterval(function () { count(performance.now()); }, 1000); count(t0);
    return;
  }
  var visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(stage);
  (function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    count(now);
    if (!visible) return;
    acc += dt * 9; while (acc > 1) { spawn(false); acc--; }   // unos nueve por segundo en pantalla: una muestra ínfima
    g.clearRect(0, 0, W, H);
    for (var i = live.length - 1; i >= 0; i--) {
      var d = live[i];
      d.x += d.dx * d.v * dt; d.y += d.dy * d.v * dt; d.ph += dt * d.osc;
      if (d.x < -30 || d.y > H + 30) { live.splice(i, 1); continue; }
      // oscilación de sabor: el color pasa de uno a otro mientras viaja
      var f = Math.floor(d.ph) % 3, fr = d.ph % 1, c = fr < .82 ? C[f] : C[(f + 1) % 3];
      g.strokeStyle = c; g.fillStyle = c;
      g.globalAlpha = .28; g.lineWidth = d.r * .9;
      g.beginPath(); g.moveTo(d.x, d.y); g.lineTo(d.x - d.dx * 22, d.y - d.dy * 22); g.stroke();
      g.globalAlpha = .9; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 6.283); g.fill();
    }
    g.globalAlpha = 1;
  })(t0);
})();

/* Reloj de novios: cuenta hacia adelante desde la noche de Fiero (viernes 20 de noviembre de 2026, 9:00 p. m., hora de Bogotá) */
(function () {
  var y = document.getElementById('n-y');
  if (!y) return;
  var START = Date.UTC(2026, 10, 21, 2, 0, 0);   // 20 nov, 21:00 en Bogotá (UTC−5)
  function addMonths(t, n) {
    var d = new Date(t), Y = d.getUTCFullYear(), m = d.getUTCMonth() + n, day = d.getUTCDate();
    var yy = Y + Math.floor(m / 12), mm = (m % 12 + 12) % 12, last = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate();
    return Date.UTC(yy, mm, Math.min(day, last), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds());
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  var ORD = ['primer', 'segundo', 'tercer', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo'];
  function tick() {
    var now = Math.max(Date.now(), START), a = new Date(START), b = new Date(now);
    var tm = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth());
    while (tm > 0 && addMonths(START, tm) > now) tm--;
    var rem = now - addMonths(START, tm), yrs = Math.floor(tm / 12);
    y.textContent = yrs;
    document.getElementById('n-m').textContent = tm % 12;
    document.getElementById('n-d').textContent = Math.floor(rem / 864e5);
    document.getElementById('n-h').textContent = pad(Math.floor(rem % 864e5 / 36e5));
    document.getElementById('n-n').textContent = pad(Math.floor(rem % 36e5 / 6e4));
    document.getElementById('n-s').textContent = pad(Math.floor(rem % 6e4 / 1e3));
    var from = addMonths(START, yrs * 12), to = addMonths(START, (yrs + 1) * 12), p = (now - from) / (to - from) * 100;
    document.getElementById('n-p').textContent = p.toFixed(2).replace('.', ',');
    document.getElementById('n-bar').style.width = p + '%';
    document.getElementById('n-next').textContent = ORD[yrs] || ((yrs + 1) + '.º');
  }
  tick(); setInterval(tick, 1000);
})();

/* Un neutrino gigante atraviesa el párrafo de Sheldon y Amy al aparecer en pantalla (y otra vez si se toca) */
(function () {
  var p = document.querySelector('.book p.big');
  if (!p || !p.animate) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var dot = document.createElement('span');
  dot.className = 'giant'; dot.setAttribute('aria-hidden', 'true');
  p.appendChild(dot);
  var cs = getComputedStyle(document.documentElement), C = ['--nu1', '--nu2', '--nu3'].map(function (n) { return cs.getPropertyValue(n).trim(); });
  function fly() {
    var w = p.offsetWidth, h = p.offsetHeight, ang = 0.5;
    var x0 = w + 80, y0 = h * .5 - (w + 160) * Math.tan(ang) / 2, x1 = -80, y1 = h * .5 + (w + 160) * Math.tan(ang) / 2;
    dot.animate([
      { transform: 'translate(' + x0 + 'px,' + y0 + 'px) rotate(' + (180 - ang * 57.3) + 'deg)', opacity: 0, filter: 'hue-rotate(0deg)' },
      { opacity: .85, offset: .12 },
      { opacity: .85, filter: 'hue-rotate(-18deg)', offset: .5 },
      { opacity: .85, offset: .88 },
      { transform: 'translate(' + x1 + 'px,' + y1 + 'px) rotate(' + (180 - ang * 57.3) + 'deg)', opacity: 0, filter: 'hue-rotate(10deg)' }
    ], { duration: 1600, easing: 'linear' });
  }
  var done = false;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es, ob) {
    if (es[0].isIntersecting && !done) { done = true; setTimeout(fly, 300); ob.disconnect(); }
  }, { threshold: .8 }).observe(p);
  p.addEventListener('click', fly);
})();
