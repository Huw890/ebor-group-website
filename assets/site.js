/* Ebor Group — shared site behaviour: mobile menu, scroll reveals, form redirect */
(function () {
  var d = document;
  d.documentElement.classList.add('js');

  function initMenu() {
    var burger = d.querySelector('.burger');
    var menu = d.querySelector('.menu');
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', 'false');
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initReveal() {
    var els = d.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  function initForms() {
    d.querySelectorAll('form[action^="https://formsubmit.co"]').forEach(function (f) {
      var n = f.querySelector('input[name="_next"]');
      if (n) { n.value = location.origin + '/thanks.html'; }
    });
  }

  function initSubnavSpy() {
    var nav = d.querySelector('.subnav');
    if (!nav || !('IntersectionObserver' in window)) return;
    var links = [].slice.call(nav.querySelectorAll('a[href^="#"]'));
    var map = {};
    links.forEach(function (a) { var s = d.getElementById(a.getAttribute('href').slice(1)); if (s) map[s.id] = a; });
    var ids = Object.keys(map);
    if (!ids.length) return;
    var spy = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.remove('active'); });
          map[e.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    ids.forEach(function (id) { spy.observe(d.getElementById(id)); });
  }

  function init() { initMenu(); initReveal(); initForms(); initSubnavSpy(); }
  if (d.readyState !== 'loading') { init(); }
  else { d.addEventListener('DOMContentLoaded', init); }
})();
