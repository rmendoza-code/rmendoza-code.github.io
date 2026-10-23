/* Carrusel por pasos de las escenas del AI Lab (pestaña "En acción").
   Lee los datos del HTML (ver tools/scenes/CAROUSEL.md) y solo escribe atributos: el CSS hace el resto. */
(function () {
  'use strict';

  var TXT = {
    es: { play: 'Reproducir', pause: 'Pausar', lblPlay: 'Reproducir la animación', lblPause: 'Pausar la animación', prev: 'Paso anterior', next: 'Paso siguiente', step: 'Paso' },
    en: { play: 'Play', pause: 'Pause', lblPlay: 'Play the animation', lblPause: 'Pause the animation', prev: 'Previous step', next: 'Next step', step: 'Step' }
  };
  var LEN = ['s', 'm', 'l', 'xl', 'xxl'];
  var ANIM = 650; // ms: transición de figuras y fondo, también el bloqueo isAnimating

  function lang() {
    return /^en/i.test(document.documentElement.lang || '') ? 'en' : 'es';
  }

  function words(s) {
    return s ? s.split(/\s+/).filter(Boolean) : [];
  }

  function init(root) {
    var stepEls = [].slice.call(root.querySelectorAll('[data-steps] li'));
    var N = stepEls.length;
    if (!N) return;

    var cast = [].slice.call(root.querySelectorAll('.scene__stage [data-actor]')).map(function (el) {
      return { el: el, id: el.getAttribute('data-actor'), tag: el.querySelector('.actor__tag'), objs: [].slice.call(el.querySelectorAll('[data-obj]')), pos: '' };
    });
    var byId = {};
    cast.forEach(function (a) { byId[a.id] = a; });

    var steps = stepEls.map(function (li) {
      return {
        el: li,
        dur: (parseFloat(li.getAttribute('data-dur')) || 2) * 1000,
        actor: byId[li.getAttribute('data-actor')] || cast[0],
        pose: li.getAttribute('data-pose') || 'idle',
        obj: words(li.getAttribute('data-obj')),
        also: words(li.getAttribute('data-also')).map(function (id) { return byId[id]; }).filter(Boolean)
      };
    });
    var titles = [].slice.call(root.querySelectorAll('[data-titles] li'));
    var ghosts = {};
    [].forEach.call(root.querySelectorAll('[data-ghosts] li'), function (li) { ghosts[li.getAttribute('data-for')] = li; });

    var ghostEl = root.querySelector('[data-ghost]');
    var countEl = root.querySelector('[data-count]');
    var titleEl = root.querySelector('[data-title]');
    var capEl = root.querySelector('[data-cap]');
    var btn = root.querySelector('[data-play]');
    var label = root.querySelector('[data-play-label]');
    var prevBtn = root.querySelector('[data-prev]');
    var nextBtn = root.querySelector('[data-next]');
    var list = root.querySelector('[data-steps]');
    var head = root.querySelector('.scene__listhead');
    var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

    var cur = 1, timer = 0, lock = 0;
    var running = false, userPaused = false, inView = false, tabVisible = !document.hidden;
    var isStatic = false, forced = false;

    // sprites opcionales: si <img data-sprite> trae src, sustituye al cuerpo vectorial;
    // el SVG queda encima solo con marcas (✓/✕) y fichas, ver .actor--sprite en carousel.css
    cast.forEach(function (a) {
      var img = a.el.querySelector('img[data-sprite]');
      if (img && img.getAttribute('src')) {
        img.hidden = false;
        a.el.classList.add('actor--sprite');
      }
    });

    function setGhost(i, fresh) {
      if (!ghostEl) return;
      var txt = ghosts[i] ? ghosts[i].textContent : (steps[i - 1].actor.tag ? steps[i - 1].actor.tag.textContent : '');
      var span = ghostEl.firstChild;
      if (fresh || !span) {
        span = document.createElement('span');
        span.textContent = txt;
        ghostEl.replaceChildren(span);
      } else {
        span.textContent = txt;
      }
      var n = txt.length, k = n <= 8 ? 0 : n <= 12 ? 1 : n <= 16 ? 2 : n <= 20 ? 3 : 4;
      ghostEl.setAttribute('data-len', LEN[k]);
      var room = ghostEl.clientWidth;
      if (!room) return;
      room -= 2 * (parseFloat(getComputedStyle(ghostEl).paddingLeft) || 0);
      while (k < LEN.length - 1 && span.offsetWidth > room) {
        k++;
        ghostEl.setAttribute('data-len', LEN[k]);
      }
    }

    function text(i, fresh) {
      var t = TXT[lang()];
      if (countEl) countEl.textContent = t.step + ' ' + i + '/' + N;
      if (titleEl && titles[i - 1]) titleEl.textContent = titles[i - 1].textContent;
      if (capEl) capEl.textContent = steps[i - 1].el.textContent;
      setGhost(i, fresh);
    }

    function neighbor(i, dir, skip) {
      for (var k = 1; k < N; k++) {
        var a = steps[(((i - 1 + dir * k) % N) + N) % N].actor;
        if (skip.indexOf(a) < 0) return a;
      }
      return null;
    }

    function layout(i) {
      var st = steps[i - 1], c = st.actor;
      var group = st.also.length ? [c].concat(st.also) : [c];
      var prev = neighbor(i, -1, group), next = neighbor(i, 1, group);
      var pos = {};
      if (group.length > 1) {
        group.forEach(function (a, k) { pos[a.id] = 'g' + (k + 1); });
      } else {
        pos[c.id] = 'center';
        if (prev && prev === next) {
          pos[prev.id] = 'right';
        } else {
          if (prev) pos[prev.id] = 'left';
          if (next) pos[next.id] = 'right';
        }
        for (var k = 0; k < cast.length; k++) {
          if (!pos[cast[k].id]) { pos[cast[k].id] = 'back'; break; }
        }
      }
      var swap = group.length === 1 && c.pos === 'center' && !isStatic;
      cast.forEach(function (a) { a.el.removeAttribute('data-swap'); });
      if (swap) c.el.removeAttribute('data-pose');
      if (swap) void c.el.offsetWidth; // reinicia el keyframe del "bump" y del gesto

      cast.forEach(function (a) {
        var p = pos[a.id] || 'off';
        if (a.pos !== p) { a.pos = p; a.el.setAttribute('data-pos', p); }
        var active = group.indexOf(a) >= 0;
        if (active) {
          a.el.setAttribute('data-pose', st.pose);
          if (st.obj.length) a.el.setAttribute('data-obj', st.obj.join(' '));
          else a.el.removeAttribute('data-obj');
        } else {
          a.el.removeAttribute('data-pose');
          a.el.removeAttribute('data-obj');
        }
        a.objs.forEach(function (o) {
          if (active && st.obj.indexOf(o.getAttribute('data-obj')) >= 0) o.setAttribute('data-on', '');
          else o.removeAttribute('data-on');
        });
      });
      if (swap) c.el.setAttribute('data-swap', '');

      root.setAttribute('data-tone', c.el.getAttribute('data-tone') || 'graphite');
      root.setAttribute('data-step', String(i));
      text(i, true);
    }

    function schedule() {
      clearTimeout(timer);
      if (!running) return;
      timer = setTimeout(function () { go(cur % N + 1); }, steps[cur - 1].dur + ANIM);
    }

    function go(i) {
      if (!isStatic && root.hasAttribute('data-anim')) return;
      cur = i;
      layout(i);
      if (!isStatic) {
        root.setAttribute('data-anim', '');
        clearTimeout(lock);
        lock = setTimeout(function () { root.removeAttribute('data-anim'); }, ANIM);
      }
      schedule();
    }

    function ui() {
      var t = TXT[lang()];
      var paused = userPaused || isStatic;
      btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      btn.setAttribute('aria-label', paused ? t.lblPlay : t.lblPause);
      label.textContent = paused ? t.play : t.pause;
      if (prevBtn) prevBtn.setAttribute('aria-label', t.prev);
      if (nextBtn) nextBtn.setAttribute('aria-label', t.next);
    }

    function play() {
      if (running) return;
      running = true;
      root.removeAttribute('data-paused');
      schedule();
    }

    function stop() {
      clearTimeout(timer);
      running = false;
      root.setAttribute('data-paused', '');
    }

    function sync() {
      if (isStatic) return;
      var should = inView && tabVisible && !userPaused;
      if (should && !running) play();
      else if (!should && running) stop();
    }

    function showStatic() {
      isStatic = true;
      root.setAttribute('data-static', '');
      root.removeAttribute('data-anim');
      if (list) list.hidden = false;
      if (head) head.hidden = false;
      stop();
      layout(cur = 1);
    }

    function nav(dir) {
      if (!isStatic && root.hasAttribute('data-anim')) return;
      userPaused = true;
      stop();
      go(((cur - 1 + dir + N) % N) + 1);
      ui();
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { nav(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { nav(1); });
    root.addEventListener('keydown', function (e) {
      if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || !e.target.closest) return;
      if (e.target.closest('[data-prev],[data-next]')) {
        e.preventDefault();
        nav(e.key === 'ArrowLeft' ? -1 : 1);
        (e.key === 'ArrowLeft' ? prevBtn : nextBtn).focus();
      }
    });

    btn.addEventListener('click', function () {
      if (!userPaused && !isStatic) {
        userPaused = true;
        stop();
      } else {
        userPaused = false;
        if (isStatic) { // quien pulsa Reproducir consiente el movimiento
          isStatic = false;
          forced = true;
          root.removeAttribute('data-static');
          if (list) list.hidden = true;
          if (head) head.hidden = true;
        }
        play();
      }
      ui();
    });

    var gt = root.querySelector('[data-goto-tab]');
    if (gt) {
      var win = root.closest('.win');
      var tab = win && win.querySelector('.win__tabs button[data-view="' + gt.getAttribute('data-goto-tab') + '"]');
      if (!tab) gt.hidden = true;
      else gt.addEventListener('click', function () { tab.click(); tab.focus(); });
    }

    function refresh() {
      text(cur, false);
      ui();
    }
    if (window.MutationObserver) {
      new MutationObserver(function () { setTimeout(refresh, 0); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);

    document.addEventListener('visibilitychange', function () {
      tabVisible = !document.hidden;
      sync();
    });

    layout(1);
    root.setAttribute('data-paused', '');
    if (mq.matches) showStatic();
    if (mq.addEventListener) {
      mq.addEventListener('change', function (e) {
        if (e.matches && !forced && !isStatic) showStatic();
      });
    }
    ui();

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        inView = es[es.length - 1].intersectionRatio >= 0.45;
        sync();
      }, { threshold: [0, 0.45, 0.5] }).observe(root);
    } else {
      inView = true;
      sync();
    }
  }

  [].forEach.call(document.querySelectorAll('.scene[data-scene]'), init);
})();
