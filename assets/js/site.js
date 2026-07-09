/* SUPER K — shared behaviour */
(function () {
  var hd = document.querySelector('header.site');
  var onScroll = function () { hd && hd.classList.toggle('scrolled', window.scrollY > 30); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.m-menu');
  if (burger && menu) {
    burger.addEventListener('click', function () { menu.classList.add('open'); });
    menu.querySelector('.x').addEventListener('click', function () { menu.classList.remove('open'); });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
  }

  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .m-menu a').forEach(function (a) {
    if (a.getAttribute('href') === here) a.classList.add('on');
  });
})();
