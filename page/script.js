(function () {
  'use strict';

  /* 1. Mostra o aviso "anexe: ..." enquanto a imagem não existir */
  document.querySelectorAll('.slot').forEach(function (slot) {
    var img = slot.querySelector('img');
    if (!img) return;
    var markEmpty = function () { slot.classList.add('is-empty'); };
    if (img.complete && img.naturalWidth === 0) markEmpty();
    img.addEventListener('error', markEmpty);
    img.addEventListener('load', function () { slot.classList.remove('is-empty'); });
  });

  /* 2. Carrossel: card central em destaque, setas e autoplay */
  var track = document.getElementById('track');
  if (!track) return;
  var cards = Array.prototype.slice.call(track.querySelectorAll('.card'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var index = Math.floor(cards.length / 2);
  var timer = null;

  function setActive(i) {
    index = (i + cards.length) % cards.length;
    cards.forEach(function (c, n) { c.classList.toggle('is-active', n === index); });
  }

  function goTo(i) {
    setActive(i);
    var c = cards[index];
    track.scrollTo({
      left: c.offsetLeft - (track.clientWidth - c.clientWidth) / 2,
      behavior: reduce ? 'auto' : 'smooth'
    });
  }

  // Atualiza o destaque quando o usuário arrasta/rola
  var ticking = false;
  track.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var center = track.scrollLeft + track.clientWidth / 2, best = 0, min = Infinity;
      cards.forEach(function (c, n) {
        var d = Math.abs(c.offsetLeft + c.clientWidth / 2 - center);
        if (d < min) { min = d; best = n; }
      });
      setActive(best);
      ticking = false;
    });
  });

  document.getElementById('prev').addEventListener('click', function () { goTo(index - 1); restart(); });
  document.getElementById('next').addEventListener('click', function () { goTo(index + 1); restart(); });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') goTo(index - 1);
    if (e.key === 'ArrowRight') goTo(index + 1);
  });

  function start() { if (!reduce) timer = setInterval(function () { goTo(index + 1); }, 3500); }
  function stop() { clearInterval(timer); }
  function restart() { stop(); start(); }
  track.addEventListener('mouseenter', stop);
  track.addEventListener('mouseleave', start);
  track.addEventListener('touchstart', stop, { passive: true });

  window.addEventListener('load', function () { goTo(index); start(); });
  window.addEventListener('resize', function () { goTo(index); });
})();
