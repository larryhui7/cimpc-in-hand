document.addEventListener('DOMContentLoaded', function () {
  // Mobile navbar toggle.
  document.querySelectorAll('.navbar-burger').forEach(function (burger) {
    burger.addEventListener('click', function () {
      burger.classList.toggle('is-active');
      document.querySelector('.navbar-menu').classList.toggle('is-active');
    });
  });
  document.querySelectorAll('.navbar-menu .navbar-item').forEach(function (a) {
    a.addEventListener('click', function () {
      document.querySelectorAll('.navbar-burger, .navbar-menu').forEach(function (el) {
        el.classList.remove('is-active');
      });
    });
  });

  // Math.
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [
        {left: '\\[', right: '\\]', display: true},
        {left: '\\(', right: '\\)', display: false}
      ],
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
    });
  }

  // Featured videos play only while on screen, so the page doesn't load them all at once.
  var featured = document.querySelectorAll('video.lazy-play');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (v.dataset.userPaused !== '1') { v.play().catch(function () {}); }
        } else if (!v.paused) {
          v.dataset.autoPaused = '1';
          v.pause();
        }
      });
    }, {threshold: 0.5});
    featured.forEach(function (v) {
      v.addEventListener('pause', function () {
        if (v.dataset.autoPaused === '1') { v.dataset.autoPaused = ''; } else { v.dataset.userPaused = '1'; }
      });
      v.addEventListener('play', function () { v.dataset.userPaused = ''; });
      io.observe(v);
    });
  }

  // Gallery: only one video plays at a time.
  document.querySelectorAll('video.gallery-video').forEach(function (v) {
    v.addEventListener('play', function () {
      document.querySelectorAll('video.gallery-video').forEach(function (o) { if (o !== v) { o.pause(); } });
    });
  });
});
