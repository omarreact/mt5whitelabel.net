/* MT5 White Label page (/mt5-white-label/) — page-scoped interactions.
 *
 * The homepage is a Next.js export whose header, menus, buttons and accordions are driven by
 * React + GSAP and hydrated from the homepage's own RSC payload. That runtime cannot be reused
 * on another route without re-rendering the homepage, so this small dependency-free script
 * reproduces the same behaviour on the same markup and CSS classes:
 *   - scroll reveal of [data-ns-animate] blocks
 *   - icon-slide hover state on buttons ([data-btn-icon-slide] -> data-icon-state)
 *   - desktop "All pages" mega menu (.mega-menu.active / .nav-item.active)
 *   - mobile sidebar navigation + "All pages" sub-panel
 *   - FAQ accordion (single item open, like the homepage)
 * Loaded only by mt5-white-label/index.html.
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

  /* ---------- Desktop mega menu ---------- */
  function initMegaMenu() {
    var item = document.querySelector('.nav-item[data-menu]');
    if (!item) return;
    var menu = document.getElementById(item.getAttribute('data-menu'));
    var trigger = item.querySelector('a');
    if (!menu || !trigger) return;
    var closeTimer;
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', menu.id);

    function open() {
      clearTimeout(closeTimer);
      item.classList.add('active', 'menu-active');
      menu.classList.add('active');
      trigger.setAttribute('aria-expanded', 'true');
    }
    function close() {
      item.classList.remove('active', 'menu-active');
      menu.classList.remove('active');
      trigger.setAttribute('aria-expanded', 'false');
    }
    function closeSoon() { clearTimeout(closeTimer); closeTimer = setTimeout(close, 150); }

    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', closeSoon);
    menu.addEventListener('mouseenter', open);
    menu.addEventListener('mouseleave', closeSoon);
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      if (menu.classList.contains('active')) close(); else open();
    });
    menu.addEventListener('focusin', open);
    menu.addEventListener('focusout', function (e) {
      if (!menu.contains(e.relatedTarget) && e.relatedTarget !== trigger) closeSoon();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('active')) { close(); trigger.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!item.contains(e.target) && !menu.contains(e.target)) close();
    });
  }

  /* ---------- Mobile navigation ---------- */
  function initMobileNav() {
    var sidebar = document.getElementById('mobile-nav-sidebar');
    var backdrop = document.querySelector('.mobile-nav-backdrop');
    var openBtn = document.querySelector('.nav-hamburger');
    if (!sidebar || !backdrop || !openBtn) return;
    var closeBtn = sidebar.querySelector('.nav-hamburger-close');
    var panel = sidebar.querySelector('.mobile-nav-panel');
    var megaBtn = sidebar.querySelector('.mobile-nav-mega');
    var backBtn = sidebar.querySelector('.mobile-nav-back');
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
    function openPanel() {
      if (!panel) return;
      panel.classList.add('mt5wl-open');
      focusLater(backBtn);
    }
    function closePanel() {
      if (!panel) return;
      panel.classList.remove('mt5wl-open');
      if (megaBtn) megaBtn.focus();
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
      if (panel && panel.classList.contains('mt5wl-open')) {
        panel.classList.remove('mt5wl-open');
      }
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
    if (megaBtn) megaBtn.addEventListener('click', openPanel);
    if (backBtn) backBtn.addEventListener('click', closePanel);
    sidebar.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { if (isOpen()) close(); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !isOpen()) return;
      if (panel && panel.classList.contains('mt5wl-open')) closePanel(); else close();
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

  function init() {
    initReveal();
    initButtons();
    initMegaMenu();
    initMobileNav();
    initFaq();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
