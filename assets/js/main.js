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

  /* ---- Coluna que acompanha a leitura ----
     --p vai de 0 a 1 conforme a página desce: a coluna se preenche de cima para baixo. */
  var coluna = document.querySelector('.coluna');
  if (coluna) {
    var agendado = false;
    var atualizaColuna = function () {
      agendado = false;
      var total = document.documentElement.scrollHeight - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      coluna.style.setProperty('--p', p.toFixed(4));
    };
    atualizaColuna();
    window.addEventListener('scroll', function () {
      if (!agendado) { agendado = true; requestAnimationFrame(atualizaColuna); }
    }, { passive: true });
    window.addEventListener('resize', atualizaColuna);
  }

  /* ---- Cartões que viram ----
     No mouse viram no hover (CSS). No toque e no teclado, viram com clique, Enter ou espaço. */
  document.querySelectorAll('.giro').forEach(function (cartao) {
    /* O desenho da frente se repete, apagado, atrás do texto do verso */
    var arte = cartao.querySelector('.giro__arte');
    var verso = cartao.querySelector('.giro__verso');
    if (arte && verso) {
      var marca = arte.cloneNode(true);
      marca.setAttribute('class', 'giro__marca');
      verso.insertBefore(marca, verso.firstChild);
    }
    var vira = function () {
      var virado = cartao.classList.toggle('virado');
      cartao.setAttribute('aria-pressed', String(virado));
    };
    cartao.setAttribute('role', 'button');
    cartao.setAttribute('aria-pressed', 'false');
    cartao.addEventListener('click', function () {
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      vira();
    });
    cartao.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vira(); }
    });
  });

  /* ---- Logo da Maria Vitória ----
     Se existir um arquivo em assets/img/logo-sol.(svg|png), ele entra no lugar
     do sol desenhado no cabeçalho e no rodapé, e os sóis decorativos saem.
     Basta jogar o arquivo na pasta: não precisa mexer no código. */
  (function () {
    var candidatos = ['assets/img/logo-sol.svg', 'assets/img/logo-sol.png'];
    var alvos = document.querySelectorAll('[data-logo]');
    if (!alvos.length) return;

    function tenta(i) {
      if (i >= candidatos.length) return;
      var teste = new Image();
      teste.onload = function () {
        alvos.forEach(function (el) {
          var img = document.createElement('img');
          img.src = candidatos[i];
          img.alt = '';
          img.className = el.getAttribute('class');
          el.parentNode.replaceChild(img, el);
        });
        document.body.classList.add('tem-logo');
      };
      teste.onerror = function () { tenta(i + 1); };
      teste.src = candidatos[i];
    }
    tenta(0);
  })();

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
