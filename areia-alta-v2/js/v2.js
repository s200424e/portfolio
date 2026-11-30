/* =========================================================
   LANDING DE ARENA · MODELO 2 ("Um dia na arena")
   Lê o MESMO js/dados.js do modelo 1. Campos só do modelo 2 ficam em DADOS.v2 (opcional):
     v2: { heroFotos: [...], manifesto: "texto com *palavras em itálico*", periodos: {...}, galeria9: [...] }
   ========================================================= */
(function () {
  'use strict';
  var D = window.DADOS, V = D.v2 || {};
  var raiz = document.documentElement;
  raiz.classList.add('js');
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduz) raiz.classList.add('sem-movimento');
  var temGsap = !!(window.gsap && window.ScrollTrigger) && !reduz;
  if (!temGsap) raiz.classList.add('sem-gsap');
  if (temGsap) gsap.registerPlugin(ScrollTrigger);

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function foto(n) { return 'img/' + (n.indexOf('/') > -1 ? n : 'feed/' + n) + '.webp'; }
  function reais(v) { return 'R$ ' + (Math.round(v) === v ? v : v.toFixed(2).replace('.', ',')); }
  function lista(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : (a[0] || ''); }

  $$('[data-nome]').forEach(function (e) { e.textContent = D.nome; });
  $$('[data-nome-maiusculo]').forEach(function (e) { e.textContent = D.nome.toUpperCase(); });

  /* ---------- Tempo (Brasília) e turmas ---------- */
  var DIA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var DIA3 = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  function agora() {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { iso: p.year + '-' + p.month + '-' + p.day, dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: (parseInt(p.hour, 10) % 24) * 60 + parseInt(p.minute, 10), ano: p.year };
  }
  function emMin(h) { var p = h.split(':'); return +p[0] * 60 + +p[1]; }
  var DUR = D.duracaoTurmaMin || 60;
  function nomeMod(k) { return (D.modalidades[k] || {}).nome || k; }
  function curtoMod(k) { return (D.modalidades[k] || {}).curto || nomeMod(k); }
  function nomeNivel(k) { return (D.niveis[k] || {}).nome || k; }
  function prof(t) { var p = (D.professores || []).filter(function (x) { return x.id === t.prof; })[0]; return p && p.nome ? 'Prof. ' + p.nome : ''; }
  function diasTxt(t) { return t.dias.map(function (d) { return DIA3[d]; }).join(' · '); }
  var MODS = Object.keys(D.modalidades);
  function turmasDoDia(d) { return D.turmas.filter(function (t) { return t.dias.indexOf(d) > -1; }).sort(function (a, b) { return emMin(a.hora) - emMin(b.hora); }); }
  function statusHoje(t, ag) {
    if (t.dias.indexOf(ag.dia) < 0) return '';
    var i = emMin(t.hora);
    if (ag.min >= i && ag.min < i + DUR) return 'rolando';
    var prox = turmasDoDia(ag.dia).filter(function (x) { return emMin(x.hora) > ag.min; })[0];
    return prox === t ? 'proxima' : '';
  }

  /* ---------- Contato (WhatsApp, Direct ou demonstração) ---------- */
  var avisoT;
  function avisar(txt) { var a = $('#aviso'); a.textContent = txt; a.classList.add('mostra'); clearTimeout(avisoT); avisoT = setTimeout(function () { a.classList.remove('mostra'); }, 3600); }
  function copiar(txt) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt);
    var t = document.createElement('textarea'); t.value = txt; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (e) {} t.remove(); return Promise.resolve();
  }
  function enviar(msg) {
    if (D.demo) { avisar('Demonstração: numa arena de verdade, isso abre o WhatsApp com a mensagem pronta.'); return; }
    if (D.whatsapp) window.open('https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    else { copiar(msg).then(function () { avisar('Mensagem copiada. Cole no Direct da ' + D.nome + '.'); }); window.open('https://ig.me/m/' + D.instagram, '_blank', 'noopener'); }
  }
  if (D.demo) document.addEventListener('click', function (e) {
    if (e.target.closest('a[href*="instagram.com"]')) { e.preventDefault(); avisar('Demonstração: aqui abriria o Instagram da arena.'); }
  }, true);

  /* ---------- Rolagem suave ---------- */
  var lenis = null;
  if (temGsap && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    window.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var alvo = a.getAttribute('href') === '#inicio' ? document.body : $(a.getAttribute('href')); if (!alvo) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(alvo, { offset: -60, duration: 1.4 }); else alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth' });
  });

  /* ---------- Abertura ---------- */
  $$('.abertura-nome span').forEach(function (s, i) { s.style.setProperty('--i', i); });
  function abrir() { $('#abertura').classList.add('saiu'); setTimeout(function () { $('#hero').classList.add('pronto'); }, 350); }
  if (reduz) $('#hero').classList.add('pronto'); else setTimeout(abrir, 1500);

  /* ---------- Topo e botão flutuante ---------- */
  var topo = $('#topo'), flut = $('#flutuante'), ultimoY = 0;
  var escuras = ['.dia', '.planos', '.final', '.hero'];
  function aoRolar() {
    var y = window.scrollY;
    topo.classList.toggle('rolou', y > 40);
    var meio = 30, escuro = escuras.some(function (s) { var r = $(s).getBoundingClientRect(); return r.top <= meio && r.bottom > meio; });
    topo.classList.toggle('escuro', escuro);
    topo.classList.toggle('some', y > 600 && y > ultimoY + 4);
    if (y < ultimoY - 4 || y < 600) topo.classList.remove('some');
    ultimoY = y;
    var r = $('#reservar').getBoundingClientRect(), f = $('#final').getBoundingClientRect();
    flut.classList.toggle('some', y < window.innerHeight * .6 || (r.top < window.innerHeight * .8 && r.bottom > 0) || f.top < window.innerHeight * .7);
  }
  window.addEventListener('scroll', aoRolar, { passive: true }); aoRolar();

  /* ---------- 1. Hero ---------- */
  // Título do hero: 3 linhas; a última sai em itálico (serif). Ex.: v2.heroTitulo: ["Praia", "sem mar,", "treino de verdade"]
  if (V.heroTitulo) $$('#heroTitulo .linha > span').forEach(function (s, i) { if (V.heroTitulo[i] != null) s.textContent = V.heroTitulo[i]; });
  var heroFotos = V.heroFotos || ['salto-rede', 'bicicleta-praia', 'rede-por-do-sol'];
  $('#heroFotos').innerHTML = heroFotos.map(function (f, i) { return '<div class="hero-foto' + (i ? '' : ' ativa') + '"><img src="' + foto(f) + '" alt="" ' + (i ? 'loading="lazy"' : 'fetchpriority="high"') + '></div>'; }).join('');
  var hf = $$('.hero-foto'), hi = 0, hc = $('#heroContador');
  hc.querySelector('span').textContent = String(hf.length).padStart(2, '0');
  function trocarHero() {
    hf[hi].classList.remove('ativa'); hi = (hi + 1) % hf.length; hf[hi].classList.add('ativa');
    hc.querySelector('b').textContent = String(hi + 1).padStart(2, '0');
  }
  if (hf.length > 1 && !reduz) {
    var t0 = performance.now();
    (function laco(t) { var p = ((t - t0) % 6000) / 6000; hc.style.setProperty('--p', (p * 100) + '%'); if (t - t0 >= 6000) { t0 = t; trocarHero(); } requestAnimationFrame(laco); })(t0);
  }
  var nivs = Object.keys(D.niveis).filter(function (k) { return D.turmas.some(function (t) { return t.nivel === k; }); }).map(function (k) { return nomeNivel(k).toLowerCase(); });
  $('#heroLead').innerHTML = 'Treinos de ' + lista(MODS.map(function (k) { return '<strong>' + esc(nomeMod(k).toLowerCase()) + '</strong>'; })) + ' para quem nunca pisou na ' + esc((D.textos && D.textos.lugar) || 'areia') + ' e para quem já joga. Turmas ' + esc(lista(nivs)) + '.';
  function heroAgora() {
    var ag = agora(), rolando = turmasDoDia(ag.dia).filter(function (t) { return statusHoje(t, ag) === 'rolando'; })[0];
    var txt;
    if (rolando) txt = 'Agora na ' + ((D.textos && D.textos.lugar) || 'areia') + ': ' + curtoMod(rolando.mod) + ' ' + nomeNivel(rolando.nivel).toLowerCase() + ', ' + rolando.hora;
    else {
      for (var n = 0; n < 8 && !txt; n++) {
        var d = (ag.dia + n) % 7, l = turmasDoDia(d).filter(function (t) { return n > 0 || emMin(t.hora) > ag.min; });
        if (l.length) txt = 'Próxima turma: ' + (n === 0 ? 'hoje' : n === 1 ? 'amanhã' : DIA[d]) + ', ' + l[0].hora + ' · ' + curtoMod(l[0].mod);
      }
    }
    $('#heroAgora').textContent = txt || D.slogan;
  }
  heroAgora(); setInterval(heroAgora, 30000);
  if (temGsap) {
    gsap.to('.hero-conteudo', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-fotos', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- 2. Manifesto e números ---------- */
  var manifesto = V.manifesto || 'Aqui ninguém precisa de mar. Precisa de *areia*, de turma e de alguém que te ensine o primeiro toque. Do primeiro domínio à primeira vitória no torneio, a *' + D.nome + '* é onde a semana termina *melhor*.';
  var partes = manifesto.split(/(\*[^*]+\*)/).filter(Boolean), html = '';
  partes.forEach(function (p) {
    var serif = p.charAt(0) === '*', txt = serif ? p.slice(1, -1) : p;
    txt.split(/(\s+)/).forEach(function (w) { if (!w.trim()) html += w; else html += '<span class="p' + (serif ? ' serif' : '') + '">' + esc(w) + '</span>'; });
  });
  $('#manifestoTexto').innerHTML = html;
  var palavras = $$('#manifestoTexto .p');
  if (temGsap) ScrollTrigger.create({ trigger: '#manifestoTexto', start: 'top 80%', end: 'bottom 45%', scrub: true,
    onUpdate: function (s) { var n = Math.round(s.progress * palavras.length); palavras.forEach(function (w, i) { w.style.opacity = i < n ? 1 : .14; }); } });
  var diasComTreino = [0, 1, 2, 3, 4, 5, 6].filter(function (d) { return turmasDoDia(d).length; }).length;
  var totalSemana = D.turmas.reduce(function (s, t) { return s + t.dias.length; }, 0);
  var numeros = [[totalSemana, 'treinos por semana'], [MODS.length, MODS.length > 1 ? 'modalidades' : 'modalidade'], [nivs.length, 'níveis de turma'], [diasComTreino, 'dias com treino']];
  $('#numeros').innerHTML = numeros.map(function (n) { return '<div class="numero" data-revelar><b data-contar="' + n[0] + '">0</b><span>' + n[1] + '</span></div>'; }).join('');

  /* ---------- 3. Um dia na arena ---------- */
  var PER = V.periodos || {
    manha: { nome: 'Manhã', de: 0, ate: 12, hora: 7.5, foto: 'extra/amanhecer', rot: -4 },
    tarde: { nome: 'Tarde', de: 12, ate: 17, hora: 14, foto: 'cabeceio-ceu', rot: 3 },
    fim: { nome: 'Fim de tarde', de: 17, ate: 19, hora: 18, foto: 'aulao', rot: -3 },
    noite: { nome: 'Noite', de: 19, ate: 24, hora: 21.5, foto: 'silhueta', rot: 4 },
  };
  var ag0 = agora();
  var periodos = Object.keys(PER).map(function (k) {
    var p = PER[k]; p.id = k;
    p.turmas = D.turmas.filter(function (t) { var h = emMin(t.hora) / 60; return h >= p.de && h < p.ate; }).sort(function (a, b) { return emMin(a.hora) - emMin(b.hora); });
    return p;
  }).filter(function (p) { return p.turmas.length; });
  $('#diaTrilho').innerHTML = periodos.map(function (p) {
    var ini = p.turmas[0].hora, fim = p.turmas[p.turmas.length - 1].hora;
    return '<article class="periodo" data-periodo="' + p.id + '">' +
      '<p class="periodo-nome" aria-hidden="true">' + esc(p.nome) + '</p>' +
      '<figure class="periodo-foto" style="--rot:' + (p.rot || 3) + 'deg"><img src="' + foto(p.foto) + '" alt="" loading="lazy"></figure>' +
      '<div class="periodo-corpo"><h3 class="titulo" style="font-size:clamp(38px,6vw,72px)">' + esc(p.nome) + '</h3>' +
      '<p class="periodo-faixa">' + p.turmas.length + (p.turmas.length > 1 ? ' turmas' : ' turma') + ' · das ' + ini + (ini !== fim ? ' às ' + fim : '') + '</p>' +
      '<div class="periodo-turmas">' + p.turmas.map(function (t) {
        var st = statusHoje(t, ag0);
        return '<a class="tcard ' + st + '" href="#reservar" data-turma="' + D.turmas.indexOf(t) + '"><b>' + t.hora + '</b><span>' + esc(curtoMod(t.mod)) + ' · ' + esc(nomeNivel(t.nivel)) + '</span><small>' + esc(diasTxt(t)) + (prof(t) ? ' · ' + esc(prof(t)) : '') + '</small>' +
          (st ? '<span class="tag">' + (st === 'rolando' ? 'rolando agora' : 'próxima de hoje') + '</span>' : '') + '</a>';
      }).join('') + '</div></div></article>';
  }).join('');
  // Céu: cores por hora do dia (interpoladas)
  var CEU = [[5, '#2B2D5B', '#E98A6B'], [7, '#FFB38A', '#FFE6C9'], [10, '#4DB3FF', '#CDEBFF'], [15, '#3FA3F5', '#BFE3FF'], [17.5, '#FF8A3D', '#FFD08A'], [19, '#3B2A5E', '#FF7A5A'], [20.5, '#0B1D3A', '#1E3A66'], [24, '#050E1F', '#0E2240']];
  function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t) { a = hex(a); b = hex(b); return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(',') + ')'; }
  var ceu = $('#diaCeu'), astro = $('#astro'), relogio = $('#diaRelogio'), barra = $('#diaBarra');
  function porHora(h) {
    var i = 0; while (i < CEU.length - 2 && h > CEU[i + 1][0]) i++;
    var a = CEU[i], b = CEU[i + 1], t = Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0])));
    ceu.style.setProperty('--c1', mix(a[1], b[1], t)); ceu.style.setProperty('--c2', mix(a[2], b[2], t));
    var noite = Math.min(1, Math.max(0, (h - 19) / 1.5)); ceu.style.setProperty('--noite', noite);
    var lua = h >= 19.5; astro.classList.toggle('lua', lua);
    var f = lua ? (h - 19.5) / 4.5 : (h - 5) / 14.5; f = Math.min(1, Math.max(0, f));
    astro.style.setProperty('--ax', (8 + f * 84) + '%'); astro.style.setProperty('--ay', (78 - Math.sin(f * Math.PI) * 52) + '%');
    astro.style.setProperty('--brilho', lua ? .2 : (.35 + Math.sin(f * Math.PI) * .3).toFixed(2));
    var hh = Math.floor(h) % 24, mm = Math.floor((h - Math.floor(h)) * 60 / 5) * 5;
    relogio.textContent = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  }
  function horaPorProgresso(p) {
    if (periodos.length < 2) return periodos.length ? periodos[0].hora : 12;
    var x = p * (periodos.length - 1), i = Math.min(periodos.length - 2, Math.floor(x)), t = x - i;
    return periodos[i].hora + (periodos[i + 1].hora - periodos[i].hora) * t;
  }
  porHora(horaPorProgresso(0));
  var trilho = $('#diaTrilho');
  if (temGsap && periodos.length > 1) {
    gsap.to(trilho, {
      x: function () { return -(trilho.scrollWidth - window.innerWidth); }, ease: 'none',
      scrollTrigger: { trigger: '#dia', start: 'top top', end: function () { return '+=' + (trilho.scrollWidth - window.innerWidth) * 1.15; }, pin: '#diaPalco', scrub: .6, invalidateOnRefresh: true,
        onUpdate: function (s) { porHora(horaPorProgresso(s.progress)); barra.style.width = (s.progress * 100) + '%'; } },
    });
    // nomes gigantes deslizam mais devagar que o trilho (paralaxe)
    $$('.periodo-nome').forEach(function (n) { gsap.fromTo(n, { xPercent: 6 }, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '#dia', start: 'top top', end: function () { return '+=' + (trilho.scrollWidth - window.innerWidth) * 1.15; }, scrub: true } }); });
  } else {
    trilho.addEventListener('scroll', function () { var p = trilho.scrollLeft / Math.max(1, trilho.scrollWidth - trilho.clientWidth); porHora(horaPorProgresso(p)); barra.style.width = (p * 100) + '%'; }, { passive: true });
  }

  /* ---------- 4. Modalidades ---------- */
  $('#mods').innerHTML = MODS.map(function (k) {
    var m = D.modalidades[k], ts = D.turmas.filter(function (t) { return t.mod === k; });
    var niv = Object.keys(D.niveis).filter(function (n) { return ts.some(function (t) { return t.nivel === n; }); });
    var min = Math.min.apply(null, m.planos.map(function (p) { return p.preco; }));
    var vezes = ts.reduce(function (s, t) { return s + t.dias.length; }, 0);
    return '<article class="mod" data-revelar><img src="' + foto(m.fotos[0]) + '" alt="" loading="lazy">' +
      '<div class="mod-corpo"><span class="mod-emoji" aria-hidden="true">' + (m.emoji || '') + '</span><h3 class="mod-nome">' + esc(m.nome) + '</h3><p class="mod-resumo">' + esc(m.resumo) + '</p>' +
      '<div class="mod-chips">' + niv.map(function (n) { return '<span>' + esc(nomeNivel(n)) + '</span>'; }).join('') + '<span>' + vezes + ' treinos por semana</span></div>' +
      '<div class="mod-rodape"><p class="mod-preco"><small>a partir de</small><b>' + reais(min) + '<i>/mês</i></b></p><a class="botao botao-sol" href="#reservar" data-mod="' + k + '">Aula experimental <svg><use href="#i-seta"/></svg></a></div></div></article>';
  }).join('');

  /* ---------- 5. Planos: cartão de sócio ---------- */
  var plano = { mod: MODS[0], ciclo: null, vezes: null };
  function planosDe() { return D.modalidades[plano.mod].planos.filter(function (p) { return !plano.ciclo || (p.ciclo || 'mensal') === plano.ciclo; }); }
  function ciclosDe() { var c = []; D.modalidades[plano.mod].planos.forEach(function (p) { var k = p.ciclo || 'mensal'; if (c.indexOf(k) < 0) c.push(k); }); return c; }
  function botoes(alvo, itens, atual, fn) {
    alvo.innerHTML = itens.map(function (i) { return '<button type="button" aria-pressed="' + (i.v === atual) + '" data-v="' + i.v + '">' + esc(i.t) + '</button>'; }).join('');
    $$('button', alvo).forEach(function (b, n) { b.addEventListener('click', function () { fn(itens[n].v); }); });
  }
  var cartao = $('#cartao'), precoAtual = 0;
  function desenharPlano(animar) {
    var cs = ciclosDe(); if (cs.length < 2) plano.ciclo = null; else if (cs.indexOf(plano.ciclo) < 0) plano.ciclo = cs[0];
    var ps = planosDe(); if (!ps.some(function (p) { return p.vezes === plano.vezes; })) plano.vezes = ps[Math.min(1, ps.length - 1)].vezes;
    botoes($('#selMod'), MODS.map(function (k) { return { v: k, t: curtoMod(k) }; }), plano.mod, function (v) { plano.mod = v; desenharPlano(true); });
    $('#selMod').hidden = MODS.length < 2;
    var itens = ps.map(function (p) { return { v: p.vezes, t: p.vezes + 'x por semana' }; });
    if (cs.length > 1) itens = itens.concat(cs.map(function (c) { return { v: 'c:' + c, t: (D.ciclos && D.ciclos[c] ? D.ciclos[c].nome : c) }; }));
    botoes($('#selVezes'), itens, plano.vezes, function (v) { if (String(v).indexOf('c:') === 0) plano.ciclo = v.slice(2); else plano.vezes = v; desenharPlano(true); });
    if (plano.ciclo) $$('#selVezes button').forEach(function (b) { if (b.dataset.v === 'c:' + plano.ciclo) b.setAttribute('aria-pressed', 'true'); });
    var p = ps.filter(function (x) { return x.vezes === plano.vezes; })[0];
    var porTreino = p.preco / (p.vezes * 4.3);
    $('#cartaoPlano').textContent = nomeMod(plano.mod) + ' · ' + p.vezes + 'x por semana' + (plano.ciclo && plano.ciclo !== 'mensal' ? ' · ' + plano.ciclo : '');
    $('#cartaoTreino').textContent = '≈ ' + reais(Math.round(porTreino)) + ' por treino';
    $('#cartaoAno').textContent = agora().ano;
    var fatos = ['Primeira aula é experimental, antes de fechar plano'];
    if (D.avulsa) { var eco = D.avulsa * p.vezes * 4.3 - p.preco; if (eco >= 1) fatos.push('Sai cerca de ' + reais(Math.round(eco)) + ' mais barato por mês que pagar avulsa (' + reais(D.avulsa) + ')'); }
    var nt = D.turmas.filter(function (t) { return t.mod === plano.mod; }).length;
    fatos.push(nt + ' turmas de ' + nomeMod(plano.mod).toLowerCase() + ' na semana para encaixar o horário');
    $('#planosFatos').innerHTML = fatos.map(function (f) { return '<li><svg><use href="#i-check"/></svg>' + esc(f) + '</li>'; }).join('');
    var alvo = p.preco, de = precoAtual, el = $('#cartaoPreco'); precoAtual = alvo;
    if (animar && !reduz) {
      cartao.classList.remove('virando'); void cartao.offsetWidth; cartao.classList.add('virando');
      var t0 = performance.now(); (function conta(t) { var k = Math.min(1, (t - t0) / 700); el.textContent = Math.round(de + (alvo - de) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(conta); })(t0);
    } else el.textContent = alvo;
  }
  desenharPlano(false);
  cartao.addEventListener('animationend', function () { cartao.classList.remove('virando'); });
  var cena = $('#cartaoCena');
  if (!reduz && window.matchMedia('(hover: hover)').matches) {
    cena.addEventListener('pointermove', function (e) {
      var r = cena.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      cartao.style.setProperty('--ry', ((x - .5) * 28) + 'deg'); cartao.style.setProperty('--rx', ((.5 - y) * 22) + 'deg');
      cartao.style.setProperty('--mx', (x * 100) + '%'); cartao.style.setProperty('--my', (y * 100) + '%');
    });
    cena.addEventListener('pointerleave', function () { ['--rx', '--ry', '--mx', '--my'].forEach(function (v) { cartao.style.removeProperty(v); }); });
  }
  if (temGsap) gsap.from(cena, { y: 80, rotate: -6, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.planos', start: 'top 70%' } });

  /* ---------- 6. Galeria: zoom que abre em mosaico ---------- */
  var g9 = (V.galeria9 || D.galeria).slice(0, 9);
  $('#galeriaGrade').innerHTML = g9.map(function (n) { return '<figure><img src="' + foto(n) + '" alt="" loading="lazy" decoding="async"></figure>'; }).join('');
  if (temGsap && g9.length === 9) {
    var grade = $('#galeriaGrade'), figs = $$('figure', grade);
    var tl = gsap.timeline({ scrollTrigger: { trigger: '#galeria', start: 'top top', end: '+=140%', pin: '.galeria-palco', scrub: .6, invalidateOnRefresh: true } });
    tl.fromTo(grade, { scale: function () { var c = figs[4].getBoundingClientRect(), gr = grade.getBoundingClientRect(); return Math.max(window.innerWidth / (c.width || gr.width / 3), window.innerHeight / (c.height || gr.height / 3)) * 1.04; } }, { scale: 1, ease: 'power2.inOut', duration: 1 }, 0);
    figs.forEach(function (f, i) { if (i !== 4) tl.fromTo(f, { y: (i % 2 ? 60 : -60) }, { y: 0, ease: 'power2.out', duration: 1 }, 0); });
    tl.fromTo('.galeria-legenda', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .3 }, .75);
  }

  /* ---------- 7. Ingressos ---------- */
  var ing = $('#ingressos');
  ing.innerHTML = (D.destaques || []).map(function (d, i) {
    return '<article class="ingresso" style="--r:' + (i % 2 ? 1.2 : -1.2) + 'deg" data-revelar><figure><img src="' + esc(d.foto) + '" alt="" loading="lazy"></figure>' +
      '<div class="ingresso-corpo"><span class="ingresso-num">Nº ' + String(i + 1).padStart(3, '0') + ' · ' + esc(D.nome.toUpperCase()) + '</span><h3>' + esc(d.titulo) + '</h3><p>' + esc(d.texto) + '</p><div class="ingresso-barra"></div></div></article>';
  }).join('');
  (function () { // arrastar com o mouse
    var x0 = 0, s0 = 0, ativo = false, moveu = false;
    ing.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; ativo = true; moveu = false; x0 = e.clientX; s0 = ing.scrollLeft; ing.classList.add('arrastando'); });
    window.addEventListener('pointermove', function (e) { if (!ativo) return; var dx = e.clientX - x0; if (Math.abs(dx) > 4) moveu = true; ing.scrollLeft = s0 - dx; });
    window.addEventListener('pointerup', function () { ativo = false; ing.classList.remove('arrastando'); });
    ing.addEventListener('click', function (e) { if (moveu) e.preventDefault(); }, true);
  })();

  /* ---------- 8. Dúvidas em conversa ---------- */
  var lugar = (D.textos && D.textos.lugar) || 'areia';
  var qa = [];
  if (D.niveis.iniciante) qa.push(['Nunca joguei. Tem turma pra mim?', 'Tem sim! As turmas de iniciante começam do zero, no seu ritmo. ' + D.turmas.filter(function (t) { return t.nivel === 'iniciante'; }).length + ' horários por semana.']);
  qa.push(['Quanto custa?', MODS.map(function (k) { return nomeMod(k) + ' a partir de ' + reais(Math.min.apply(null, D.modalidades[k].planos.map(function (p) { return p.preco; }))) + ' por mês'; }).join('. ') + '.']);
  if (D.niveis.kids && D.turmas.some(function (t) { return t.nivel === 'kids'; })) qa.push(['Tem aula pra criança?', 'Tem turma kids (' + ((D.niveis.kids.desc || '').toLowerCase()) + '). Os horários aparecem no dia a dia lá em cima.']);
  if (D.avulsa) qa.push(['Dá pra fazer uma aula só, sem plano?', 'Dá: a aula avulsa custa ' + reais(D.avulsa) + '. E a primeira é experimental.']);
  qa.push(['Preciso levar o quê?', 'Roupa leve, água e protetor. Na ' + lugar + ' é descalço 😉']);
  (D.perguntasExtras || []).forEach(function (p) { qa.push(p); });
  qa.push(['Como marco a experimental?', 'Logo aqui embaixo: escolhe o dia e o horário que a mensagem sai pronta.']);
  qa = qa.slice(0, 6);
  var conversa = $('#conversa'), conversou = false;
  function hora() { var a = agora(); return String(Math.floor(a.min / 60)).padStart(2, '0') + ':' + String(a.min % 60).padStart(2, '0'); }
  function msg(txt, quem) { var m = document.createElement('div'); m.className = 'msg ' + quem; m.innerHTML = esc(txt) + '<small>' + hora() + '</small>'; conversa.appendChild(m); requestAnimationFrame(function () { m.classList.add('ver'); }); return m; }
  function conversar() {
    if (conversou) return; conversou = true;
    if (reduz) { qa.forEach(function (p) { msg(p[0], 'eu'); msg(p[1], 'eles'); }); return; }
    var i = 0;
    (function prox() {
      if (i >= qa.length) { $('#digitando').textContent = 'online'; return; }
      var p = qa[i++]; msg(p[0], 'eu');
      setTimeout(function () {
        $('#digitando').textContent = 'digitando…';
        var d = document.createElement('div'); d.className = 'digitando'; d.innerHTML = '<i></i><i></i><i></i>'; conversa.appendChild(d);
        setTimeout(function () { d.remove(); msg(p[1], 'eles'); $('#digitando').textContent = 'online'; setTimeout(prox, 700); }, 1000);
      }, 450);
    })();
  }
  new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { conversar(); o.disconnect(); } }, { threshold: .35 }).observe($('.celular'));

  /* ---------- 9. Reserva ---------- */
  var res = { dia: null, turma: null, mod: null };
  function proximosDias() {
    var ag = agora(), base = new Date(ag.iso + 'T12:00:00Z'), out = [];
    for (var n = 0; n < 14; n++) {
      var d = new Date(base); d.setUTCDate(d.getUTCDate() + n);
      var sem = d.getUTCDay(), ts = turmasDoDia(sem).filter(function (t) { return (n > 0 || emMin(t.hora) > ag.min) && (!res.mod || t.mod === res.mod); });
      out.push({ n: n, sem: sem, dia: d.getUTCDate(), mes: d.getUTCMonth() + 1, turmas: ts });
    }
    return out;
  }
  function desenharDias() {
    var ds = proximosDias();
    if (!res.dia || !ds.some(function (d) { return d.n === res.dia.n && d.turmas.length; })) res.dia = ds.filter(function (d) { return d.turmas.length; })[0] || null;
    $('#dias').innerHTML = ds.map(function (d) {
      var sel = res.dia && res.dia.n === d.n;
      return '<button class="dia-btn" role="tab" type="button" data-n="' + d.n + '" aria-selected="' + sel + '"' + (d.turmas.length ? '' : ' disabled') + '><small>' + (d.n === 0 ? 'hoje' : d.n === 1 ? 'amanhã' : DIA3[d.sem]) + '</small><b>' + d.dia + '</b><i>' + (d.turmas.length ? d.turmas.length + (d.turmas.length > 1 ? ' turmas' : ' turma') : '—') + '</i></button>';
    }).join('');
    $$('.dia-btn').forEach(function (b) { b.addEventListener('click', function () { res.dia = ds[+b.dataset.n]; res.turma = null; desenharDias(); }); });
    desenharHorarios();
  }
  function desenharHorarios() {
    var h = $('#horarios');
    if (!res.dia) { h.innerHTML = '<p class="horarios-vazio">Sem turma nos próximos dias.</p>'; atualizarPrevia(); return; }
    if (!res.turma || res.dia.turmas.indexOf(res.turma) < 0) res.turma = res.dia.turmas[0];
    h.innerHTML = res.dia.turmas.map(function (t, i) {
      return '<button class="hbtn" type="button" data-i="' + i + '" aria-pressed="' + (t === res.turma) + '"><b>' + t.hora + '</b><span>' + esc(curtoMod(t.mod)) + ' · ' + esc(nomeNivel(t.nivel)) + '</span><small>' + esc(prof(t) || (D.niveis[t.nivel] || {}).desc || '') + '</small></button>';
    }).join('');
    $$('.hbtn').forEach(function (b) { b.addEventListener('click', function () { res.turma = res.dia.turmas[+b.dataset.i]; desenharHorarios(); }); });
    atualizarPrevia();
  }
  function mensagem() {
    if (!res.dia || !res.turma) return '';
    var nome = $('#rNome').value.trim(), t = res.turma, d = res.dia;
    var quando = (d.n === 0 ? 'hoje' : d.n === 1 ? 'amanhã' : DIA[d.sem]) + ' (' + String(d.dia).padStart(2, '0') + '/' + String(d.mes).padStart(2, '0') + ')';
    return 'Oi! ' + (nome ? 'Sou ' + nome + ' e quero' : 'Quero') + ' agendar uma aula experimental de ' + nomeMod(t.mod).toLowerCase() + ' (' + nomeNivel(t.nivel).toLowerCase() + ') ' + quando + ', às ' + t.hora + '. Pode ser?';
  }
  function atualizarPrevia() { $('#rPrevia').textContent = mensagem() || 'Escolha um dia e um horário.'; }
  $('#rNome').addEventListener('input', atualizarPrevia);
  $('#rEnviar').addEventListener('click', function () { var m = mensagem(); if (!m) return; if (!$('#rNome').value.trim()) { $('#rNome').focus(); avisar('Escreva seu nome para a mensagem sair completa.'); return; } enviar(m); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-mod]'), t = e.target.closest('[data-turma]');
    if (a) { res.mod = a.dataset.mod; res.dia = null; desenharDias(); }
    if (t) {
      res.mod = null; var turma = D.turmas[+t.dataset.turma], ds = proximosDias();
      var d = ds.filter(function (x) { return x.turmas.indexOf(turma) > -1; })[0];
      if (d) { res.dia = d; res.turma = turma; desenharDias(); res.turma = turma; desenharHorarios(); }
    }
  });
  desenharDias();

  /* ---------- 10. Final ---------- */
  var e = D.endereco || {};
  $('#finalEnd').textContent = [e.linha1, e.linha2].filter(Boolean).join(' · ');
  $('#finalInsta').href = 'https://www.instagram.com/' + D.instagram + '/';
  $('#finalInstaTxt').textContent = '@' + D.instagram;
  if (temGsap) ScrollTrigger.create({ trigger: '#final', start: 'top 85%', end: 'top 25%', scrub: true, onUpdate: function (s) { $('#finalMarca').style.setProperty('--p', (s.progress * 100) + '%'); } });
  else $('#finalMarca').style.setProperty('--p', '100%');

  /* ---------- Revelações e contadores ---------- */
  $$('.cabeca, .reserva, .celular').forEach(function (x) { x.setAttribute('data-revelar', ''); });
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return;
      x.target.classList.add('visto'); io.unobserve(x.target);
      $$('[data-contar]', x.target).forEach(function (c) {
        var fim = +c.dataset.contar, t0 = performance.now();
        if (reduz) { c.textContent = fim; return; }
        (function conta(t) { var k = Math.min(1, (t - t0) / 1200); c.textContent = Math.round(fim * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(conta); })(t0);
      });
    });
  }, { threshold: .18 });
  $$('[data-revelar]').forEach(function (x) { io.observe(x); });

  if (temGsap) window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
