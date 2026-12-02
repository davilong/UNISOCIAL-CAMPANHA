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

  /* 2. Carrossel contínuo: gira sozinho, sem setas, em loop infinito */
  var track = document.getElementById('track');
  if (!track) return;

  var SPEED = 40; // pixels por segundo (aumente para girar mais rápido)
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var originals = Array.prototype.slice.call(track.children);

  // Duplica as fotos para o loop nunca mostrar espaço vazio
  originals.forEach(function (c) {
    var clone = c.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
  var cards = Array.prototype.slice.call(track.children);
  var setWidth = 0, offset = 0, last = null;

  function measure() {
    var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    setWidth = originals.reduce(function (w, c) { return w + c.getBoundingClientRect().width + gap; }, 0);
  }

  function paint() {
    var view = track.parentElement.getBoundingClientRect();
    var center = view.left + view.width / 2;
    cards.forEach(function (c) {
      var r = c.getBoundingClientRect();
      var d = Math.min(Math.abs(r.left + r.width / 2 - center) / (view.width / 2), 1);
      c.style.transform = 'scale(' + (1.12 - d * 0.32).toFixed(3) + ')';
      c.style.opacity = (1 - d * 0.3).toFixed(3);
    });
  }

  function frame(t) {
    if (last !== null) {
      offset = (offset + SPEED * (t - last) / 1000) % setWidth;
      track.style.transform = 'translate3d(' + (-offset) + 'px,0,0)';
    }
    last = t;
    paint();
    requestAnimationFrame(frame);
  }

  function init() {
    measure();
    paint();
    if (!reduce) requestAnimationFrame(frame);
  }

  window.addEventListener('load', init);
  window.addEventListener('resize', function () { measure(); paint(); });
})();
