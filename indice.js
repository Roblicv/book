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
  var player = document.createElement('div');
  player.className = 'player';
  var why = document.createElement('button');
  why.type = 'button'; why.className = 'why';
  why.setAttribute('aria-label', 'Por qué se llama así la canción'); why.setAttribute('aria-expanded', 'false');
  why.innerHTML = '<svg viewBox="0 0 24 14" aria-hidden="true"><circle cx="8.5" cy="7" r="5.5"/><circle cx="15.5" cy="7" r="5.5"/></svg>';
  var bub = document.createElement('div');
  bub.className = 'bubble'; bub.id = 'por-que'; bub.setAttribute('role', 'tooltip');
  bub.innerHTML = '<p class="b-t">Variaciones de los dos cuerpos</p>' +
    '<p>En un sistema de dos cuerpos, la atracción es mutua. Para calcular la trayectoria de uno, hay que tener en cuenta al otro.</p>' +
    '<p>Pienso en ella y pienso en mí.</p>' +
    '<p>Las trayectorias admiten infinitas variaciones. Me interesa una en particular. Que ambos sigamos reconociéndonos y eligiendo nuestra compañía.</p>';
  why.setAttribute('aria-describedby', 'por-que');
  player.appendChild(bub); player.appendChild(why); player.appendChild(btn);
  document.body.appendChild(player);
  // La burbuja: al pasar el cursor (computadora) o al tocar los círculos (celular y computadora)
  var pinned = false, hoverT = 0;
  function openB(on) {
    if (on) { var pr = player.getBoundingClientRect(), wr = why.getBoundingClientRect(); bub.style.setProperty('--tip', (pr.right - (wr.left + wr.width / 2) - 6) + 'px'); }
    player.classList.toggle('show', on); why.setAttribute('aria-expanded', on ? 'true' : 'false'); }
  why.addEventListener('click', function (e) { e.stopPropagation(); pinned = !player.classList.contains('show') || !pinned; openB(pinned); });
  why.addEventListener('mouseenter', function () { clearTimeout(hoverT); openB(true); });
  why.addEventListener('mouseleave', function () { if (!pinned) hoverT = setTimeout(function () { openB(false); }, 150); });
  document.addEventListener('click', function (e) { if (!player.contains(e.target)) { pinned = false; openB(false); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { pinned = false; openB(false); } });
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
      if (e.target.closest && e.target.closest('.player, a')) return;   // el botón decide solo; un enlace se va de la página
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
