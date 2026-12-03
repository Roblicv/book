/* Índice: capítulos bloqueados */
(function () {
  var msg = document.getElementById('msg');
  Array.prototype.forEach.call(document.querySelectorAll('.index li.lock'), function (li) {
    function nudge() {
      li.classList.remove('shake'); void li.offsetWidth; li.classList.add('shake');
      msg.textContent = 'Este capítulo todavía no existe. La anomalía sigue bajo observación.';
    }
    li.addEventListener('click', nudge);
    li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nudge(); } });
  });
})();

/* Entrada animada: título letra por letra y luego el índice, cada vez que se carga la página. */
(function () {
  var root = document.documentElement;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) { root.classList.remove('anim'); return; }
  var h1 = document.querySelector('.cover h1'), i = 0;
  if (h1) {
    h1.setAttribute('aria-label', h1.textContent);
    h1.innerHTML = h1.textContent.split(' ').map(function (w) {
      return '<span class="w" aria-hidden="true">' + w.split('').map(function (c) {
        return '<span class="ch" style="transition-delay:' + (0.04 * i++).toFixed(2) + 's">' + c + '</span>';
      }).join('') + '</span>';
    }).join(' ');
  }
  var rows = document.querySelectorAll('.index h2, .index li, .colophon');
  Array.prototype.forEach.call(rows, function (r, k) { r.style.transitionDelay = (1.1 + k * 0.09).toFixed(2) + 's'; });
  function go() {
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('ready'); }); });
    setTimeout(function () { Array.prototype.forEach.call(rows, function (r) { r.style.transitionDelay = ''; }); }, 2800);
  }
  // Si la dedicatoria está cerrada, el título espera a que se abra el sobre
  if (root.classList.contains('sealed')) { window.SOBRE = true; window.addEventListener('libro:abierto', go, { once: true }); }
  else go();
})();

/* Música de la portada. Solo suena aquí: al abrir un capítulo se apaga.
   Los navegadores no dejan sonar audio sin un gesto previo, así que si no arranca sola empieza con el primer toque en la página.
   Si alguien la pausa, se recuerda en su navegador y no vuelve a sonar sola. */
