(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var card = function (id) { return function (h) { SintyUI.ffCard(h, id); return {}; }; };
  var S = {
    desktop: function (h) { return SintyUI.heroScene(h); },
    tablet: function (h) { return SintyUI.ffTabletDemo(h); },
    phone: function (h) { return SintyUI.ffPhoneDemo(h); },
    watch: function (h) { return SintyUI.ffWatchDemo(h); },
    tv: function (h) { var s = SintyUI.tvScene(h), t; return { start: function () { t = setInterval(s.step, 1500); }, stop: function () { clearInterval(t); } }; },
    split: card('split'), remote: card('remote'), faces: card('faces'), move: card('move'), screens: card('screens'), preview: card('preview')
  };
  var mount = function (fig) {
    var name = fig.dataset.scene, host = document.createElement('div'), api = null; host.className = 'dd-scr'; host.setAttribute('aria-hidden', 'true'); fig.prepend(host); fig.classList.add('dd-dev', 'is-' + name);
    new IntersectionObserver(function (es) {
      var on = es[es.length - 1].isIntersecting;
      if (on && !api) api = S[name](host) || {};
      if (!api || still) return;
      if (on && api.start) api.start(); else if (!on && api.stop) api.stop();
    }, { threshold: 0.1 }).observe(host);
  };
  var start = function () { document.querySelectorAll('[data-scene]').forEach(function (f) { if (!f.classList.contains('dd-dev')) mount(f); }); };
  if (document.readyState !== 'complete') document.addEventListener('DOMContentLoaded', start); else start();
})();
