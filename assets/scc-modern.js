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