(function () {
  var SRC = 'variaciones.mp3', VOL = 0.55, KEY = 'libro-musica';
  var muted = false;
  try { muted = localStorage.getItem(KEY) === 'off'; } catch (e) {}
  var audio = new Audio(SRC);
  audio.loop = true; audio.preload = 'auto'; audio.volume = 0;
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'sound';
  var TITLE = 'Variaciones de los dos cuerpos · Roblic Awen';
  btn.innerHTML = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
    '<span class="lbl" aria-hidden="true"><span class="mq"><span>' + TITLE + '</span><span>' + TITLE + '</span></span></span>';
  document.body.appendChild(btn);
  var fadeId = 0;
  function fade(to, ms, done) {
    cancelAnimationFrame(fadeId);
    var from = audio.volume, t0 = null;
    function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k < 1) fadeId = requestAnimationFrame(step); else if (done) done();
    }
    fadeId = requestAnimationFrame(step);
  }
  function show(on) {
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', (on ? 'Pausar' : 'Reproducir') + ' «Variaciones de los dos cuerpos», de Roblic Awen');
  }
  function play() {
    var p = audio.play();
    show(true);
    fade(VOL, 2500);
    if (p && p.catch) p.catch(function () { show(false); waitForGesture(); });
  }
  function pause() { show(false); fade(0, 600, function () { audio.pause(); }); }
  function waitForGesture() {
    function go(e) {
      if (e.target.closest && e.target.closest('.sound, a')) return;   // el botón decide solo; un enlace se va de la página
      off(); if (!muted && audio.paused) play();
    }
    function off() { ['pointerdown', 'keydown'].forEach(function (ev) { document.removeEventListener(ev, go, true); }); }
    ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, go, true); });
  }
  btn.addEventListener('click', function () {
    if (audio.paused || !btn.classList.contains('on')) { muted = false; try { localStorage.removeItem(KEY); } catch (e) {} play(); }
    else { muted = true; try { localStorage.setItem(KEY, 'off'); } catch (e) {} pause(); }
  });
  // Al ir a un capítulo, la música se desvanece y se detiene
  Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
    a.addEventListener('click', function () { if (!audio.paused) fade(0, 250); });
  });
  window.addEventListener('pagehide', function () { audio.pause(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted && !muted) { audio.volume = 0; play(); } });

  /* Gotas de luz: cada nota de la partitura (MIDI) cae como un destello tenue, sincronizado con la canción.
     Mano derecha en naranja, mano izquierda en morado. La altura de la nota decide la posición: graves a la izquierda, agudos a la derecha. */
  var N = [0.15,38,31,0,0.15,66,37,1,0.95,69,35,1,1.25,45,29,0,1.65,76,36,1,4.1,33,31,0,4.1,74,38,1,4.85,73,36,1,5.15,52,30,0,5.55,71,35,1,8.1,35,33,0,8.1,69,39,1,8.85,66,40,1,9.15,54,33,0,9.6,71,42,1,11.43,38,36,0,11.43,66,44,1,12.14,45,33,0,12.38,69,44,1,12.86,54,34,0,12.86,74,46,1,13.81,76,46,1,14.29,33,37,0,14.29,73,48,1,15,45,34,0,15.71,52,34,0,15.71,69,46,1,17.14,31,39,0,17.14,71,49,1,17.86,43,34,0,18.09,69,46,1,18.57,50,34,0,18.57,66,46,1,19.52,64,46,1,20,38,39,0,20,62,49,1,20.79,45,34,0,21.57,54,34,0,23.14,35,39,0,23.61,59,47,0,24.57,42,32,0,24.57,69,52,1,25.04,62,47,0,25.52,71,52,1,25.99,33,39,0,25.99,73,55,1,26.47,57,47,0,26.95,76,52,1,27.42,45,32,0,27.42,73,52,1,27.9,61,47,0,28.85,35,39,0,28.85,74,55,1,29.33,59,47,0,29.8,78,52,1,30.28,42,32,0,30.28,76,52,1,30.76,62,47,0,31.23,74,52,1,31.71,31,39,0,31.71,71,55,1,32.18,55,47,0,33.14,43,32,0,33.14,69,52,1,33.61,59,47,0,34.56,31,39,0,34.56,67,55,1,35.04,55,47,0,35.52,71,52,1,35.99,43,32,0,35.99,74,52,1,36.47,59,47,0,36.95,76,52,1,37.42,38,39,0,37.42,78,55,1,37.9,57,47,0,38.85,45,32,0,38.85,76,52,1,39.33,62,47,0,39.8,73,52,1,40.28,40,39,0,40.28,71,55,1,40.76,59,47,0,41.23,74,52,1,41.71,47,32,0,41.71,73,52,1,42.18,64,47,0,42.66,69,52,1,43.14,33,39,0,43.14,69,55,1,43.65,57,47,0,44.68,45,32,0,45.19,61,47,0,46.21,38,44,0,46.21,78,64,1,46.67,57,52,0,47.12,81,61,1,47.57,45,32,0,47.57,88,61,1,48.02,62,52,0,48.47,86,61,1,48.93,33,44,0,48.93,85,64,1,49.38,57,52,0,49.83,83,61,1,50.28,33,15,0,50.28,45,32,0,50.28,81,61,1,50.28,93,28,1,50.73,61,52,0,51.64,23,23,0,51.64,35,44,0,51.64,78,64,1,52.09,59,52,0,52.54,83,61,1,52.54,95,35,1,52.99,30,19,0,52.99,42,32,0,52.99,86,61,1,52.99,98,37,1,53.45,62,52,0,53.9,85,61,1,53.9,97,39,1,54.35,31,44,0,54.35,83,64,1,54.35,95,42,1,54.8,55,52,0,55.7,31,21,0,55.7,43,32,0,55.7,81,61,1,55.7,93,40,1,56.16,59,52,0,56.61,79,61,1,56.61,91,40,1,57.06,26,29,0,57.06,38,44,0,57.06,78,64,1,57.06,90,42,1,57.51,57,52,0,57.97,81,61,1,57.97,93,40,1,58.42,33,21,0,58.42,45,32,0,58.42,86,61,1,58.42,98,40,1,58.87,62,52,0,59.32,88,61,1,59.32,100,40,1,59.77,21,29,0,59.77,33,44,0,59.77,85,64,1,59.77,97,42,1,60.23,57,52,0,61.13,33,21,0,61.13,45,32,0,61.13,81,61,1,61.13,93,40,1,61.58,61,52,0,62.48,31,44,0,62.48,83,64,1,62.48,95,42,1,62.94,55,52,0,63.39,81,61,1,63.39,93,40,1,63.84,31,21,0,63.84,43,32,0,63.84,78,61,1,63.84,90,40,1,64.29,59,52,0,64.75,76,61,1,64.75,88,40,1,65.2,26,28,0,65.2,38,44,0,65.2,74,64,1,65.69,57,52,0,66.68,33,18,0,66.68,45,32,0,67.17,62,52,0,68.16,28,22,0,68.16,40,44,0,68.16,76,51,1,68.16,88,25,1,68.64,59,52,0,69.11,74,48,1,69.59,47,32,0,69.59,71,48,1,70.06,64,52,0,71.02,33,44,0,71.02,69,51,1,71.49,57,52,0,71.97,71,48,1,72.44,45,32,0,72.44,73,48,1,72.92,61,52,0,73.87,35,44,0,73.87,74,51,1,74.59,42,33,0,74.83,78,48,1,75.3,54,33,0,75.3,76,48,1,76.25,74,48,1,76.73,31,44,0,76.73,71,51,1,77.44,43,33,0,78.16,50,33,0,78.16,69,48,1,79.59,38,44,0,79.59,66,51,1,80.36,45,33,0,80.61,69,48,1,81.13,54,33,0,81.13,76,48,1,82.15,74,48,1,82.8,33,31,0,82.8,73,39,1,83.65,71,36,1,84,52,28,0,84.4,69,35,1,87,31,28,0,87,67,34,1,87.9,66,32,1,88.3,50,27,0,88.8,64,31,1,91.9,38,29,0,91.9,54,26,0,91.9,62,32,1];   // tiempo (s), nota MIDI, intensidad, mano (1 = derecha, 0 = izquierda)
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && window.requestAnimationFrame) {
    var cv = document.createElement('canvas');
    cv.className = 'drops'; cv.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(cv, document.body.firstChild);
    var g = cv.getContext('2d'), W = 0, H = 0, dpr = 1, live = [], idx = 0, lastT = 0;
    var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var COL = { 1: dark ? '232,112,42' : '214,96,30', 0: dark ? '179,140,240' : '123,75,183' };
    function size() { dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    function spawn(p, v, hand) {
      var x = W * (0.08 + 0.84 * (p - 21) / 79) + (Math.random() - .5) * W * 0.05;
      var y = H * (0.08 + Math.random() * 0.62);
      live.push({ x: x, y: y, fall: 26 + Math.random() * 34, r: 2 + v / 25, a: 0.2 + v / 300, c: COL[hand], t0: performance.now() });
    }
    function seek(t) { idx = 0; while (idx < N.length && N[idx] < t - 0.05) idx += 4; }
    (function loop(now) {
      requestAnimationFrame(loop);
      if (!audio.paused) {
        var t = audio.currentTime;
        if (t < lastT - 1) seek(t);                       // la canción volvió a empezar
        while (idx < N.length && N[idx] <= t) { if (t - N[idx] < 0.4) spawn(N[idx + 1], N[idx + 2], N[idx + 3]); idx += 4; }
        lastT = t;
      }
      g.clearRect(0, 0, W, H);
      for (var i = live.length - 1; i >= 0; i--) {
        var d = live[i], k = (now - d.t0) / 2600;
        if (k >= 1) { live.splice(i, 1); continue; }
        var e = 1 - Math.pow(1 - Math.min(1, k / .55), 3), y = d.y + d.fall * e;
        if (k < .55) {                                      // la gota cae
          g.fillStyle = 'rgba(' + d.c + ',' + (d.a * (k < .08 ? k / .08 : 1)) + ')';
          g.beginPath(); g.arc(d.x, y, d.r, 0, 6.283); g.fill();
        } else {                                            // y se abre en una onda que se apaga
          var q = (k - .55) / .45;
          g.strokeStyle = 'rgba(' + d.c + ',' + (d.a * .8 * (1 - q)) + ')'; g.lineWidth = 1;
          g.beginPath(); g.ellipse(d.x, y, d.r + q * 16, (d.r + q * 16) * .45, 0, 0, 6.283); g.stroke();
          g.fillStyle = 'rgba(' + d.c + ',' + (d.a * (1 - q)) + ')';
          g.beginPath(); g.arc(d.x, y, d.r * (1 - q * .6), 0, 6.283); g.fill();
        }
      }
    })(performance.now());
  }

  show(false);
  if (muted) return;
  // Con la dedicatoria cerrada, la canción empieza justo cuando se cierra el sobre y aparece el título
  if (document.documentElement.classList.contains('sealed')) {
    window.addEventListener('libro:abierto', function () { if (!muted) play(); }, { once: true });
    return;
  }
  play();
})();

