(function () {
  'use strict';

  /* Ano corrente no rodapé */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* Menu mobile */
  var hamb = document.getElementById('hamb');
  var nav = document.getElementById('nav');

  if (hamb && nav) {
    hamb.addEventListener('click', function () {
      var aberto = nav.classList.toggle('is-open');
      hamb.setAttribute('aria-expanded', String(aberto));
      hamb.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        hamb.setAttribute('aria-expanded', 'false');
        hamb.setAttribute('aria-label', 'Abrir menu');
      }
    });
  }

  /* Revelação suave das seções ao rolar */
  var alvos = document.querySelectorAll(
    '.sec__head, .card, .ben, .stats, .risco, .grid-2 > *, .cta__in > *, .logos'
  );

  if (!('IntersectionObserver' in window)) return;

  alvos.forEach(function (el) { el.classList.add('reveal'); });

  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada, i) {
      if (!entrada.isIntersecting) return;
      var el = entrada.target;
      el.style.transitionDelay = Math.min(i * 60, 240) + 'ms';
      el.classList.add('is-on');
      obs.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  alvos.forEach(function (el) { obs.observe(el); });
})();
