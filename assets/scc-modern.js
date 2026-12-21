/* Scientific Cell Company: gentle fade-in as sections scroll into view.
   Progressive enhancement: without JavaScript, or with reduced motion, everything is simply visible. */
(function () {
  var root = document.documentElement;
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SEL = '.fl-module-photo, .fl-module-heading, .fl-module-rich-text, .fl-tabs, .fl-module-button,' +
            '[class*="oxilab-flip-box-body-"]:not(.oxilab-flip-box-body-absulote)';
  var list = Array.prototype.slice.call(document.querySelectorAll(SEL)).filter(function (el) {
    return !el.closest('header, .n2-ss-slider, [id^="n2-ss"], .formkit-form') && !el.querySelector('.formkit-form');
  });
  // product video cards fade in as one unit instead of piece by piece
  var cards = Array.prototype.slice.call(document.querySelectorAll('.fl-row')).filter(function (r) {
    return r.querySelector('.rotate_head');
  });
  list = list.filter(function (el) { return !cards.some(function (c) { return c.contains(el); }); }).concat(cards);
  // keep outermost matches only (avoid fading a block inside an already-fading block)
  list = list.filter(function (el) {
    return !list.some(function (o) { return o !== el && o.contains(el); });
  });

  var vh = window.innerHeight || root.clientHeight;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  root.classList.add('scc-js');
  list.forEach(function (el) {
    var r = el.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) return;       // already on screen at load: leave as is
    el.classList.add('scc-reveal');
    io.observe(el);
  });
})();

/* Menu fix: the theme's click handler throws when the label text of a top-level item with a
   submenu (About Us, Brands) is clicked, so the link was followed instead of opening the menu.
   Clicking the label now does the same as clicking the little arrow next to it. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.primary-menu > li.menu-item-has-children > a');
    if (!a || e.target.closest('svg')) return;      // arrow clicks already work
    var arrow = a.querySelector('svg');
    if (!arrow) return;
    e.preventDefault();
    e.stopPropagation();
    arrow.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }, true);
})();

/* Header: make the "Scientific Cell Company" text next to the logo a link to the home page too. */
(function () {
  function init() {
    var logo = document.querySelector('.custom-logo-link');
    var desc = document.querySelector('.site-description');
    if (!logo || !desc || desc.querySelector('a') || desc.closest('a')) return;
    var a = document.createElement('a');
    a.href = logo.getAttribute('href');
    a.className = 'scc-home-link';
    a.setAttribute('aria-label', 'Scientific Cell Company, home');
    while (desc.firstChild) a.appendChild(desc.firstChild);
    desc.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