/* Dedicatoria: un sobre cerrado con un sello. Al tocar el sello, la solapa se abre y la carta sale del sobre con la dedicatoria;
   al tocar otra vez, la carta se retira, el título se anima y empieza la canción. Se muestra una vez por visita. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('sealed')) return;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var L1 = 'Dedicado a los ojos más lindos que he visto en mi vida.', L2 = 'Porque a veces tres no son suficientes.';
  function letters(t, d0) {
    var i = 0;
    return t.split(' ').map(function (w) {
      return '<span class="w">' + w.split('').map(function (c) {
        return '<span class="ch" style="transition-delay:' + (d0 + 0.026 * i++).toFixed(2) + 's">' + c + '</span>';
      }).join('') + '</span>';
    }).join(' ');
  }
  var ov = document.createElement('div');
  ov.className = 'sobre'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Dedicatoria');
  ov.innerHTML =
    '<div class="wrap">' +
      '<svg class="e-back" viewBox="0 0 200 130" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="198" height="128" rx="3"/></svg>' +
      '<svg class="e-flap" viewBox="0 0 200 130" preserveAspectRatio="none" aria-hidden="true"><path d="M1 1 L100 76 L199 1 Z"/></svg>' +
      '<div class="letter" aria-live="polite">' +
        '<p class="d1" aria-label="' + L1 + '"><span aria-hidden="true">' + letters(L1, 0.5) + '</span></p>' +
        '<p class="d2" aria-label="' + L2 + '"><span aria-hidden="true">' + letters(L2, 2.2) + '</span></p>' +
      '</div>' +
      '<svg class="e-front" viewBox="0 0 200 130" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="pocket" d="M1 40 L100 92 L199 40 L199 126 Q199 129 196 129 L4 129 Q1 129 1 126 Z"/>' +
        '<path class="fold" d="M1 129 L84 82 M199 129 L116 82"/>' +
      '</svg>' +
      '<button type="button" class="seal" aria-label="Abrir la dedicatoria"></button>' +
    '</div>' +
    '<p class="s-hint" aria-hidden="true">Toca el sello</p>' +
    '<p class="s-next" aria-hidden="true">Toca para continuar</p>';
  document.body.appendChild(ov);
  document.body.classList.add('sobre-on');
  var seal = ov.querySelector('.seal'), flap = ov.querySelector('.e-flap path'), stage = 0;
  requestAnimationFrame(function () { requestAnimationFrame(function () { ov.classList.add('in'); }); });

  function flapTo(k) {   // la solapa gira hacia arriba: el vértice pasa de y=76 a y=-62
    flap.setAttribute('d', 'M1 1 L100 ' + (76 - 138 * k).toFixed(1) + ' L199 1 Z');
    if (k > .5) ov.classList.add('flap-up');
  }
  function open() {
    if (stage) return; stage = 1;
    ov.classList.add('opening');
    if (still) { flapTo(1); ov.classList.add('rise', 'settle', 'reading'); stage = 2; ov.classList.add('ready-next'); return; }
    var t0 = null;
    (function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / 650), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      flapTo(e);
      if (k < 1) requestAnimationFrame(step);
      else {
        ov.classList.add('rise', 'reading');                       // la carta sale del sobre y el texto empieza a escribirse
        setTimeout(function () { ov.classList.add('settle'); }, 1300);   // el sobre se retira y la carta queda al centro
        setTimeout(function () { stage = 2; ov.classList.add('ready-next'); }, 4300);
      }
    })(performance.now());
  }
  function close() {
    if (stage !== 2) return; stage = 3;
    try { sessionStorage.setItem('libro-sobre', '1'); } catch (e) {}
    root.classList.remove('sealed');
    window.dispatchEvent(new Event('libro:abierto'));   // dentro del toque: así el navegador deja sonar la canción
    ov.classList.add('out');
    document.body.classList.remove('sobre-on');
    setTimeout(function () { ov.remove(); }, 900);
  }
  seal.addEventListener('click', function (e) { e.stopPropagation(); open(); });
  ov.querySelector('.wrap').addEventListener('click', function (e) { if (stage === 0) { e.stopPropagation(); open(); } });
  ov.addEventListener('click', function () { if (stage === 2) close(); });
  ov.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (stage === 0) open(); else close(); }
  });
})();
