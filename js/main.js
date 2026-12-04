/* js/main.js: every interaction and animation the site uses (loaded with defer on every page).
 *
 * The original template is a Next.js export whose animations run on React + GSAP. That runtime
 * cannot be reused on static pages, so this dependency-free script plays the same animations on
 * the same markup, with the template's timings and easing (Web Animations API):
 *   - entrance of [data-ns-animate] blocks (fade, 16px blur, 60px rise; header drops in from above)
 *   - [data-text-reveal] headings: lines rise out of a mask, one after another
 *   - [data-counter-trigger] numbers count up, [data-chart-bar] bars draw in
 *   - the feature fan ([data-feature-fan]), stacked card carousel ([data-features-carousel]),
 *     logo wall swaps ([data-logo-wall]) and avatar pop-in ([data-ns-avatar])
 *   - hero image wipe ([data-hero-wipe]) and the header moving up once the page scrolls
 *   - FAQ accordion (height + text lines), mega menus, mobile navigation, button icon slide
 *   - smooth mouse-wheel scrolling, like the template's Lenis setup
 * With prefers-reduced-motion everything is shown in its final state and nothing moves.
 */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canAnimate = !reduceMotion && typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';
  var slice = function (list) {
    return Array.prototype.slice.call(list);
  };

  /* ---------- Easing (GSAP names -> CSS) ---------- */
  var EASE = {
    power1InOut: 'cubic-bezier(.455, .03, .515, .955)',
    power2Out: 'cubic-bezier(.215, .61, .355, 1)',
    power3Out: 'cubic-bezier(.165, .84, .44, 1)',
    textReveal: 'cubic-bezier(.34, 1.42, .64, 1)',
    wipe: 'cubic-bezier(.625, .05, 0, 1)',
    elastic: 'cubic-bezier(.34, 1.56, .64, 1)',
  };
  // elastic.out(1, 0.7) as a linear() curve where the browser supports it
  (function () {
    if (!window.CSS || !CSS.supports || !CSS.supports('transition-timing-function', 'linear(0, 1)')) return;
    var p = 0.7,
      s = p / 4,
      pts = [];
    for (var i = 0; i <= 60; i++) {
      var t = i / 60;
      var v = t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin(((t - s) * (2 * Math.PI)) / p) + 1;
      pts.push(+v.toFixed(4));
    }
    EASE.elastic = 'linear(' + pts.join(', ') + ')';
  })();

  // cubic-bezier as a JS function, for values animated frame by frame
  function bezier(x1, y1, x2, y2) {
    function at(t, a, b) {
      return 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t;
    }
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      var lo = 0,
        hi = 1,
        t = x;
      for (var i = 0; i < 24; i++) {
        var v = at(t, x1, x2);
        if (Math.abs(v - x) < 1e-5) break;
        if (v > x) hi = t;
        else lo = t;
        t = (lo + hi) / 2;
      }
      return at(t, y1, y2);
    };
  }

  // Starts counting from now, like GSAP: a slow first frame does not push the animation back.
  function play(el, frames, opts) {
    if (!canAnimate) return null;
    try {
      var a = el.animate(frames, opts);
      if (document.timeline && document.timeline.currentTime != null) a.startTime = document.timeline.currentTime;
      return a;
    } catch (e) {
      return null;
    }
  }

  /* ---------- Scroll triggers ----------
   * Like the template's ScrollTrigger "top 90%": an element plays once its top passes a line at
   * `start` of the viewport height. Elements already scrolled past are shown without animating. */
  var watchers = [];
  var checkQueued = false;
  // stagger: entrances that fire together get 0.1s steps, like the template's delays. A row of
  // identical cards counts on its own; everything else counts per section.
  function watch(el, start, fn, stagger) {
    watchers.push({ el: el, start: start, fn: fn, stagger: !!stagger });
    queueCheck();
  }
  function staggerGroup(el) {
    var p = el.parentNode,
      cls = el.getAttribute('class'),
      same = 0;
    if (p && p.children) {
      for (var i = 0; i < p.children.length; i++) {
        var c = p.children[i];
        if (c.hasAttribute('data-ns-animate') && c.tagName === el.tagName && c.getAttribute('class') === cls) same++;
      }
    }
    return same > 1 ? p : el.closest('section, header, footer') || document.body;
  }
  function check() {
    checkQueued = false;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var root = document.scrollingElement || document.documentElement;
    // at the very bottom nothing can scroll further, so everything on screen plays
    var atEnd = window.scrollY + vh >= root.scrollHeight - 2;
    var fired = [];
    watchers = watchers.filter(function (w) {
      var r = w.el.getBoundingClientRect();
      if (r.top >= vh * w.start && !(atEnd && r.top < vh)) return true;
      fired.push({ w: w, instant: r.bottom <= 0 });
      return false;
    });
    var groups = new Map();
    fired.forEach(function (f) {
      var n = 0;
      if (f.w.stagger) {
        var key = staggerGroup(f.w.el);
        n = groups.get(key) || 0;
        groups.set(key, n + 1);
      }
      f.w.fn(f.instant, n);
    });
  }
  function queueCheck() {
    if (checkQueued) return;
    checkQueued = true;
    requestAnimationFrame(check);
  }

  /* ---------- Entrance of [data-ns-animate] ---------- */
  function reveal(el, delay, opts) {
    opts = opts || {};
    el.classList.add('mt5wl-in');
    var off = opts.offset == null ? 60 : opts.offset;
    var from = opts.direction === 'up' ? 'translate3d(0, ' + -off + 'px, 0)' : 'translate3d(0, ' + off + 'px, 0)';
    var timing = { duration: 600, delay: delay * 1000, easing: EASE.power2Out, fill: 'backwards' };
    play(el, [{ opacity: 0 }, { opacity: 1 }], timing);
    // composite "add" keeps any transform or filter the element already has
    play(
      el,
      [
        { transform: from, filter: 'blur(16px)' },
        { transform: 'translate3d(0, 0, 0)', filter: 'blur(0px)' },
      ],
      { duration: timing.duration, delay: timing.delay, easing: timing.easing, fill: 'backwards', composite: 'add' },
    );
  }

  /* ---------- Text split into masked words (for line-by-line reveals) ---------- */
  function splitWords(el) {
    var words = [];
    (function walk(node) {
      slice(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          if (!n.nodeValue.trim()) return;
          var frag = document.createDocumentFragment();
          n.nodeValue.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (!part.trim()) {
              frag.appendChild(document.createTextNode(part));
              return;
            }
            var mask = document.createElement('span');
            var inner = document.createElement('span');
            mask.className = 'inline-block [clip-path:inset(0_-0.25em)]';
            mask.setAttribute('data-word', '');
            inner.className = 'inline-block';
            inner.textContent = part;
            mask.appendChild(inner);
            frag.appendChild(mask);
            words.push(inner);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.nodeName !== 'BR' && n.nodeName.toLowerCase() !== 'svg') {
          walk(n);
        }
      });
    })(el);
    return words;
  }
  function unsplit(el) {
    slice(el.querySelectorAll('[data-word]')).forEach(function (m) {
      m.parentNode.replaceChild(document.createTextNode(m.textContent), m);
    });
    el.normalize();
  }
  // line number of each word, from its position on screen
  function lineIndex(words) {
    var tops = [],
      out = [];
    words.forEach(function (w) {
      var top = Math.round(w.parentNode.getBoundingClientRect().top);
      var i = -1;
      for (var k = 0; k < tops.length; k++)
        if (Math.abs(tops[k] - top) < 4) {
          i = k;
          break;
        }
      if (i === -1) {
        tops.push(top);
        i = tops.length - 1;
      }
      out.push(i);
    });
    return out;
  }

  /* ---------- [data-text-reveal]: lines rise from below, 0.08s apart ---------- */
  function textReveal(el, delay) {
    el.classList.add('mt5wl-in');
    if (!canAnimate) return;
    if (el.querySelector('[data-word]')) unsplit(el);
    var words = splitWords(el);
    if (!words.length) return;
    var lines = lineIndex(words),
      last = 0;
    words.forEach(function (w, i) {
      var d = (delay + lines[i] * 0.08) * 1000;
      last = Math.max(last, d);
      play(w, [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], {
        duration: 800,
        delay: d,
        easing: EASE.textReveal,
        fill: 'backwards',
      });
    });
    setTimeout(function () {
      unsplit(el);
    }, last + 900);
  }

  function initEntrances() {
    var all = slice(document.querySelectorAll('[data-ns-animate], [data-text-reveal]'));
    if (!canAnimate) {
      all.forEach(function (el) {
        el.classList.add('mt5wl-in');
      });
      return;
    }
    var header = document.querySelector('header [data-ns-animate]');
    if (header) reveal(header, 0, { direction: 'up', offset: 100 });
    all.forEach(function (el) {
      if (el === header) return;
      var isText = el.hasAttribute('data-text-reveal');
      watch(
        el,
        0.9,
        function (instant, n) {
          if (instant) {
            el.classList.add('mt5wl-in');
            return;
          }
          var delay = 0.1 + 0.1 * Math.min(n, 6);
          if (isText) textReveal(el, delay);
          else reveal(el, delay);
        },
        true,
      );
    });
  }

  /* ---------- Header: moves closer to the top once the page scrolls past 100px ---------- */
  function initHeaderScroll() {
    var bar = document.querySelector('header [data-header-bar]');
    if (!bar) return;
    var scrolled = null;
    function update() {
      var s = window.scrollY > 100;
      if (s === scrolled) return;
      scrolled = s;
      bar.classList.toggle('top-2', s);
      bar.classList.toggle('top-5', !s);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  /* ---------- Counters: count up from 0 over 1.8s ---------- */
  function initCounters() {
    slice(document.querySelectorAll('[data-counter-trigger]')).forEach(function (el) {
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null),
        node = null,
        m = null;
      while (walker.nextNode()) {
        m = /(\d[\d,]*(?:\.\d+)?)/.exec(walker.currentNode.nodeValue);
        if (m) {
          node = walker.currentNode;
          break;
        }
      }
      if (!node || !canAnimate) return;
      var original = node.nodeValue;
      var raw = m[1];
      var decimals = raw.indexOf('.') > -1 ? raw.split('.')[1].length : 0;
      var target = parseFloat(raw.replace(/,/g, ''));
      var fmt = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: raw.indexOf(',') > -1,
      });
      var before = original.slice(0, m.index),
        after = original.slice(m.index + raw.length);
      var ease = bezier(0, 0, 0.58, 1);
      node.nodeValue = before + fmt.format(0) + after;
      watch(el, 0.9, function (instant) {
        if (instant) {
          node.nodeValue = original;
          return;
        }
        var t0 = null;
        (function step(now) {
          if (t0 === null) t0 = now;
          var p = Math.min(1, (now - t0) / 1800);
          node.nodeValue = p < 1 ? before + fmt.format(target * ease(p)) + after : original;
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    });
  }

  /* ---------- Chart bars draw in (1.2s, 0.06s apart) ---------- */
  function initCharts() {
    slice(document.querySelectorAll('[data-feature-chart]')).forEach(function (svg) {
      var bars = slice(svg.querySelectorAll('[data-chart-bar]'));
      if (!bars.length || !canAnimate) return;
      var lengths = bars.map(function (b) {
        var len = b.getTotalLength ? b.getTotalLength() : 0;
        b.style.strokeDasharray = len;
        b.style.strokeDashoffset = len;
        return len;
      });
      watch(svg, 0.8, function (instant) {
        bars.forEach(function (b, i) {
          b.style.strokeDashoffset = 0;
          if (instant) return;
          play(b, [{ strokeDashoffset: lengths[i] }, { strokeDashoffset: 0 }], {
            duration: 1200,
            delay: 60 * i,
            easing: EASE.power2Out,
            fill: 'backwards',
          });
        });
      });
    });
  }

  /* ---------- Feature fan: centre card, then the side cards rotate out, then the pill ---------- */
  function initFan() {
    slice(document.querySelectorAll('[data-feature-fan]')).forEach(function (fan) {
      var cards = slice(fan.querySelectorAll('[data-fan-card]'));
      var pill = fan.querySelector('[data-fan-pill]');
      var rot = function (c) {
        return parseFloat(c.getAttribute('data-fan-rotation')) || 0;
      };
      watch(fan, 0.8, function (instant) {
        cards.forEach(function (c) {
          c.classList.add('mt5wl-in');
        });
        if (pill) pill.classList.add('mt5wl-in');
        if (instant || !canAnimate) return;
        var flat = cards.filter(function (c) {
          return rot(c) === 0;
        });
        var turned = cards.filter(function (c) {
          return rot(c) !== 0;
        });
        flat.forEach(function (c) {
          play(c, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, easing: EASE.power3Out, fill: 'backwards' });
        });
        var start = flat.length ? 120 : 0;
        turned.forEach(function (c) {
          play(
            c,
            [
              { opacity: 0, rotate: '0deg' },
              { opacity: 1, rotate: rot(c) + 'deg' },
            ],
            { duration: 850, delay: start, easing: EASE.power3Out, fill: 'backwards' },
          );
        });
        if (pill) {
          var end = turned.length ? start + 850 : flat.length ? 800 : 0;
          play(
            pill,
            [
              { opacity: 0, translate: '-50% 24px' },
              { opacity: 1, translate: '-50% 0%' },
            ],
            { duration: 550, delay: Math.max(0, end - 400), easing: EASE.power3Out, fill: 'backwards' },
          );
        }
      });
    });
  }

  /* ---------- Avatars pop in (elastic, 0.15s apart) ---------- */
  function initAvatars() {
    var groups = new Map();
    slice(document.querySelectorAll('[data-ns-avatar]')).forEach(function (el) {
      var n = groups.get(el.parentNode) || 0;
      groups.set(el.parentNode, n + 1);
      watch(el, 0.9, function (instant) {
        el.classList.add('mt5wl-in');
        if (instant) return;
        play(
          el,
          [
            { opacity: 0, transform: 'translate(-16px, 0) scale(0)', filter: 'blur(5px)' },
            { opacity: 1, transform: 'translate(0, 0) scale(1)', filter: 'blur(0px)' },
          ],
          { duration: 1500, delay: (0.45 + 0.15 * n) * 1000, easing: EASE.elastic, fill: 'backwards' },
        );
      });
    });
  }

  // runs fn only while el is on screen and the tab is visible
  function whileVisible(el, onChange) {
    var onScreen = false;
    function update() {
      onChange(onScreen && !document.hidden);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        onScreen = entries[entries.length - 1].isIntersecting;
        update();
      }).observe(el);
    } else {
      onScreen = true;
      update();
    }
    document.addEventListener('visibilitychange', update);
  }

  /* ---------- Stacked card carousel: one step every 2.5s ---------- */
  function initCarousel() {
    slice(document.querySelectorAll('[data-features-carousel]')).forEach(function (root) {
      var list = root.querySelector('[data-features-carousel-list]');
      var items = list ? slice(list.children) : [];
      var n = items.length;
      if (n < 2) return;
      var ease = bezier(0.625, 0.05, 0, 1);
      var clamp = function (v) {
        return Math.max(0, Math.min(1, v));
      };
      var value = 0,
        gap = 0;
      function measure() {
        gap = (1.86 * items[0].offsetWidth) / 2 + 12;
      }
      function layout() {
        items.forEach(function (el, i) {
          var r = (((i - value) % n) + n) % n;
          if (r > n / 2) r -= n;
          var o = Math.abs(r),
            d = clamp(o),
            u = clamp((o - 1) * 2);
          el.style.transformOrigin = '50% 0%';
          el.style.translate = 'none';
          el.style.transform =
            'translate(-50%, 0%) translate3d(' +
            (r * gap).toFixed(2) +
            'px, ' +
            (40 * d).toFixed(2) +
            'px, 0px) scale(' +
            (1 - 0.14 * d).toFixed(4) +
            ')';
          el.style.opacity = String(1 - u);
          el.style.zIndex = String(Math.round((1 - d) * 20));
        });
      }
      measure();
      layout();
      window.addEventListener('resize', function () {
        measure();
        layout();
      });
      if (reduceMotion) return;
      var running = false,
        from = 0,
        elapsed = 0,
        last = 0;
      function frame(now) {
        if (!running) return;
        elapsed += now - last;
        last = now;
        if (elapsed >= 2500) {
          from = (from + 1) % n;
          elapsed -= 2500;
        }
        value = from + ease(Math.min(1, elapsed / 2500));
        layout();
        requestAnimationFrame(frame);
      }
      whileVisible(root, function (on) {
        if (on === running) return;
        running = on;
        if (on) {
          last = performance.now();
          requestAnimationFrame(frame);
        }
      });
    });
  }

  /* ---------- Logo wall: every 1.65s one tile swaps its logo ---------- */
  function initLogoWall() {
    slice(document.querySelectorAll('[data-logo-wall]')).forEach(function (wall) {
      var slots = slice(wall.querySelectorAll('[data-logo-wall-item]'));
      var imgs = slots
        .map(function (s) {
          return s.querySelector('img');
        })
        .filter(Boolean);
      if (slots.length < 2 || !imgs.length || reduceMotion || !canAnimate) return;
      var shuffle = function (a) {
        a = a.slice();
        for (var i = a.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var t = a[i];
          a[i] = a[j];
          a[j] = t;
        }
        return a;
      };
      var queue = shuffle(
        imgs.map(function (img) {
          return img.cloneNode(true);
        }),
      );
      var order = [],
        turn = 0,
        active = false;
      var shown = function (el) {
        return window.getComputedStyle(el).display !== 'none';
      };
      var BLUR = 'blur(4px)';
      function swap() {
        if (!active) return;
        var visible = slots.filter(shown);
        if (!visible.length) return;
        if (order.length !== visible.length || turn >= order.length) {
          order = shuffle(
            visible.map(function (s, i) {
              return i;
            }),
          );
          turn = 0;
        }
        var slot = visible[order[turn++]];
        var current = slot.querySelectorAll('img');
        if (current.length !== 1) return;
        var out = current[0];
        var k = 0;
        while (k < queue.length && queue[k].getAttribute('src') === out.getAttribute('src')) k++;
        if (k === queue.length) return;
        var incoming = queue.splice(k, 1)[0];
        slot.setAttribute('data-state', 'swapping');
        out.setAttribute('data-state', 'swapping');
        incoming.setAttribute('data-state', 'swapping');
        incoming.style.opacity = '1';
        incoming.style.filter = 'blur(0px)';
        incoming.style.transform = 'translate(0px, 0px)';
        slot.appendChild(incoming);
        var timing = { duration: 600, easing: EASE.power1InOut };
        var a = play(
          out,
          [
            { transform: 'translateY(0)', opacity: 1, filter: 'blur(0px)' },
            { transform: 'translateY(-40px)', opacity: 0, filter: BLUR },
          ],
          { duration: timing.duration, easing: timing.easing, fill: 'forwards' },
        );
        play(
          incoming,
          [
            { transform: 'translateY(40px)', opacity: 0, filter: BLUR },
            { transform: 'translateY(0)', opacity: 1, filter: 'blur(0px)' },
          ],
          timing,
        );
        setTimeout(function () {
          if (a) a.cancel();
          out.remove();
          out.setAttribute('data-state', '');
          queue.push(out);
          incoming.setAttribute('data-state', '');
          slot.setAttribute('data-state', '');
        }, timing.duration + 20);
      }
      var timer = null;
      whileVisible(wall, function (on) {
        active = on;
        if (on && !timer) timer = setInterval(swap, 1650);
        if (!on && timer) {
          clearInterval(timer);
          timer = null;
        }
      });
    });
  }

  /* ---------- Hero image tabs: wipe between images every 4s ---------- */
  function initHeroWipe() {
    slice(document.querySelectorAll('[data-hero-wipe]')).forEach(function (root) {
      var slides = slice(root.querySelectorAll('[data-hero-wipe-slide]'));
      var tabs = slice(root.querySelectorAll('[data-hero-wipe-tab]'));
      if (!slides.length || slides.length !== tabs.length) return;
      var media = slides.map(function (s) {
        return s.querySelector('[data-hero-wipe-media]');
      });
      var CLOSED = 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)';
      var clip = function (p, down) {
        var i = 100 * p;
        return down
          ? 'polygon(0% 0%, 100% 0%, 100% ' + i + '%, 0% ' + i + '%)'
          : 'polygon(0% ' + (100 - i) + '%, 100% ' + (100 - i) + '%, 100% 100%, 0% 100%)';
      };
      var current = 0,
        busy = false,
        timer = null;
      function settle(i, on) {
        slides[i].style.zIndex = on ? '1' : '0';
        slides[i].style.clipPath = on ? 'none' : CLOSED;
      }
      function select(next) {
        tabs.forEach(function (t, i) {
          var on = i === next;
          t.setAttribute('data-state', on ? 'selected' : '');
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
        });
      }
      function schedule() {
        clearTimeout(timer);
        if (reduceMotion) return;
        timer = setTimeout(function () {
          show((current + 1) % slides.length, true);
        }, 4000);
      }
      function show(next, auto) {
        if (busy || next === current) return;
        clearTimeout(timer);
        var prev = current;
        current = next;
        select(next);
        if (!canAnimate) {
          slides.forEach(function (s, i) {
            settle(i, i === next);
          });
          schedule();
          return;
        }
        var down = auto || next > prev;
        var v = down ? -8 : 8;
        busy = true;
        slides[prev].style.zIndex = '1';
        slides[prev].style.clipPath = 'none';
        slides[next].style.zIndex = '2';
        slides[next].style.clipPath = clip(1, down);
        var timing = { duration: 1150, easing: EASE.wipe };
        var wipe = play(slides[next], [{ clipPath: clip(0, down) }, { clipPath: clip(1, down) }], timing);
        if (media[next])
          play(
            media[next],
            [{ transform: 'translateY(' + v + '%) scale(1.1)' }, { transform: 'translateY(0%) scale(1)' }],
            timing,
          );
        var outgoing =
          media[prev] &&
          play(
            media[prev],
            [{ transform: 'translateY(0%) scale(1)' }, { transform: 'translateY(' + -0.4 * v + '%) scale(1.1)' }],
            { duration: timing.duration, easing: timing.easing, fill: 'forwards' },
          );
        var finish = function () {
          settle(next, true);
          settle(prev, false);
          if (outgoing) outgoing.cancel();
          busy = false;
          schedule();
        };
        if (wipe) wipe.onfinish = finish;
        else finish();
      }
      slides.forEach(function (s, i) {
        settle(i, i === 0);
      });
      select(0);
      tabs.forEach(function (t, i) {
        t.setAttribute('aria-label', 'Show image ' + (i + 1));
        t.addEventListener('click', function () {
          show(i, false);
        });
        t.addEventListener('keydown', function (e) {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          e.preventDefault();
          var n = (current + (e.key === 'ArrowRight' ? 1 : slides.length - 1)) % slides.length;
          show(n, false);
          tabs[n].focus();
        });
      });
      schedule();
    });
  }

  /* ---------- Smooth wheel scrolling (the template uses Lenis: lerp 0.1, wheel only) ----------
   * Mouse-wheel scrolling glides to its target; touch, keyboard and scrollbar stay native.
   * Off with prefers-reduced-motion, and for anything that scrolls on its own (menus, sidebar). */
  function initSmoothScroll() {
    if (reduceMotion || !('requestAnimationFrame' in window)) return;
    var root = document.scrollingElement || document.documentElement;
    var target = window.scrollY,
      current = window.scrollY,
      running = false,
      lastSet = -1,
      lastTime = 0;
    function max() {
      return root.scrollHeight - window.innerHeight;
    }
    function scrollsItself(el, dy) {
      for (; el && el !== document.body && el !== root; el = el.parentElement) {
        var cs = window.getComputedStyle(el);
        if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) {
          if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
        }
      }
      return false;
    }
    function frame(now) {
      if (!running) return;
      var dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
      lastTime = now;
      current += (target - current) * (1 - Math.exp(-6 * dt));
      if (Math.abs(target - current) < 0.5) {
        current = target;
        running = false;
      }
      lastSet = Math.round(current);
      window.scrollTo(0, current);
      if (running) requestAnimationFrame(frame);
    }
    window.addEventListener(
      'wheel',
      function (e) {
        if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        if (document.body.style.overflow === 'hidden') return;
        var dy = e.deltaY * (e.deltaMode === 1 ? 100 / 6 : e.deltaMode === 2 ? window.innerHeight : 1);
        if (scrollsItself(e.target, dy)) return;
        e.preventDefault();
        if (!running) {
          current = target = window.scrollY;
        }
        target = Math.max(0, Math.min(max(), target + dy));
        if (!running) {
          running = true;
          lastTime = performance.now();
          requestAnimationFrame(frame);
        }
      },
      { passive: false },
    );
    // keyboard, scrollbar, anchor links or touch moved the page: follow it
    window.addEventListener(
      'scroll',
      function () {
        if (running && Math.abs(window.scrollY - lastSet) <= 2) return;
        running = false;
        current = target = window.scrollY;
      },
      { passive: true },
    );
  }

  /* ---------- Button icon slide (idle -> expand -> park) ---------- */
  function initButtons() {
    document.querySelectorAll('[data-btn-icon-slide]').forEach(function (btn) {
      // A link-styled button is a <span> inside the <a>, so keyboard focus lands on the link.
      var focusTarget = btn.closest('a, button') || btn;
      var timer;
      function enter() {
        clearTimeout(timer);
        btn.setAttribute('data-icon-state', 'expand');
        timer = setTimeout(function () {
          btn.setAttribute('data-icon-state', 'park');
        }, 450);
      }
      function leave() {
        clearTimeout(timer);
        btn.setAttribute('data-icon-state', 'idle');
      }
      btn.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'mouse') enter();
      });
      btn.addEventListener('pointerleave', leave);
      focusTarget.addEventListener('focus', enter);
      focusTarget.addEventListener('blur', leave);
    });
  }

  /* ---------- Desktop mega menus (one open at a time) ---------- */
  function initMegaMenu() {
    var menus = [];
    function closeAll(except) {
      menus.forEach(function (m) {
        if (m !== except) m.close();
      });
    }
    document.querySelectorAll('[data-menu]').forEach(function (item) {
      var menu = document.getElementById(item.getAttribute('data-menu'));
      var trigger = item.querySelector('button, a');
      if (!menu || !trigger) return;
      var closeTimer;
      if (trigger.tagName === 'A') trigger.setAttribute('role', 'button');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', menu.id);
      var api = {
        open: function () {
          clearTimeout(closeTimer);
          closeAll(api);
          item.setAttribute('data-open', '');
          menu.setAttribute('data-open', '');
          trigger.setAttribute('aria-expanded', 'true');
        },
        close: function () {
          clearTimeout(closeTimer);
          item.removeAttribute('data-open');
          menu.removeAttribute('data-open');
          trigger.setAttribute('aria-expanded', 'false');
        },
        isOpen: function () {
          return menu.hasAttribute('data-open');
        },
        contains: function (el) {
          return item.contains(el) || menu.contains(el);
        },
        trigger: trigger,
      };
      function closeSoon() {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(api.close, 150);
      }
      item.addEventListener('mouseenter', api.open);
      item.addEventListener('mouseleave', closeSoon);
      menu.addEventListener('mouseenter', api.open);
      menu.addEventListener('mouseleave', closeSoon);
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        if (api.isOpen()) api.close();
        else api.open();
      });
      menu.addEventListener('focusin', api.open);
      menu.addEventListener('focusout', function (e) {
        if (!menu.contains(e.relatedTarget) && e.relatedTarget !== trigger) closeSoon();
      });
      menus.push(api);
    });
    if (!menus.length) return;
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      menus.forEach(function (m) {
        if (m.isOpen()) {
          m.close();
          m.trigger.focus();
        }
      });
    });
    document.addEventListener('click', function (e) {
      menus.forEach(function (m) {
        if (!m.contains(e.target)) m.close();
      });
    });
  }

  /* ---------- Mobile navigation (sidebar + one sub-panel per menu group) ---------- */
  function initMobileNav() {
    var sidebar = document.getElementById('mobile-nav-sidebar');
    var backdrop = document.querySelector('[data-mobile-nav-backdrop]');
    var openBtn = document.querySelector('[data-mobile-nav-open]');
    if (!sidebar || !backdrop || !openBtn) return;
    var closeBtn = sidebar.querySelector('[data-mobile-nav-close]');
    var activePanel = null,
      activeBtn = null;
    openBtn.setAttribute('aria-controls', sidebar.id);
    openBtn.setAttribute('aria-expanded', 'false');
    sidebar.setAttribute('inert', '');

    // Focus after the visibility change has been applied, or the browser ignores it.
    function focusLater(el, tries) {
      if (!el) return;
      tries = tries || 0;
      requestAnimationFrame(function () {
        el.focus();
        if (document.activeElement !== el && tries < 20) focusLater(el, tries + 1);
      });
    }
    function isOpen() {
      return sidebar.hasAttribute('data-open');
    }
    function openPanel(btn) {
      var panel = sidebar.querySelector('[data-panel="' + btn.getAttribute('data-mega') + '"]');
      if (!panel) return;
      activePanel = panel;
      activeBtn = btn;
      panel.setAttribute('data-open', '');
      btn.setAttribute('aria-expanded', 'true');
      focusLater(panel.querySelector('[data-mobile-nav-back]'));
    }
    function closePanel(restoreFocus) {
      if (!activePanel) return;
      activePanel.removeAttribute('data-open');
      activeBtn.setAttribute('aria-expanded', 'false');
      if (restoreFocus !== false) activeBtn.focus();
      activePanel = activeBtn = null;
    }
    function open() {
      sidebar.removeAttribute('inert');
      sidebar.setAttribute('data-open', '');
      sidebar.setAttribute('aria-hidden', 'false');
      backdrop.setAttribute('data-open', '');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      focusLater(closeBtn);
    }
    function close() {
      closePanel(false);
      sidebar.removeAttribute('data-open');
      sidebar.setAttribute('aria-hidden', 'true');
      sidebar.setAttribute('inert', '');
      backdrop.removeAttribute('data-open');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      openBtn.focus();
    }

    openBtn.addEventListener('click', open);
    backdrop.addEventListener('click', close);
    if (closeBtn) closeBtn.addEventListener('click', close);
    sidebar.querySelectorAll('[data-mega]').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function () {
        openPanel(btn);
      });
    });
    sidebar.querySelectorAll('[data-mobile-nav-back]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closePanel();
      });
    });
    sidebar.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (isOpen()) close();
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !isOpen()) return;
      if (activePanel) closePanel();
      else close();
    });
    window.addEventListener('resize', function () {
      if (isOpen() && window.innerWidth >= 1280) close();
    });
  }

  /* ---------- FAQ accordion (one item open; answer lines rise in as it opens) ---------- */
  function initFaq() {
    document.querySelectorAll('[data-faq-accordion]').forEach(function (acc) {
      var items = acc.querySelectorAll('[data-faq-item]');
      function lines(text, opening) {
        if (!text || !canAnimate) return;
        if (text._mt5wlTimer) clearTimeout(text._mt5wlTimer);
        unsplit(text);
        var words = splitWords(text);
        var idx = lineIndex(words),
          last = 0;
        words.forEach(function (w, i) {
          var d = idx[i] * (opening ? 60 : 40);
          last = Math.max(last, d);
          play(
            w,
            opening
              ? [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }]
              : [{ transform: 'translateY(0)' }, { transform: 'translateY(110%)' }],
            {
              duration: opening ? 650 : 450,
              delay: d,
              easing: EASE.power3Out,
              fill: opening ? 'backwards' : 'forwards',
            },
          );
        });
        text._mt5wlTimer = setTimeout(
          function () {
            unsplit(text);
          },
          last + (opening ? 700 : 650),
        );
      }
      function setState(item, expand) {
        var btn = item.querySelector('[data-faq-action]');
        var icon = item.querySelector('[data-faq-icon]');
        var content = item.querySelector('[data-faq-content]');
        var v = expand ? 'true' : 'false';
        item.setAttribute('data-expand', v);
        btn.setAttribute('data-expand', v);
        btn.setAttribute('aria-expanded', v);
        if (icon) icon.setAttribute('data-expand', v);
        if (reduceMotion) {
          content.style.height = expand ? 'auto' : '0px';
          return;
        }
        lines(content.querySelector('[data-faq-text-reveal]'), expand);
        if (expand) {
          content.style.height = content.scrollHeight + 'px';
          var done = function (e) {
            if (e.propertyName !== 'height') return;
            content.removeEventListener('transitionend', done);
            if (item.getAttribute('data-expand') === 'true') content.style.height = 'auto';
          };
          content.addEventListener('transitionend', done);
        } else {
          content.style.height = content.scrollHeight + 'px';
          void content.offsetHeight; // commit start height before collapsing
          content.style.height = '0px';
        }
      }
      items.forEach(function (item) {
        var btn = item.querySelector('[data-faq-action]');
        btn.addEventListener('click', function () {
          var willOpen = item.getAttribute('data-expand') !== 'true';
          items.forEach(function (other) {
            if (other !== item && other.getAttribute('data-expand') === 'true') setState(other, false);
          });
          setState(item, willOpen);
        });
      });
    });
  }

  function init() {
    initSmoothScroll();
    initHeaderScroll();
    initButtons();
    initMegaMenu();
    initMobileNav();
    initFaq();
    initHeroWipe();
    initCounters();
    initCharts();
    initFan();
    initAvatars();
    initCarousel();
    initLogoWall();
    initEntrances();
    window.addEventListener('scroll', queueCheck, { passive: true });
    window.addEventListener('resize', queueCheck);
    window.addEventListener('load', queueCheck);
    // content that moves into view without scrolling (images loading, accordions opening)
    if ('ResizeObserver' in window)
      new ResizeObserver(function () {
        queueCheck();
      }).observe(document.body);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
