(function () {
  var slider = document.querySelector('.slider');
  if (!slider) return;
  var slides = slider.querySelectorAll('.slide');
  var dots = slider.querySelectorAll('.dot');
  var pauseBtn = slider.querySelector('.pause');
  var DELAY = 5000;
  var index = 0, timer = null, userPaused = false, hovering = false;

  function show(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      var on = i === index;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      dots[i].classList.toggle('is-active', on);
      if (on) dots[i].setAttribute('aria-current', 'true'); else dots[i].removeAttribute('aria-current');
    });
  }
  function stop() { clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (userPaused || hovering) return;
    timer = setInterval(function () { show(index + 1); }, DELAY);
  }
  function go(n) { show(n); start(); }

  slider.querySelector('.next').addEventListener('click', function () { go(index + 1); });
  slider.querySelector('.prev').addEventListener('click', function () { go(index - 1); });
  dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
  pauseBtn.addEventListener('click', function () {
    userPaused = !userPaused;
    pauseBtn.textContent = userPaused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-label', userPaused ? 'Play slideshow' : 'Pause slideshow');
    start();
  });
  slider.addEventListener('mouseenter', function () { hovering = true; stop(); });
  slider.addEventListener('mouseleave', function () { hovering = false; start(); });
  slider.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') go(index - 1);
  });
  // simple swipe for phones
  var x0 = null;
  slider.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  start();
})();
