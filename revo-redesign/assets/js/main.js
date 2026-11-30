/* REVO — scripts globais: cabeçalho/rodapé, motion, transição, cookies (LGPD) */
(function () {
  'use strict';

  var WA_TEXT = 'Olá! Vim pelo site da Revo Odontologia e quero agendar uma avaliação.';
  var WA = 'https://wa.me/5561981363555?text=' + encodeURIComponent(WA_TEXT);
  var GA_ID = 'G-NFZ24L1FCE';
  var NAV = [
    ['clinica.html', 'Clínica'],
    ['tratamentos.html', 'Tratamentos'],
    ['equipe.html', 'Equipe'],
    ['blog.html', 'Blog'],
    ['contato.html', 'Contato']
  ];
  var here = (location.pathname.split('/').pop() || 'index.html');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('js');

  var ARROW = '<svg class="arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.4"/></svg>';
  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 1 1-4.3 15.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8zm-3.2 4.4c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 5 4.2 2.5.9 3 .7 3.5.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4l-2-1c-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5z"/></svg>';

  function header() {
    return '' +
      '<header class="site-header" id="site-header">' +
        '<a class="brand" href="index.html" aria-label="Revo Odontologia, início">' +
          '<span class="brand-mark">REVO</span><span class="brand-sub">Odontologia</span></a>' +
        '<nav class="nav" aria-label="Principal">' +
          NAV.map(function (n) {
            return '<a href="' + n[0] + '"' + (here === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
          }).join('') +
        '</nav>' +
        '<div class="header-right">' +
          '<a class="btn btn-gold btn-sm header-cta" href="' + WA + '" target="_blank" rel="noopener">Agendar avaliação</a>' +
          '<button class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Abrir menu"><span></span><span></span></button>' +
        '</div>' +
      '</header>' +
      '<div class="mobile-menu" id="mobile-menu">' +
        NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + ' <span>→</span></a>'; }).join('') +
        '<a href="' + WA + '" target="_blank" rel="noopener">Agendar <span>avaliação</span></a>' +
      '</div>' +
      '<div class="curtain" aria-hidden="true"><div class="curtain-logo">REVO</div></div>';
  }

  function footer() {
    return '' +
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand"><span class="brand-mark">REVO</span>' +
              '<p style="margin:1.2rem 0 0;max-width:34ch;font-weight:300">Odontologia sofisticada, precisa e humana, em Taguatinga Sul, Brasília.</p></div>' +
            '<div><h4>Navegar</h4><ul>' +
              NAV.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join('') +
            '</ul></div>' +
            '<div><h4>Atendimento</h4><ul>' +
              '<li>Seg a sex, 8h às 18h</li><li>Sábado, 8h às 12h</li><li>Com hora marcada</li>' +
            '</ul></div>' +
            '<div><h4>Contato</h4><ul>' +
              '<li><a href="tel:+5561981363555">+55 61 98136-3555</a></li>' +
              '<li><a href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a></li>' +
              '<li><a href="https://www.instagram.com/clinicarevo/" target="_blank" rel="noopener">Instagram</a></li>' +
            '</ul></div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>© 2026 Revo Odontologia · Av. Comercial Sul, Taguatinga Sul, Brasília-DF</span>' +
            '<span class="cro-line">Responsável técnica: Dra. Lethycia Fernandez · CRO-DF nº [a confirmar]</span>' +
          '</div>' +
        '</div>' +
      '</footer>' +
      '<a class="wa-float" href="' + WA + '" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">' + WA_ICON + '</a>' +
      '<div class="cookie" id="cookie" role="dialog" aria-label="Preferências de cookies">' +
        '<p>Usamos cookies de medição para entender como o site é usado. Você escolhe se quer aceitar. Veja a <a href="#">política de privacidade</a>.</p>' +
        '<div class="actions">' +
          '<button class="btn btn-sm btn-ghost" id="cookie-no" style="--fg:var(--ink);border-color:var(--line)">Recusar</button>' +
          '<button class="btn btn-sm btn-dark" id="cookie-yes">Aceitar</button>' +
        '</div>' +
      '</div>';
  }

  // Injeta cabeçalho e rodapé
  var h = document.getElementById('site-header-slot');
  if (h) h.outerHTML = header();
  var f = document.getElementById('site-footer-slot');
  if (f) f.outerHTML = footer();

  /* ---------- cookies / GA4 só com consentimento ---------- */
  function loadGA() {
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }
  var consent = localStorage.getItem('revo-cookies');
  var cookie = document.getElementById('cookie');
  if (consent === 'yes') loadGA();
  else if (!consent && cookie) cookie.classList.add('is-visible');
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.id === 'cookie-yes') { localStorage.setItem('revo-cookies', 'yes'); loadGA(); cookie.classList.remove('is-visible'); }
    if (t.id === 'cookie-no') { localStorage.setItem('revo-cookies', 'no'); cookie.classList.remove('is-visible'); }
  });

  /* ---------- menu mobile ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var mobile = document.getElementById('mobile-menu');
  if (toggle && mobile) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      mobile.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  /* ---------- header ao rolar ---------- */
  var siteHeader = document.getElementById('site-header');
  function onScroll() {
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- smooth scroll (Lenis) ---------- */
  var lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.25, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
  }

  /* ---------- transição de página (cortina) ---------- */
  // Cortina feita só com CSS (classes is-cover / is-leave), sem depender de timeline
  var curtain = document.querySelector('.curtain');
  if (curtain && !reduce) {
    curtain.classList.add('is-cover');              // começa cobrindo a tela
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        setTimeout(function () { curtain.classList.add('is-leave'); }, 150); // sai revelando a página
      });
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a || !curtain) return;
      var href = a.getAttribute('href') || '';
      var sameSite = href.indexOf('.html') > -1 && href.indexOf('://') === -1;
      if (!sameSite || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      curtain.classList.remove('is-leave');
      curtain.classList.add('is-cover');
      setTimeout(function () { location.href = href; }, 800);
    });
  } else if (curtain) {
    curtain.remove();
  }

  /* ---------- animações (GSAP + ScrollTrigger) ---------- */
  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);

    // (títulos "split" são animados em CSS, ver initSplit abaixo)

    // revelação de blocos
    gsap.utils.toArray('[data-reveal]').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });

    // grupos com stagger
    gsap.utils.toArray('[data-stagger]').forEach(function (group) {
      gsap.to(group.children, {
        opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .12,
        scrollTrigger: { trigger: group, start: 'top 85%', once: true }
      });
    });

    // parallax em imagens/arte
    gsap.utils.toArray('[data-parallax]').forEach(function (el) {
      gsap.to(el, {
        yPercent: parseFloat(el.dataset.parallax) || -12, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    // contadores
    gsap.utils.toArray('[data-count]').forEach(function (el) {
      var end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
      var obj = { v: 0 };
      gsap.to(obj, {
        v: end, duration: 2, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: function () { el.textContent = obj.v.toFixed(dec).replace('.', ','); }
      });
    });
  } else {
    document.querySelectorAll('[data-reveal],[data-stagger] > *').forEach(function (el) {
      el.style.opacity = 1; el.style.transform = 'none';
    });
  }

  /* ---------- efeitos de cursor: magnético e luz no card ---------- */
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.btn').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * .22, y = (e.clientY - r.top - r.height / 2) * .3;
        b.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }
  document.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- títulos: separa em palavras e revela ao entrar na tela (CSS) ---------- */
  (function initSplit() {
    var els = document.querySelectorAll('.split');
    if (!els.length) return;
    els.forEach(function (el) {
      // envolve só o texto, preservando tags como <em>
      var n = 0;
      el.innerHTML = el.innerHTML.split(/(<[^>]+>)/).map(function (part) {
        if (part.charAt(0) === '<') return part;
        return part.split(/(\s+)/).map(function (tok) {
          if (!tok.trim()) return tok;
          return '<span class="word"><span style="--i:' + (n++) + '">' + tok + '</span></span>';
        }).join('');
      }).join('');
    });
    if (!('IntersectionObserver' in window) || reduce) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    // o que já está na primeira tela entra direto; o resto entra ao rolar
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * .9) el.classList.add('is-in');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    els.forEach(function (el) { if (!el.classList.contains('is-in')) io.observe(el); });
  })();

  /* ---------- filtros (tratamentos e blog) ---------- */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var target = document.querySelector(group.dataset.filterGroup);
    group.querySelectorAll('.chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        group.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', 'true');
        var f = chip.dataset.filter;
        target.querySelectorAll('[data-cat]').forEach(function (item) {
          var show = f === 'all' || item.dataset.cat.split(' ').indexOf(f) > -1;
          item.hidden = !show;
        });
      });
    });
  });

  window.REVO = { WA: WA, ARROW: ARROW, WA_TEXT: WA_TEXT };
})();
