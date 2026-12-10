/* Regreso Seguro - motor del scrollytelling.
 * Escenario de fotos con cámara (zoom, paneo, giro, brillo y desenfoque) atada al scroll nativo.
 * Sin scroll-jacking. Script clásico (sin módulos) para poder incrustarlo en un único HTML. */
(function () {
  'use strict';

  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var ease = function (t) { return t * t * (3 - 2 * t); };
  var $ = function (id) { return document.getElementById(id); };
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var REDUCED = mq.matches;

  /* Posición de aterrizaje (progreso dentro del paso) al navegar con teclado */
  var LAND = { jira: 0.8, phones: 0.8, 'funding-ask': 0.7, 'funding-close': 0.8 };
  var ROMAN = { 1: 'I', 2: 'II', 3: 'III' };

  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function start(story) {
    REDUCED = mq.matches;
    var stage = $('stage');
    var track = $('track');
    var body = document.body;
    var fill = $('hdr-fill');
    var hint = $('hint');

    /* ---------- Header ---------- */
    $('hdr-name').textContent = story.meta.brand;
    $('hdr-tag').textContent = story.meta.tagline;
    document.title = story.meta.title;

    var speakerEl = $('hdr-speaker');
    var currentSpeaker = '';
    function setSpeaker(name) {
      if (!speakerEl || !name || name === currentSpeaker) return;
      currentSpeaker = name;
      speakerEl.textContent = name;
    }

    /* ---------- Capas de fotos (una por escena) ---------- */
    var layers = [];
    var layerBySrc = {};
    function makeLayer(scene) {
      if (layerBySrc[scene.image]) return layerBySrc[scene.image];
      var wrap = mk('div', 'layer');
      wrap.style.setProperty('--fade', (scene.fadeMs || 1200) + 'ms');
      var img = document.createElement('img');
      img.src = scene.image;
      img.alt = scene.alt;
      img.decoding = 'async';
      img.draggable = false;
      img.style.objectPosition = (scene.objectX == null ? 50 : scene.objectX) + '% 50%';
      wrap.appendChild(img);
      wrap.setAttribute('aria-hidden', 'true');
      stage.appendChild(wrap);
      var L = { el: wrap, img: img, fade: scene.fadeMs || 1200, timer: null };
      layers.push(L);
      layerBySrc[scene.image] = L;
      return L;
    }

    /* ---------- Items (pasos + gate) ---------- */
    var items = [];
    var n = 0;
    story.acts.forEach(function (act) {
      act.scenes.forEach(function (scene) {
        var L = makeLayer(scene);
        scene.steps.forEach(function (step) {
          n++;
          var spk = step.speaker || (n <= 6 ? 'Pablo Acevedo Areco' : n <= 10 ? 'Jordan Ariel Calle Gutierrez' : (n === 11 || n === 12) ? 'Guido Hernan Campo' : 'Nahuel Berensztein');
          items.push({ kind: 'step', n: n, act: act, scene: scene, step: step, layer: L, speaker: spk });
          if (story.gate && n === story.gate.afterStep) {
            items.push({ kind: 'gate', speaker: (story.gate.speaker || 'Pablo Acevedo Areco') });
          }
        });
      });
    });
    if (items.length > 0 && items[0].speaker) {
      setSpeaker(items[0].speaker);
    }
    var totalSteps = n;
    items.forEach(function (it, i) {
      if (it.kind !== 'gate') return;
      var prev = items[i - 1];
      var next = items[i + 1];
      it.before = prev.layer; it.beforeCam = prev.step.camera; it.beforeTheme = prev.act.theme;
      it.after = next.layer; it.afterCam = next.step.camera; it.afterTheme = next.act.theme;
    });

    /* ---------- DOM de pasos y paneles de texto ---------- */
    items.forEach(function (it) {
      var step = mk('div', 'step');
      var card = mk('article', 'card');
      var eyebrow = mk('p', 'card__eyebrow');
      if (it.kind === 'gate') {
        step.classList.add('step--gate');
        card.classList.add('card--gate');
        eyebrow.appendChild(mk('span', null, 'Antes de seguir'));
        card.appendChild(eyebrow);
        card.appendChild(mk('p', 'card__text', story.gate.question));
        card.setAttribute('aria-label', 'Pregunta para el inversor');
      } else {
        step.style.setProperty('--tall', it.step.tall || 1);
        eyebrow.appendChild(mk('span', null, 'Acto ' + ROMAN[it.act.number] + ' · ' + it.act.name));
        eyebrow.appendChild(mk('span', null, it.n + ' / ' + totalSteps));
        if (it.step.beatLabel) eyebrow.appendChild(mk('span', 'card__pill', it.step.beatLabel));
        card.appendChild(eyebrow);
        card.appendChild(mk('p', 'card__text', it.step.text));
        if (it.step.note) card.appendChild(mk('p', 'card__note', it.step.note));
        card.setAttribute('aria-label', 'Paso ' + it.n + ' de ' + totalSteps);
      }
      step.appendChild(card);
      track.appendChild(step);
      it.el = step;
      it.card = card;
    });

    /* ---------- Gráfico de Jira (paso 11) ---------- */
    var jiraEl = $('jira-report');
    var jiraFig = $('jira-figure');
    if (jiraEl && story.overlays.jira) {
      var jImg = $('jira-img');
      if (jImg) {
        jImg.src = story.overlays.jira.src;
        jImg.alt = story.overlays.jira.alt;
        jImg.decoding = 'async';
        jImg.draggable = false;
      }
      var jNote = $('jira-note');
      if (jNote) {
        jNote.textContent = story.overlays.jira.note || 'Reporte de Jira';
      }
      jiraEl.setAttribute('aria-hidden', 'true');
    }

    /* ---------- Capturas del MVP (paso 12) ---------- */
    var phonesEl = $('phones');
    var phoneEls = [];
    story.overlays.phones.forEach(function (ph) {
      var fig = mk('figure', 'phone');
      var im = document.createElement('img');
      im.src = ph.src; im.alt = ph.alt; im.decoding = 'async'; im.draggable = false;
      fig.appendChild(im);
      fig.appendChild(mk('figcaption', null, ph.caption));
      phonesEl.appendChild(fig);
      phoneEls.push(fig);
    });
    phonesEl.appendChild(mk('p', 'phones__note', story.overlays.phonesNote));
    phonesEl.setAttribute('aria-hidden', 'true');

    /* ---------- Barra de fondeo ---------- */
    var F = story.overlays.funding;
    var fundingEl = $('funding');
    $('fund-title').textContent = F.title;
    $('fund-raised-seg').style.width = (F.raised / F.total * 100) + '%';
    $('fund-ask-seg').style.width = (F.ask / F.total * 100) + '%';
    $('fund-raised-label').textContent = F.raisedLabel;
    $('fund-ask-label').textContent = F.askLabel;
    $('fund-bar').setAttribute('aria-label',
      F.raisedLabel + ' de ' + F.totalLabel + '. ' + F.askLabel + '.');
    var raisedFill = $('fund-raised');
    var askFill = $('fund-ask');
    var doneEl = $('fund-done');
    fundingEl.setAttribute('aria-hidden', 'true');

    /* ---------- Cámara ---------- */
    function applyCam(L, cam, p) {
      var t = REDUCED ? 0 : p;
      var z = lerp(cam.zoom[0], cam.zoom[1], t);
      var fx = cam.focus[0], fy = cam.focus[1];
      if (cam.focusTo) { fx = lerp(fx, cam.focusTo[0], t); fy = lerp(fy, cam.focusTo[1], t); }
      var r = cam.rotate ? lerp(cam.rotate[0], cam.rotate[1], t) : 0;
      var dim = cam.dim ? lerp(cam.dim[0], cam.dim[1], t) : 1;
      var blur = cam.blur ? lerp(cam.blur[0], cam.blur[1], t) : 0;
      var s = L.img.style;
      s.transformOrigin = fx.toFixed(2) + '% ' + fy.toFixed(2) + '%';
      s.transform = 'scale(' + z.toFixed(4) + ')' + (r ? ' rotate(' + r.toFixed(3) + 'deg)' : '');
      s.filter = (dim < 0.995 || blur > 0.05)
        ? 'brightness(' + dim.toFixed(3) + ') blur(' + blur.toFixed(2) + 'px)' : 'none';
    }

    var currentLayer = null;
    function showLayer(L) {
      if (L === currentLayer) return;
      if (currentLayer) {
        var old = currentLayer;
        old.el.classList.remove('is-on');
        old.el.classList.add('is-prev');
        old.el.setAttribute('aria-hidden', 'true');
        clearTimeout(old.timer);
        old.timer = setTimeout(function () { old.el.classList.remove('is-prev'); }, old.fade + 80);
      }
      clearTimeout(L.timer);
      L.el.classList.remove('is-prev');
      L.el.classList.add('is-on');
      L.el.setAttribute('aria-hidden', 'false');
      currentLayer = L;
    }

    /* ---------- Actualización por scroll ---------- */
    var activeIndex = -1;
    function update() {
      var vh = window.innerHeight;
      var sy = window.scrollY;
      var maxS = document.documentElement.scrollHeight - vh;
      fill.style.width = (maxS > 0 ? clamp(sy / maxS, 0, 1) * 100 : 0) + '%';
      hint.classList.toggle('is-hidden', sy > 40);

      var best = 0, bd = Infinity;
      for (var i = 0; i < items.length; i++) {
        var r = items[i].el.getBoundingClientRect();
        items[i]._r = r;
        var d = Math.abs(r.top + r.height / 2 - vh * 0.5);
        if (d < bd) { bd = d; best = i; }
      }
      var it = items[best];
      var p = clamp((vh * 0.5 - it._r.top) / it._r.height, 0, 1);

      if (best !== activeIndex) {
        activeIndex = best;
        items.forEach(function (o, k) { o.card.classList.toggle('is-active', k === best); });
      }
      if (it && it.speaker) {
        setSpeaker(it.speaker);
      }

      var special = null;
      if (it.kind === 'gate') {
        var after = p > 0.5;
        applyCam(it.before, it.beforeCam, 1);
        applyCam(it.after, it.afterCam, 0);
        showLayer(after ? it.after : it.before);
        body.setAttribute('data-theme', after ? it.afterTheme : it.beforeTheme);
      } else {
        applyCam(it.layer, it.step.camera, p);
        showLayer(it.layer);
        body.setAttribute('data-theme', it.act.theme);
        special = it.step.special || null;
      }

      /* Gráfico de Jira */
      var jiraOn = special === 'jira';
      if (jiraEl) {
        jiraEl.style.opacity = jiraOn ? 1 : 0;
        jiraEl.setAttribute('aria-hidden', jiraOn ? 'false' : 'true');
        if (jiraOn && jiraFig) {
          var ja = REDUCED ? 1 : ease(clamp((p - 0.1) / 0.28, 0, 1));
          jiraFig.style.opacity = ja;
          jiraFig.style.transform = 'translateY(' + ((1 - ja) * 50).toFixed(1) + 'px)';
        }
      }

      /* Capturas del MVP */
      var phonesOn = special === 'phones';
      phonesEl.style.opacity = phonesOn ? 1 : 0;
      phonesEl.setAttribute('aria-hidden', phonesOn ? 'false' : 'true');
      if (phonesOn) {
        phoneEls.forEach(function (f, k) {
          var a = REDUCED ? 1 : ease(clamp((p - 0.12 - k * 0.14) / 0.22, 0, 1));
          f.style.opacity = a;
          f.style.transform = 'translateY(' + ((1 - a) * 70).toFixed(1) + 'px)';
        });
      }

      /* Barra de fondeo */
      var fundOn = special === 'funding-ask' || special === 'funding-close';
      fundingEl.style.opacity = fundOn ? 1 : 0;
      fundingEl.setAttribute('aria-hidden', fundOn ? 'false' : 'true');
      var rs = 0, as = 0;
      if (fundOn) {
        if (special === 'funding-ask') {
          rs = REDUCED ? 1 : ease(clamp((p - 0.05) / 0.35, 0, 1));
        } else {
          rs = 1;
          as = REDUCED ? 1 : ease(clamp((p - 0.02) / 0.3, 0, 1)); /* completa antes de p=0.5, el máximo al final de la página */
        }
      }
      raisedFill.style.transform = 'scaleX(' + rs.toFixed(4) + ')';
      askFill.style.transform = 'scaleX(' + as.toFixed(4) + ')';
      var done = as > 0.999;
      doneEl.textContent = done ? F.doneLabel : '';
      doneEl.classList.toggle('is-on', done);
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    if (mq.addEventListener) mq.addEventListener('change', function (e) { REDUCED = e.matches; update(); });

    /* ---------- Teclado ---------- */
    function goTo(index) {
      index = clamp(index, 0, items.length - 1);
      var it = items[index];
      var vh = window.innerHeight;
      var h = it.el.getBoundingClientRect().height;
      var land = it.kind === 'step' && it.step.special ? LAND[it.step.special] : 0.3;
      var absTop = it.el.getBoundingClientRect().top + window.scrollY;
      var y = Math.max(0, absTop - (vh * 0.5 - land * h));
      window.scrollTo({ top: y, behavior: REDUCED ? 'auto' : 'smooth' });
    }
    window.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) {
        goTo(activeIndex + 1); e.preventDefault();
      } else if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey)) {
        if (activeIndex <= 0) window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' });
        else goTo(activeIndex - 1);
        e.preventDefault();
      } else if (k === 'Home') {
        window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); e.preventDefault();
      } else if (k === 'End') {
        goTo(items.length - 1); e.preventDefault();
      }
    });

    window.RegresoSeguro.items = items;
    window.RegresoSeguro.goTo = goTo;
    window.RegresoSeguro.update = update;
    update();
  }

  window.RegresoSeguro = { start: start };
})();
