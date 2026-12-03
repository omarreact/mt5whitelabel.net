/* Site pages (all pages built from the content docs) — shared interactions.
 *
 * The original template is a Next.js export whose header, menus, buttons and accordions are
 * driven by React + GSAP and hydrated from that page's own RSC payload, so the runtime cannot be
 * reused for other pages. This small dependency-free script reproduces the same behaviour on the
 * same markup and CSS classes:
 *   - scroll reveal of [data-ns-animate] blocks
 *   - icon-slide hover state on buttons ([data-btn-icon-slide] -> data-icon-state)
 *   - desktop mega menus (.mega-menu.active / .nav-item.active), one open at a time
 *   - mobile sidebar navigation + one sub-panel per menu group
 *   - FAQ accordion (single item open, like the template)
 * Loaded only by the generated pages (not by the original template files).
 */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var els = document.querySelectorAll('[data-ns-animate]');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add('mt5wl-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('mt5wl-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px', threshold: 0 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Button icon slide (idle -> expand -> park) ---------- */
  function initButtons() {
    document.querySelectorAll('[data-btn-icon-slide]').forEach(function (btn) {
      var timer;
      function enter() {
        clearTimeout(timer);
        btn.setAttribute('data-icon-state', 'expand');
        timer = setTimeout(function () { btn.setAttribute('data-icon-state', 'park'); }, 450);
      }
      function leave() { clearTimeout(timer); btn.setAttribute('data-icon-state', 'idle'); }
      btn.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') enter(); });
      btn.addEventListener('pointerleave', leave);
      btn.addEventListener('focus', enter);
      btn.addEventListener('blur', leave);
    });
  }

  /* ---------- Desktop mega menus (one open at a time) ---------- */
  function initMegaMenu() {
    var menus = [];
    function closeAll(except) { menus.forEach(function (m) { if (m !== except) m.close(); }); }
    document.querySelectorAll('.nav-item[data-menu]').forEach(function (item) {
      var menu = document.getElementById(item.getAttribute('data-menu'));
      var trigger = item.querySelector('button, a');
      if (!menu || !trigger) return;
      var closeTimer;
      if (trigger.tagName === 'A') trigger.setAttribute('role', 'button');
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', menu.id);
      var api = {
        open: function () {
          clearTimeout(closeTimer);
          closeAll(api);
          item.classList.add('active', 'menu-active');
          menu.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
        },
        close: function () {
          clearTimeout(closeTimer);
          item.classList.remove('active', 'menu-active');
          menu.classList.remove('active');
          trigger.setAttribute('aria-expanded', 'false');
        },
        isOpen: function () { return menu.classList.contains('active'); },
        contains: function (el) { return item.contains(el) || menu.contains(el); },
        trigger: trigger
      };
      function closeSoon() { clearTimeout(closeTimer); closeTimer = setTimeout(api.close, 150); }
      item.addEventListener('mouseenter', api.open);
      item.addEventListener('mouseleave', closeSoon);
      menu.addEventListener('mouseenter', api.open);
      menu.addEventListener('mouseleave', closeSoon);
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        if (api.isOpen()) api.close(); else api.open();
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
      menus.forEach(function (m) { if (m.isOpen()) { m.close(); m.trigger.focus(); } });
    });
    document.addEventListener('click', function (e) {
      menus.forEach(function (m) { if (!m.contains(e.target)) m.close(); });
    });
  }

  /* ---------- Mobile navigation (sidebar + one sub-panel per menu group) ---------- */
  function initMobileNav() {
    var sidebar = document.getElementById('mobile-nav-sidebar');
    var backdrop = document.querySelector('.mobile-nav-backdrop');
    var openBtn = document.querySelector('.nav-hamburger');
    if (!sidebar || !backdrop || !openBtn) return;
    var closeBtn = sidebar.querySelector('.nav-hamburger-close');
    var activePanel = null, activeBtn = null;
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
    function isOpen() { return sidebar.classList.contains('mt5wl-open'); }
    function openPanel(btn) {
      var panel = sidebar.querySelector('.mobile-nav-panel[data-panel="' + btn.getAttribute('data-mega') + '"]');
      if (!panel) return;
      activePanel = panel; activeBtn = btn;
      panel.classList.add('mt5wl-open');
      btn.setAttribute('aria-expanded', 'true');
      focusLater(panel.querySelector('.mobile-nav-back'));
    }
    function closePanel(restoreFocus) {
      if (!activePanel) return;
      activePanel.classList.remove('mt5wl-open');
      activeBtn.setAttribute('aria-expanded', 'false');
      if (restoreFocus !== false) activeBtn.focus();
      activePanel = activeBtn = null;
    }
    function open() {
      sidebar.removeAttribute('inert');
      sidebar.classList.add('mt5wl-open');
      sidebar.setAttribute('aria-hidden', 'false');
      backdrop.classList.add('mt5wl-open');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      focusLater(closeBtn);
    }
    function close() {
      closePanel(false);
      sidebar.classList.remove('mt5wl-open');
      sidebar.setAttribute('aria-hidden', 'true');
      sidebar.setAttribute('inert', '');
      backdrop.classList.remove('mt5wl-open');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      openBtn.focus();
    }

    openBtn.addEventListener('click', open);
    backdrop.addEventListener('click', close);
    if (closeBtn) closeBtn.addEventListener('click', close);
    sidebar.querySelectorAll('.mobile-nav-mega').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function () { openPanel(btn); });
    });
    sidebar.querySelectorAll('.mobile-nav-back').forEach(function (btn) {
      btn.addEventListener('click', function () { closePanel(); });
    });
    sidebar.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { if (isOpen()) close(); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !isOpen()) return;
      if (activePanel) closePanel(); else close();
    });
    window.addEventListener('resize', function () { if (isOpen() && window.innerWidth >= 1280) close(); });
  }

  /* ---------- FAQ accordion ---------- */
  function initFaq() {
    document.querySelectorAll('[data-faq-accordion]').forEach(function (acc) {
      var items = acc.querySelectorAll('[data-faq-item]');
      function setState(item, expand) {
        var btn = item.querySelector('[data-faq-action]');
        var icon = item.querySelector('[data-faq-icon]');
        var content = item.querySelector('[data-faq-content]');
        var v = expand ? 'true' : 'false';
        item.setAttribute('data-expand', v);
        btn.setAttribute('data-expand', v);
        btn.setAttribute('aria-expanded', v);
        if (icon) icon.setAttribute('data-expand', v);
        if (reduceMotion) { content.style.height = expand ? 'auto' : '0px'; return; }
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

  /* ---------- Hero image tabs (homepage): wipe between screenshots ---------- */
  function initHeroWipe() {
    document.querySelectorAll('[data-hero-wipe]').forEach(function (root) {
      var slides = root.querySelectorAll('[data-hero-wipe-slide]');
      var tabs = root.querySelectorAll('[data-hero-wipe-tab]');
      if (!slides.length || slides.length !== tabs.length) return;
      var current = 0;
      var timer = null;
      var CLOSED = 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)';
      var OPEN = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
      slides.forEach(function (s, i) {
        s.style.transition = reduceMotion ? 'none' : 'clip-path .9s cubic-bezier(.65, 0, .35, 1)';
        s.style.clipPath = i === 0 ? OPEN : CLOSED;
        s.style.zIndex = i === 0 ? '1' : '0';
      });
      function show(next) {
        if (next === current) return;
        var prev = slides[current];
        var incoming = slides[next];
        incoming.style.transition = 'none';
        incoming.style.clipPath = CLOSED;
        incoming.style.zIndex = '2';
        void incoming.offsetHeight;
        incoming.style.transition = reduceMotion ? 'none' : 'clip-path .9s cubic-bezier(.65, 0, .35, 1)';
        incoming.style.clipPath = OPEN;
        prev.style.zIndex = '1';
        slides.forEach(function (s, i) { if (i !== next && i !== current) s.style.zIndex = '0'; });
        tabs.forEach(function (t, i) {
          var on = i === next;
          t.setAttribute('data-state', on ? 'selected' : '');
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          t.tabIndex = on ? 0 : -1;
        });
        current = next;
      }
      function schedule() {
        if (reduceMotion) return;
        clearInterval(timer);
        timer = setInterval(function () { show((current + 1) % slides.length); }, 5000);
      }
      tabs.forEach(function (t, i) {
        t.setAttribute('aria-label', 'Show screenshot ' + (i + 1));
        t.tabIndex = i === 0 ? 0 : -1;
        t.addEventListener('click', function () { show(i); schedule(); });
        t.addEventListener('keydown', function (e) {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          e.preventDefault();
          var n = (current + (e.key === 'ArrowRight' ? 1 : slides.length - 1)) % slides.length;
          show(n); tabs[n].focus(); schedule();
        });
      });
      schedule();
    });
  }

  function init() {
    initReveal();
    initButtons();
    initMegaMenu();
    initMobileNav();
    initFaq();
    initHeroWipe();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
