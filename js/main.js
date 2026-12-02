(function () {
  'use strict';

  var LOGO = 'assets/img/logos/';
  var logos = {
    'PHP': LOGO + 'php.svg',
    'Laravel': LOGO + 'laravel.svg',
    'Inertia.js': LOGO + 'inertia.svg',
    'JavaScript': LOGO + 'javascript.svg',
    'React': LOGO + 'react.svg',
    'Angular': LOGO + 'angular.svg',
    'Vue.js': LOGO + 'vue.svg',
    'Ionic': LOGO + 'ionic.svg',
    'Git': LOGO + 'git.svg',
    'Deploy': LOGO + 'nginx.svg'
  };

  var categories = [
    { id: 'backend', key: '1', code: 'BE', name: 'Back-end', desc: 'A base de tudo: regras de negócio, APIs e dados.', items: [
      { n: 'PHP', d: 'Linguagem principal no servidor.' },
      { n: 'Laravel', d: 'APIs, Eloquent e regras de negócio.' },
      { n: 'Inertia.js', d: 'A ponte entre Laravel e o front em Vue.' },
      { n: 'Integrações', d: 'Sistemas conversando entre si.' }
    ] },
    { id: 'frontend', key: '2', code: 'FE', name: 'Front-end', desc: 'Interfaces rápidas, componentizadas e fáceis de manter.', items: [
      { n: 'JavaScript', d: 'A fundação de toda a camada de interface.' },
      { n: 'React', d: 'Interfaces componentizadas.' },
      { n: 'Angular', d: 'Aplicações estruturadas e de larga escala.' },
      { n: 'Vue.js', d: 'Em produção junto com Laravel e Inertia.' }
    ] },
    { id: 'mobile', key: '3', code: 'MB', name: 'Mobile', desc: 'Apps no bolso do usuário, com a mesma base da web.', items: [
      { n: 'Ionic', d: 'Apps híbridos para Android e iOS.' },
      { n: 'Web + Mobile', d: 'Mesma visão de produto nas duas frentes.' }
    ] },
    { id: 'pipeline', key: '4', code: 'OP', name: 'Pipeline & Qualidade', desc: 'Do commit ao servidor, sem quebrar nada no caminho.', items: [
      { n: 'Git', d: 'Versionamento e fluxo de branches.' },
      { n: 'Integração', d: 'Código de vários devs, um produto estável.' },
      { n: 'Deploy', d: 'Publicação em VPS com Nginx e SSL.' },
      { n: 'Qualidade', d: 'Revisão, padrões e boas práticas.' }
    ] },
    { id: 'lead', key: '5', code: 'LD', name: 'Liderança', desc: 'O que um Tech Lead leva na mochila.', items: [
      { n: 'Code review', d: 'Feedback que eleva o nível do time.' },
      { n: 'Mentoria', d: 'Orientação de desenvolvedores.' },
      { n: 'Organização', d: 'Priorização e fluxo de demandas.' },
      { n: 'Entregas', d: 'Acompanhamento até o deploy.' }
    ] }
  ];

  var stack = ['PHP', 'Laravel', 'JavaScript', 'React', 'Angular', 'Vue.js', 'Ionic', 'Code review', 'Deploy', 'Liderança técnica'];

  var achievements = [
    { t: 'Promoção de classe', d: 'Atuou como Tech Lead sem largar o teclado.' },
    { t: 'Ciclo completo', d: 'Do requisito ao deploy, passando por todas as fases.' },
    { t: 'Olho clínico', d: 'Code reviews que elevam o nível do time inteiro.' },
    { t: 'Duas frentes', d: 'Entregas em produção na Web e no Mobile.' },
    { t: 'Servidor de pé', d: 'Deploy e infraestrutura com Nginx e SSL na própria VPS.' },
    { t: '???', d: 'Próxima conquista: pode ser no seu time.', locked: true }
  ];

  var TROPHY = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#14060c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8"></path><path d="M12 17v4"></path><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"></path><path d="M17 5h3v2a3 3 0 0 1-3 3"></path><path d="M7 5H4v2a3 3 0 0 0 3 3"></path></svg>';
  var LOCK = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9b8dc" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>';

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function initials(name) {
    return name.replace(/[^A-Za-zÀ-ú]/g, '').slice(0, 2).toUpperCase();
  }

  /* ---------- Ticker ---------- */
  function buildTicker() {
    var track = document.getElementById('ticker');
    if (!track) return;
    for (var g = 0; g < 2; g++) {
      var ul = el('ul', 'ticker__group');
      if (g === 1) ul.setAttribute('aria-hidden', 'true');
      stack.forEach(function (name) {
        var li = el('li');
        li.appendChild(el('span', 'display ticker__word', name));
        var dot = el('span', 'ticker__dot');
        dot.setAttribute('aria-hidden', 'true');
        li.appendChild(dot);
        ul.appendChild(li);
      });
      track.appendChild(ul);
    }
  }

  /* ---------- Arsenal (abas) ---------- */
  var tabsEl = document.getElementById('arsenal-tabs');
  var slotsEl = document.getElementById('arsenal-slots');
  var panelEl = document.getElementById('arsenal-panel');
  var tabButtons = [];
  var current = null;

  function buildTabs() {
    categories.forEach(function (c, i) {
      var b = el('button', 'tab mono');
      b.type = 'button';
      b.id = 'tab-' + c.id;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'arsenal-panel');
      var k = el('span', 'tab__key', '[' + c.key + ']');
      k.setAttribute('aria-hidden', 'true');
      b.appendChild(k);
      b.appendChild(document.createTextNode(c.name));
      b.addEventListener('click', function () { select(c.id); });
      b.addEventListener('keydown', function (ev) {
        var dir = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
        if (ev.key === 'Home') { ev.preventDefault(); select(categories[0].id, true); return; }
        if (ev.key === 'End') { ev.preventDefault(); select(categories[categories.length - 1].id, true); return; }
        if (!dir) return;
        ev.preventDefault();
        var next = (i + dir + categories.length) % categories.length;
        select(categories[next].id, true);
      });
      tabsEl.appendChild(b);
      tabButtons.push(b);
    });
  }

  function select(id, focus) {
    if (id === current) { if (focus) focusTab(id); return; }
    var c = categories.filter(function (x) { return x.id === id; })[0] || categories[0];
    current = c.id;

    tabButtons.forEach(function (b, i) {
      var sel = categories[i].id === c.id;
      b.setAttribute('aria-selected', sel ? 'true' : 'false');
      b.tabIndex = sel ? 0 : -1;
    });
    if (focus) focusTab(c.id);
    panelEl.setAttribute('aria-labelledby', 'tab-' + c.id);

    document.getElementById('cat-code').textContent = c.code;
    document.getElementById('cat-name').textContent = c.name;
    document.getElementById('cat-desc').textContent = c.desc;
    document.getElementById('cat-count').textContent =
      c.items.length + (c.items.length === 1 ? ' item equipado' : ' itens equipados');

    slotsEl.textContent = '';
    c.items.forEach(function (it, i) {
      var card = el('div', 'slot');
      var top = el('div', 'slot__top');
      top.appendChild(el('span', 'mono slot__num', 'Slot ' + String(i + 1).padStart(2, '0')));
      var icon = el('div', 'slot__icon');
      if (logos[it.n]) {
        var img = el('img');
        img.src = logos[it.n];
        img.alt = '';
        img.width = 34;
        img.height = 34;
        icon.appendChild(img);
      } else {
        var ini = el('span', 'display', initials(it.n));
        ini.setAttribute('aria-hidden', 'true');
        icon.appendChild(ini);
      }
      top.appendChild(icon);
      card.appendChild(top);
      card.appendChild(el('span', 'display slot__name', it.n));
      card.appendChild(el('span', 'slot__desc', it.d));
      card.appendChild(el('span', 'mono slot__status', 'Equipado'));
      slotsEl.appendChild(card);
    });

    // reinicia a animação de entrada dos slots
    slotsEl.classList.remove('swap');
    void slotsEl.offsetWidth;
    slotsEl.classList.add('swap');
  }

  function focusTab(id) {
    var b = document.getElementById('tab-' + id);
    if (b) b.focus();
  }

  // Atalhos 1–5 enquanto o Arsenal está visível
  var arsenalVisible = false;
  var arsenalSection = document.getElementById('arsenal');
  if ('IntersectionObserver' in window && arsenalSection) {
    new IntersectionObserver(function (entries) {
      arsenalVisible = entries[0].isIntersecting;
    }, { threshold: 0.35 }).observe(arsenalSection);
  }
  document.addEventListener('keydown', function (ev) {
    if (!arsenalVisible || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (document.documentElement.classList.contains('menu-open')) return;
    var t = ev.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    var c = categories.filter(function (x) { return x.key === ev.key; })[0];
    if (c) select(c.id);
  });

  /* ---------- Conquistas ---------- */
  function buildAchievements() {
    var list = document.getElementById('achievements');
    if (!list) return;
    achievements.forEach(function (a) {
      var li = el('li', 'ach' + (a.locked ? ' ach--locked' : ''));
      var hex = el('div', 'hex ach__hex');
      hex.innerHTML = a.locked ? LOCK : TROPHY; // SVGs estáticos definidos acima
      li.appendChild(hex);
      var txt = el('div', 'ach__text');
      txt.appendChild(el('span', 'display ach__title', a.t));
      txt.appendChild(el('span', 'ach__desc', a.d));
      txt.appendChild(el('span', 'mono ach__state', a.locked ? 'Bloqueada' : 'Desbloqueada'));
      li.appendChild(txt);
      list.appendChild(li);
    });
  }

  /* ---------- Intro / loading ---------- */
  function initIntro() {
    var root = document.documentElement;
    var intro = document.getElementById('intro');
    if (!intro || !root.classList.contains('is-loading')) {
      if (intro) intro.classList.add('is-gone');
      return;
    }

    window.scrollTo(0, 0);

    // Bloqueia scroll por toque, roda do mouse e teclado enquanto carrega
    function block(ev) {
      if (!root.classList.contains('is-loading')) return;
      if (ev.type === 'keydown' && (ev.ctrlKey || ev.metaKey || /^F\d+$/.test(ev.key))) return; // deixa F5, Ctrl+R etc.
      ev.preventDefault();
    }
    var opts = { passive: false, capture: true };
    window.addEventListener('wheel', block, opts);
    window.addEventListener('touchmove', block, opts);
    window.addEventListener('keydown', block, opts);

    var MIN_MS = 1900; // tempo mínimo da intro na tela
    var minTime = new Promise(function (r) { setTimeout(r, MIN_MS); });
    var pageLoaded = new Promise(function (r) {
      if (document.readyState === 'complete') r();
      else window.addEventListener('load', r, { once: true });
    });
    var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready.catch(function () {}) : Promise.resolve();
    var safety = new Promise(function (r) { setTimeout(r, 10000); }); // nunca prende mais de 10s

    var done = false;
    function finish() {
      if (done) return;
      done = true;
      root.classList.remove('is-loading');
      intro.classList.add('is-gone');
      window.removeEventListener('wheel', block, opts);
      window.removeEventListener('touchmove', block, opts);
      window.removeEventListener('keydown', block, opts);
    }

    Promise.race([Promise.all([minTime, pageLoaded, fontsReady]), safety]).then(function () {
      window.scrollTo(0, 0);
      root.classList.add('is-ready'); // dispara a cortina subindo + animações do hero
      intro.addEventListener('animationend', function (ev) {
        if (ev.target === intro) finish();
      });
      setTimeout(finish, 1400); // fallback caso animationend não dispare
    });
  }

  /* ---------- Menu mobile ---------- */
  function initMenu() {
    var root = document.documentElement;
    var btn = document.getElementById('menu-btn');
    var panel = document.getElementById('menu-panel');
    var closeBtn = document.getElementById('menu-close');
    if (!btn || !panel) return;

    function open() {
      panel.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      root.classList.add('menu-open');
      closeBtn.focus();
    }
    function close(restoreFocus) {
      if (panel.hidden) return;
      panel.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      root.classList.remove('menu-open');
      if (restoreFocus) btn.focus();
    }

    btn.addEventListener('click', open);
    closeBtn.addEventListener('click', function () { close(true); });
    // Links fecham o menu e seguem para a seção
    panel.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () { close(false); });
    });
    document.addEventListener('keydown', function (ev) {
      if (panel.hidden) return;
      if (ev.key === 'Escape') { close(true); return; }
      if (ev.key === 'Tab') { // mantém o foco dentro do menu
        var f = panel.querySelectorAll('a[href], button');
        var first = f[0], last = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    });
    // Se a tela crescer além do breakpoint, fecha o menu
    var mq = window.matchMedia('(min-width: 1025px)');
    var onMq = function (e) { if (e.matches) close(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else mq.addListener(onMq);
  }

  /* ---------- Cidade isométrica (Missões) ---------- */
  function buildCity() {
    var city = document.getElementById('iso-city');
    if (!city) return;
    var courier = city.querySelector('.courier');
    for (var r = 0; r < 6; r++) {
      for (var c = 0; c < 6; c++) {
        if ((c === 2 && r === 2) || (c === 3 && r === 4) || (c === 4 && r === 3)) continue; // praças
        var kind = '';
        var h = 28 + ((c * 37 + r * 53) % 7) * 17;
        if (c === 0 && r === 5) { kind = 'store'; h = 44; }
        if (c === 5 && r === 0) { kind = 'dest'; h = 120; }
        var b = el('div', 'ib' + (kind ? ' ' + kind : ''));
        b.style.left = (c * 70 + 8) + 'px';
        b.style.top = (r * 70 + 8) + 'px';
        b.style.setProperty('--h', h + 'px');
        b.appendChild(el('div', 'fr'));
        b.appendChild(el('div', 'lf'));
        b.appendChild(el('div', 'tp'));
        city.insertBefore(b, courier);
      }
    }
  }

  /* ---------- Itens em órbita (Cérebro) ---------- */
  var orbRaw = [
    ['PHP', 'php'], ['API REST'], ['Laravel', 'laravel'], ['Vue.js', 'vue'], ['PostgreSQL'],
    ['Inertia.js', 'inertia'], ['JavaScript', 'javascript'], ['Code review'], ['React', 'react'], ['Angular', 'angular'],
    ['Liderança técnica'], ['Ionic', 'ionic'], ['Git', 'git'], ['Ágil'], ['Nginx', 'nginx']
  ];
  function buildOrb() {
    var stage = document.getElementById('orb-stage');
    if (!stage) return [];
    return orbRaw.map(function (o) {
      var item = el('div', 'orb-item');
      item.setAttribute('aria-hidden', 'true');
      if (o[1]) {
        var chip = el('div', 'orb-chip');
        var logo = el('span', 'orb-chip__logo');
        var img = el('img');
        img.src = LOGO + o[1] + '.svg';
        img.alt = '';
        img.width = 24; img.height = 24;
        logo.appendChild(img);
        chip.appendChild(logo);
        chip.appendChild(el('span', null, o[0]));
        item.appendChild(chip);
      } else {
        item.appendChild(el('span', 'mono orb-tag', o[0]));
      }
      stage.appendChild(item);
      return item;
    });
  }

  /* ---------- Loop de animação: parallax, órbita e caixa ---------- */
  function initMotion(orbItems) {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Parallax só com mouse em tela grande (no celular não há cursor e pesa à toa)
    var parallaxOn = window.matchMedia && matchMedia('(hover: hover) and (min-width: 761px)').matches;
    var hero = document.getElementById('topo'); // variáveis no hero, não na página toda
    var stage = document.getElementById('orb-stage');
    var boxStage = document.getElementById('box-stage');
    var box = document.getElementById('box');
    var lid = document.getElementById('box-lid');

    var mx = 0, my = 0, tx = 0, ty = 0, pmx = 0, pmy = 0;
    var orbA = 0, orbB = 0.3;
    var ang = -28, tilt = -8, drag = null, shift = 0, isOpen = false;
    var heroVisible = true, orbVisible = false, boxVisible = false;

    if (parallaxOn) {
      window.addEventListener('pointermove', function (e) {
        var w = window.innerWidth || 1, h = window.innerHeight || 1;
        tx = Math.max(-1, Math.min(1, (e.clientX / w) * 2 - 1));
        ty = Math.max(-1, Math.min(1, (e.clientY / h) * 2 - 1));
      }, { passive: true });
    }

    // Só anima o que está na tela
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.target === hero) heroVisible = en.isIntersecting;
          if (en.target === stage) orbVisible = en.isIntersecting;
          if (en.target === boxStage) boxVisible = en.isIntersecting;
        });
      }, { rootMargin: '100px 0px' });
      if (hero) io.observe(hero);
      if (stage) io.observe(stage);
      if (boxStage) io.observe(boxStage);
    } else {
      orbVisible = boxVisible = true;
    }

    function boxTransform() {
      box.style.transform = 'translateX(' + shift.toFixed(1) + 'px) rotateX(' + tilt.toFixed(2) + 'deg) rotateY(' + ang.toFixed(2) + 'deg)';
    }
    // Abre/fecha a tampa
    function setOpen(v) {
      if (isOpen === v) return;
      isOpen = v;
      if (lid) lid.classList.toggle('open', v);
      boxStage.classList.toggle('is-open', v);
      if (reduce) { // sem animação: vai direto para a pose final
        if (v) { ang = Math.round((ang + 14) / 360) * 360 - 14; tilt = -4; shift = 150; } else shift = 0;
        boxTransform();
      }
    }

    // Arrastar gira a caixa; clique/toque (sem arrastar) abre a tampa
    if (boxStage && box) {
      boxStage.addEventListener('pointerdown', function (e) {
        try { boxStage.setPointerCapture(e.pointerId); } catch (err) {}
        drag = { x: e.clientX, y: e.clientY, a: ang, b: tilt, moved: 0 };
      });
      boxStage.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        drag.moved = Math.max(drag.moved, Math.abs(dx) + Math.abs(dy));
        if (isOpen) return;
        ang = drag.a + dx * 0.5;
        tilt = Math.max(-35, Math.min(25, drag.b - dy * 0.25));
        if (reduce) boxTransform();
      });
      boxStage.addEventListener('pointerup', function () {
        var d = drag;
        drag = null;
        if (d && d.moved < 6) setOpen(!isOpen);
      });
      boxStage.addEventListener('pointercancel', function () { drag = null; });
    }

    function placeOrbs() {
      if (!stage || !orbItems.length) return;
      var R = stage.clientWidth * 0.4;
      var N = orbItems.length;
      var ca = Math.cos(orbA), sa = Math.sin(orbA), cb = Math.cos(orbB), sb = Math.sin(orbB);
      for (var i = 0; i < N; i++) {
        // distribuição em espiral (Fibonacci) numa esfera
        var y0 = 1 - ((i + 0.5) / N) * 2;
        var rr = Math.sqrt(Math.max(0, 1 - y0 * y0));
        var ph = i * 2.39996;
        var x = Math.cos(ph) * rr, z = Math.sin(ph) * rr;
        var x1 = x * ca + z * sa;
        var z1 = -x * sa + z * ca;
        var y2 = y0 * cb - z1 * sb;
        var z2 = y0 * sb + z1 * cb;
        var d = (z2 + 1) / 2;
        var it = orbItems[i];
        // só transform + opacity: ficam na GPU (sem filter: blur por quadro)
        it.style.transform = 'translate3d(-50%, -50%, 0) translate3d(' + (x1 * R).toFixed(1) + 'px, ' + (y2 * R).toFixed(1) + 'px, 0) scale(' + (0.55 + d * 0.6).toFixed(3) + ')';
        it.style.opacity = (0.22 + d * 0.78).toFixed(3);
        var z = String(Math.round(d * 100));
        if (it.style.zIndex !== z) it.style.zIndex = z;
      }
    }

    if (reduce) { // sem movimento: posiciona uma vez e para
      placeOrbs();
      window.addEventListener('resize', placeOrbs);
      return;
    }

    function frame() {
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      if (parallaxOn && heroVisible && hero && (Math.abs(mx - pmx) > 0.001 || Math.abs(my - pmy) > 0.001)) {
        hero.style.setProperty('--mx', mx.toFixed(3));
        hero.style.setProperty('--my', my.toFixed(3));
        pmx = mx; pmy = my;
      }
      if (orbVisible) {
        orbA += 0.004 + mx * 0.01;
        orbB = 0.3 + my * 0.4;
        placeOrbs();
      }
      if (box && boxVisible) {
        if (isOpen) { // gira até mostrar a parte de dentro e desliza pro lado
          var target = Math.round((ang + 14) / 360) * 360 - 14;
          ang += (target - ang) * 0.08;
          tilt += (-4 - tilt) * 0.08;
          shift += (150 - shift) * 0.08;
        } else {
          if (!drag) ang += 0.2;
          shift += (0 - shift) * 0.08;
        }
        boxTransform();
      }
      requestAnimationFrame(frame);
    }
    placeOrbs();
    requestAnimationFrame(frame);
  }

  /* ---------- Easter egg: ↑ ↑ ↓ ↓ ← → ← → B A ---------- */
  function initCheat() {
    var U = ['ArrowUp', 'w'], D = ['ArrowDown', 's'], L = ['ArrowLeft', 'a'], R = ['ArrowRight', 'd'];
    var seq = [U, U, D, D, L, R, L, R, ['b'], ['a']];
    var step = 0, rain = null, rainTimer = 0;
    var pad = document.getElementById('pad');
    var padBtn = document.getElementById('pad-btn');
    var dotsWrap = document.getElementById('pad-dots');
    var dots = [];
    var logoList = Object.keys(logos).map(function (k) { return logos[k]; });

    if (dotsWrap) {
      for (var i = 0; i < seq.length; i++) dots.push(dotsWrap.appendChild(document.createElement('span')));
    }
    function paintDots() {
      for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('on', i < step);
    }

    function fire() {
      clearTimeout(rainTimer);
      if (rain) rain.remove();
      closePad(false);
      var html = '<div class="cheat-flash" aria-hidden="true"></div>';
      for (var i = 0; i < 46; i++) {
        var size = 40 + Math.round(Math.random() * 34);
        var rot = (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 540);
        html += '<span class="drop" aria-hidden="true" style="left:' + (Math.random() * 96).toFixed(1) + '%;width:' + size + 'px;height:' + size +
          'px;--d:' + (2.4 + Math.random() * 2.2).toFixed(2) + 's;--dl:' + (Math.random() * 2.6).toFixed(2) + 's;--r:' + rot.toFixed(0) +
          'deg"><img src="' + logoList[i % logoList.length] + '" alt=""></span>';
      }
      html += '<div class="rain__top"><span class="cheat-banner mono">Cheat ativado</span>' +
        '<span class="display rain__score">Score <span class="score"></span></span></div>' +
        '<div class="hs"><span class="mono">Novo recorde</span><span class="display hs__title">High score</span>' +
        '<span class="display hs__name">Lucas Carvalho</span></div>';
      rain = document.createElement('div');
      rain.className = 'rain';
      rain.setAttribute('aria-live', 'polite');
      rain.innerHTML = html;
      document.body.appendChild(rain);
      rainTimer = setTimeout(function () { if (rain) { rain.remove(); rain = null; } }, 7600);
    }

    function press(k) {
      if (seq[step].indexOf(k) !== -1) {
        step++;
        if (step === seq.length) { step = 0; paintDots(); fire(); return; }
      } else {
        step = seq[0].indexOf(k) !== -1 ? 1 : 0;
      }
      paintDots();
    }

    function openPad() {
      if (!pad) return;
      step = 0; paintDots();
      pad.hidden = false;
      if (padBtn) padBtn.setAttribute('aria-expanded', 'true');
      var first = pad.querySelector('.pad-key');
      if (first) first.focus({ preventScroll: true });
    }
    function closePad(refocus) {
      if (!pad || pad.hidden) return;
      pad.hidden = true;
      if (padBtn) {
        padBtn.setAttribute('aria-expanded', 'false');
        if (refocus) padBtn.focus({ preventScroll: true });
      }
    }

    if (padBtn) padBtn.addEventListener('click', function () { if (pad && pad.hidden) openPad(); else closePad(true); });
    var closeBtn = document.getElementById('pad-close');
    if (closeBtn) closeBtn.addEventListener('click', function () { closePad(true); });
    if (pad) {
      pad.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-k]');
        if (b) press(b.getAttribute('data-k'));
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var root = document.documentElement.classList;
      if (root.contains('is-loading') || root.contains('menu-open')) return;
      if (ev.key === 'Escape' && pad && !pad.hidden) { closePad(true); return; }
      var t = ev.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      // No controle aberto, Enter/Espaço apertam o botão em foco: não conta a tecla duas vezes
      if (t && t.closest && t.closest('#pad') && (ev.key === 'Enter' || ev.key === ' ')) return;
      var k = ev.key && ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
      press(k);
    });
  }

  initIntro();
  initMenu();
  initCheat();
  buildCity();
  initMotion(buildOrb());
  buildTicker();
  buildTabs();
  select('backend');
  buildAchievements();

  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
