/* Maria Vitória — interações da página */
(function () {
  'use strict';

  /* ---- Ano do rodapé ---- */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---- Menu mobile ---- */
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('nav-mobile');

  function fecharMenu() {
    if (!btn || !menu) return;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menu');
    menu.hidden = true;
  }

  if (btn && menu) {
    btn.addEventListener('click', function () {
      var aberto = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!aberto));
      btn.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
      menu.hidden = aberto;
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) fecharMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') fecharMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000) fecharMenu();
    });
  }

  /* ---- Sombra do cabeçalho ao rolar ---- */
  var topo = document.querySelector('.topo');
  if (topo) {
    var marcarTopo = function () {
      topo.classList.toggle('is-fixo', window.scrollY > 8);
    };
    marcarTopo();
    window.addEventListener('scroll', marcarTopo, { passive: true });
  }

  /* ---- Fotos que ainda não existem viram placeholder ---- */
  document.querySelectorAll('.foto[style*="background-image"]').forEach(function (el) {
    var m = /url\((['"]?)(.*?)\1\)/.exec(el.getAttribute('style') || '');
    if (!m || !m[2]) return;
    var teste = new Image();
    teste.onerror = function () { el.classList.add('sem-foto'); };
    teste.src = m[2];
  });

  /* ---- Revelar seções ao entrar na tela ---- */
  var alvos = document.querySelectorAll('.reveal');
  var semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (semAnimacao || !('IntersectionObserver' in window)) {
    alvos.forEach(function (el) { el.classList.add('aparece'); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada, i) {
        if (!entrada.isIntersecting) return;
        var el = entrada.target;
        setTimeout(function () { el.classList.add('aparece'); }, Math.min(i, 5) * 70);
        obs.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    alvos.forEach(function (el) { obs.observe(el); });
  }
})();
