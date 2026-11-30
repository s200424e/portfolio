/* =========================================================
   LANDING DE ARENA · MODELO 4 ("Primeira aula")
   A página é a jornada do aluno novo: convite → escolha da turma → o que levar →
   como é a aula → quem te recebe → plano depois da aula.
   Lê o MESMO js/dados.js dos modelos 1, 2 e 3. Opcionais só deste modelo em DADOS.v4:
     v4: { titulo, fotos: [2], reservaHoras, levar: [[emoji, título, texto]], roteiro: [{min, titulo, texto, foto}],
           medos: [[medo, resposta]], bios: { idProfessor: "texto" }, duvidas: [[pergunta, resposta]] }
   ========================================================= */
(function () {
  'use strict';
  var D = window.DADOS, V = D.v4 || {};
  var raiz = document.documentElement;
  raiz.classList.add('js');
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var todos = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function foto(n) { return 'img/' + (n.indexOf('/') > -1 ? n : 'feed/' + n) + '.webp'; }
  function reais(v) { return 'R$ ' + (Math.round(v) === v ? v : v.toFixed(2).replace('.', ',')); }
  function lista(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : (a[0] || ''); }
  function grifo(t) { return esc(t).replace(/\*(.+?)\*/g, '<em>$1</em>'); }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ler(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }

  todos('[data-nome]').forEach(function (e) { e.textContent = D.nome; });
  var LUGAR = (D.textos && D.textos.lugar) || 'areia';
  todos('[data-lugar]').forEach(function (e) { e.textContent = LUGAR; });

  /* ---------- Tempo e turmas ---------- */
  var DIA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'], DIA3 = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  function agora() {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { iso: p.year + '-' + p.month + '-' + p.day, dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: (parseInt(p.hour, 10) % 24) * 60 + parseInt(p.minute, 10) };
  }
  function emMin(h) { var p = h.split(':'); return +p[0] * 60 + +p[1]; }
  var DUR = D.duracaoTurmaMin || 60, MODS = Object.keys(D.modalidades);
  function nomeMod(k) { return (D.modalidades[k] || {}).nome || k; }
  function nomeNivel(k) { return (D.niveis[k] || {}).nome || k; }
  function profDe(t) { return (D.professores || []).filter(function (x) { return x.id === t.prof; })[0]; }
  function doDia(d) { return D.turmas.filter(function (t) { return t.dias.indexOf(d) > -1; }).sort(function (a, b) { return emMin(a.hora) - emMin(b.hora); }); }
  function diasTexto(ds) { var o = [1, 2, 3, 4, 5, 6, 0].filter(function (d) { return ds.indexOf(d) > -1; }); return lista(o.map(function (d) { return DIA3[d]; })); }
  // Próximas ocorrências (até n dias): [{t, n, sem, dia, mes, ano}]
  function proximas(filtro, dias) {
    var ag = agora(), base = new Date(ag.iso + 'T12:00:00Z'), out = [];
    for (var n = 0; n < (dias || 7); n++) {
      var d = new Date(base); d.setUTCDate(d.getUTCDate() + n); var sem = d.getUTCDay();
      doDia(sem).forEach(function (t) { if ((n > 0 || emMin(t.hora) > ag.min + 30) && (!filtro || filtro(t))) out.push({ t: t, n: n, sem: sem, dia: d.getUTCDate(), mes: d.getUTCMonth() + 1, ano: d.getUTCFullYear() }); });
    }
    return out;
  }
  function dataCurta(o) { return String(o.dia).padStart(2, '0') + '/' + String(o.mes).padStart(2, '0'); }
  function quando(o) { return (o.n === 0 ? 'hoje' : o.n === 1 ? 'amanhã' : DIA3[o.sem]) + ', ' + dataCurta(o); }
  function quandoLongo(o) { return (o.n === 0 ? 'hoje' : o.n === 1 ? 'amanhã' : DIA[o.sem]) + ' (' + dataCurta(o) + ') às ' + o.t.hora; }

  /* ---------- Contato ---------- */
  var avisoT;
  function avisar(txt) { var a = $('#aviso'); a.textContent = txt; a.classList.add('mostra'); clearTimeout(avisoT); avisoT = setTimeout(function () { a.classList.remove('mostra'); }, 3800); }
  function enviar(msg) {
    if (D.demo) { avisar('Demonstração: numa arena de verdade, isso abre o WhatsApp com a mensagem pronta.'); return; }
    if (D.whatsapp) window.open('https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    else { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(msg); avisar('Mensagem copiada. Cole no Direct da ' + D.nome + '.'); window.open('https://ig.me/m/' + D.instagram, '_blank', 'noopener'); }
  }
  if (D.demo) document.addEventListener('click', function (e) { if (e.target.closest('a[href*="instagram.com"]')) { e.preventDefault(); avisar('Demonstração: aqui abriria o Instagram da arena.'); } }, true);

  /* ---------- 1. Convite ---------- */
  var fotos = V.fotos || [(D.galeria || [])[5] || 'dupla-sorrindo', (D.galeria || [])[13] || 'pes-areia'];
  $('#h1').innerHTML = grifo(V.titulo || 'Sua primeira aula *começa aqui.*');
  var modsNomes = MODS.map(function (k) { return nomeMod(k).toLowerCase(); });
  $('#lead').textContent = 'Escolha a turma de ' + lista(modsNomes) + ', veja o que levar, como é a aula e quem vai te receber. Nunca jogou? Melhor ainda: é por aqui que todo mundo começa.';
  [['#foto1', '#leg1', fotos[0], 'a primeira de muitas'], ['#foto2', '#leg2', fotos[1], 'pé na ' + LUGAR]].forEach(function (x) { var i = $(x[0]); i.src = foto(x[2]); i.alt = x[3]; $(x[1]).textContent = x[3]; });
  requestAnimationFrame(function () { $('.hero-palco').classList.add('carregado'); });
  // inclinação do convite seguindo o mouse (só no computador; o cursor não muda)
  var ing = $('#ingresso');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduz) {
    $('.hero-palco').addEventListener('pointermove', function (e) { var r = ing.getBoundingClientRect(); ing.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg'); ing.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 12 + 'deg'); });
    $('.hero-palco').addEventListener('pointerleave', function () { ing.style.setProperty('--ry', '0deg'); ing.style.setProperty('--rx', '0deg'); });
  }

  /* ---------- Medos ---------- */
  var MEDOS = V.medos || [['Nunca joguei', 'Tem turma de iniciante. É lá que todo mundo começa.'], ['Vou passar vergonha', 'O professor ajusta o treino. Ninguém fica de fora do jogo.'], ['Não sei o que levar', 'A lista está aqui embaixo. Spoiler: quase nada.']];
  $('#medos').innerHTML = MEDOS.map(function (m) { return '<div class="medo"><s>“' + esc(m[0]) + '”</s><b>' + esc(m[1]) + '</b></div>'; }).join('');

  /* ---------- 2. Escolha (preenche o convite) ---------- */
  var E = { mod: MODS.length === 1 ? MODS[0] : null, nivel: null, oc: null, nome: '' };
  var EXP = (D.experiencia || [{ emoji: '🌱', rotulo: 'Nunca joguei', nivel: 'iniciante' }]).slice();
  var temKids = D.turmas.some(function (t) { return t.nivel === 'kids'; });
  if (temKids) EXP.push({ emoji: '🧒', rotulo: 'É pra uma criança', nivel: 'kids' });
  function chip(alvo, itens, atual, fn) {
    alvo.innerHTML = itens.map(function (i, n) { return '<button type="button" class="chip" data-n="' + n + '" aria-pressed="' + (i.v === atual) + '">' + (i.emo ? '<span aria-hidden="true">' + i.emo + '</span>' : '') + esc(i.t) + (i.s ? ' <small>' + esc(i.s) + '</small>' : '') + '</button>'; }).join('');
    todos('.chip', alvo).forEach(function (b) { b.addEventListener('click', function () { fn(itens[+b.dataset.n].v); }); });
  }
  function desenharEscolha() {
    if (MODS.length > 1) chip($('#cMod'), MODS.map(function (k) { var m = D.modalidades[k]; return { emo: m.emoji, t: m.nome, v: k }; }), E.mod, function (v) { E.mod = v; E.oc = null; if (E.nivel === 'kids' && !D.turmas.some(function (t) { return t.mod === v && t.nivel === 'kids'; })) E.nivel = null; desenharEscolha(); });
    else $('#campoMod').hidden = true;
    var niveis = EXP.filter(function (x) { return x.nivel !== 'kids' || !E.mod || D.turmas.some(function (t) { return t.mod === E.mod && t.nivel === 'kids'; }); });
    chip($('#cNivel'), niveis.map(function (x) { return { emo: x.emoji, t: x.chip || x.rotulo, v: x.nivel }; }), E.nivel, function (v) { E.nivel = v; E.oc = null; desenharEscolha(); });
    var alvo = $('#cHora');
    if (!E.mod || !E.nivel) { alvo.innerHTML = '<p class="vazio">' + (E.mod ? 'Escolha como você está no jogo.' : 'Escolha a modalidade e o nível.') + '</p>'; }
    else {
      var os = proximas(function (t) { return t.mod === E.mod && t.nivel === E.nivel; }, 8), aviso = '';
      if (!os.length) { os = proximas(function (t) { return t.mod === E.mod; }, 8); aviso = '<p class="vazio" style="grid-column:1/-1">Sem turma desse nível nos próximos dias. Estes são os horários de ' + esc(nomeMod(E.mod).toLowerCase()) + ':</p>'; }
      OCS = os.slice(0, 8);
      alvo.innerHTML = aviso + OCS.map(function (o, i) { var p = profDe(o.t); return '<button type="button" class="hora" data-i="' + i + '" aria-pressed="' + (E.oc === o) + '"><b>' + o.t.hora + '</b><span>' + esc(quando(o)) + '</span><span>' + esc(nomeNivel(o.t.nivel)) + (p ? ' · ' + esc(p.nome) : '') + '</span></button>'; }).join('');
      todos('.hora', alvo).forEach(function (b) { b.addEventListener('click', function () { E.oc = OCS[+b.dataset.i]; desenharEscolha(); }); });
    }
    atualizarConvite();
  }
  var OCS = [];
  function marcar(id, txt, pendente) { var el = $(id); if (el.textContent !== txt) { el.textContent = txt; el.classList.remove('novo'); void el.offsetWidth; if (!pendente) el.classList.add('novo'); } el.classList.toggle('pendente', !!pendente); }
  function mensagemAula() {
    var o = E.oc; if (!o) return '';
    var p = profDe(o.t);
    return 'Oi! ' + (E.nome ? 'Sou ' + E.nome + ' e quero' : 'Quero') + ' fazer a aula experimental de ' + nomeMod(o.t.mod).toLowerCase() + ' na turma ' + nomeNivel(o.t.nivel).toLowerCase() + ', ' + quandoLongo(o) + (p ? ', com o prof. ' + p.nome : '') + '. Pode confirmar?';
  }
  function atualizarConvite() {
    var o = E.oc, p = o && profDe(o.t);
    var nomeEl = $('#ingNome'); nomeEl.textContent = E.nome || 'Seu nome aqui'; nomeEl.classList.toggle('vazio', !E.nome);
    marcar('#ingMod', E.mod ? nomeMod(E.mod) : 'a escolher', !E.mod);
    marcar('#ingNivel', o ? nomeNivel(o.t.nivel) : E.nivel ? nomeNivel(E.nivel) : 'a escolher', !E.nivel);
    marcar('#ingQuando', o ? quando(o) + ' · ' + o.t.hora : 'a escolher', !o);
    marcar('#ingProf', p ? 'Prof. ' + p.nome : 'o professor da turma', !p);
    $('#ingN').textContent = o ? String((o.dia * 37 + o.mes * 11 + emMin(o.t.hora)) % 1000).padStart(3, '0') : '001';
    ing.classList.toggle('completo', !!(o && E.nome));
    $('#previa').textContent = mensagemAula() || 'Escolha a turma e o horário para a mensagem ficar pronta.';
    $('#lembrar').disabled = !o;
    // professor da turma escolhida ganha destaque
    todos('.prof').forEach(function (c) { var sua = !!(p && c.dataset.id === p.id); c.classList.toggle('destaque', sua); var s = $('.prof-sua', c); if (s) s.hidden = !sua; });
    if (E.mod && E.mod !== P.mod) { P.mod = E.mod; P.vezes = null; desenharPlanos(); } else atualizarPlano();
  }
  $('#nome').addEventListener('input', function () { E.nome = this.value.trim().split(/\s+/)[0] ? this.value.trim() : ''; atualizarConvite(); });
  $('#enviar').addEventListener('click', function () {
    if (!E.oc) { avisar('Escolha a turma e o horário primeiro.'); $('#cHora').scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'center' }); return; }
    if (!E.nome) { $('#nome').focus(); avisar('Escreva seu nome para o convite sair completo.'); return; }
    enviar(mensagemAula());
  });

  // .ics com lembrete 1 dia antes e 2 horas antes (horário de Brasília, UTC−3)
  $('#lembrar').addEventListener('click', function () {
    var o = E.oc; if (!o) return;
    var h = o.t.hora.split(':'), ini = new Date(Date.UTC(o.ano, o.mes - 1, o.dia, +h[0] + 3, +h[1])), fim = new Date(ini.getTime() + DUR * 60000);
    var f = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); };
    var levarTxt = LEVAR.map(function (x) { return x[1]; }).join(', ');
    var end = [D.endereco && D.endereco.linha1, D.endereco && D.endereco.linha2].filter(Boolean).join(' · ');
    var linhas = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + D.nome + '//Aula experimental//PT', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:' + f(ini) + '-' + (D.instagram || 'arena') + '@aula', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(ini), 'DTEND:' + f(fim),
      'SUMMARY:Aula experimental de ' + nomeMod(o.t.mod).toLowerCase() + ' · ' + D.nome, 'LOCATION:' + end,
      'DESCRIPTION:Turma ' + nomeNivel(o.t.nivel).toLowerCase() + (profDe(o.t) ? ' com o prof. ' + profDe(o.t).nome : '') + '. Leve: ' + levarTxt + '.',
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Amanhã tem aula experimental na ' + D.nome, 'END:VALARM',
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Daqui a 2 horas: aula experimental na ' + D.nome, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'];
    var url = URL.createObjectURL(new Blob([linhas.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
    var a = document.createElement('a'); a.href = url; a.download = 'aula-experimental.ics'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    avisar('Pronto: abra o arquivo para salvar a aula no seu calendário.');
  });

  /* ---------- 3. O que levar ---------- */
  var LEVAR = V.levar || [['🩳', 'Roupa leve', 'Bermuda, top ou camiseta.'], ['💧', 'Garrafa d’água', 'Pra hidratar no intervalo.'], ['🧴', 'Protetor solar', 'O rosto agradece.'], ['⏰', 'Chegar 10 min antes', 'Dá tempo de conhecer a turma.']];
  var CHAVE = (D.instagram || 'arena') + '-v4-levar', feitos = ler(CHAVE) || [];
  $('#levar').innerHTML = LEVAR.map(function (x, i) { return '<li class="item" role="checkbox" tabindex="0" data-i="' + i + '" aria-checked="' + (feitos.indexOf(i) > -1) + '"><span class="emo" aria-hidden="true">' + x[0] + '</span><span><b>' + esc(x[1]) + '</b><span>' + esc(x[2] || '') + '</span></span><span class="marca"><svg><use href="#i-check"/></svg></span></li>'; }).join('');
  function medirLevar() {
    var n = todos('.item[aria-checked="true"]').length;
    $('#levarN').textContent = n + '/' + LEVAR.length; $('#levarBarra').style.width = (n / LEVAR.length * 100) + '%';
    $('.levar-medidor').classList.toggle('ok', n === LEVAR.length);
    if (n === LEVAR.length) $('.levar-medidor span').textContent = 'Pronto pra ' + LUGAR + '! 🙌'; else $('.levar-medidor span').innerHTML = 'Pronto pra <span data-lugar>' + esc(LUGAR) + '</span>';
  }
  todos('.item').forEach(function (it) {
    function alterna() { var on = it.getAttribute('aria-checked') !== 'true'; it.setAttribute('aria-checked', on); var i = +it.dataset.i; feitos = feitos.filter(function (x) { return x !== i; }); if (on) feitos.push(i); guardar(CHAVE, feitos); medirLevar(); }
    it.addEventListener('click', alterna);
    it.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); alterna(); } });
  });
  medirLevar();

  /* ---------- 4. Na aula (relógio de 60 minutos) ---------- */
  var FOTOS_AULA = ['turma-praia', 'dominio', 'salto-rede', 'resenha'];
  var ROT = (V.roteiro || [{ min: 0, titulo: 'Aquecimento', texto: 'Corrida leve e bola pra soltar.' }, { min: 15, titulo: 'Fundamento', texto: 'O gesto, em dupla, no seu ritmo.' }, { min: 35, titulo: 'Jogo', texto: 'Rede e placar pra todo mundo.' }, { min: 50, titulo: 'Resenha', texto: 'Alongamento e conversa.' }]);
  $('#roteiro').innerHTML = ROT.map(function (r, i) { return '<li class="passo" data-min="' + r.min + '"><span class="passo-min">' + r.min + '’</span><h3>' + esc(r.titulo) + '</h3><p>' + esc(r.texto) + '</p><img src="' + foto(r.foto || FOTOS_AULA[i % FOTOS_AULA.length]) + '" alt="" loading="lazy"></li>'; }).join('');
  var passos = todos('.passo'), relFeito = $('#relFeito'), CIRC = 2 * Math.PI * 52;
  function relogio() {
    var meio = innerHeight * 0.55, ativo = 0, prim = passos[0].getBoundingClientRect(), ult = passos[passos.length - 1].getBoundingClientRect();
    passos.forEach(function (p, i) { if (p.getBoundingClientRect().top < meio) ativo = i; });
    var k = Math.max(0, Math.min(1, (meio - prim.top) / Math.max(1, ult.top + ult.height * 0.6 - prim.top)));
    var min = Math.round(k * DUR);
    $('#relMin').textContent = min + '’';
    $('#relTxt').textContent = ROT[ativo].titulo.toLowerCase();
    relFeito.style.strokeDashoffset = CIRC * (1 - k);
    $('#relogio').style.setProperty('--k', k);
    passos.forEach(function (p, i) { p.classList.toggle('ativo', i === ativo); });
  }

  /* ---------- 5. Professores ---------- */
  var profs = (D.professores || []).filter(function (p) { return D.turmas.some(function (t) { return t.prof === p.id; }); });
  $('#profs').innerHTML = profs.map(function (p) {
    var ts = D.turmas.filter(function (t) { return t.prof === p.id; });
    var mods = []; ts.forEach(function (t) { if (mods.indexOf(t.mod) < 0) mods.push(t.mod); });
    var nivs = []; ts.forEach(function (t) { if (nivs.indexOf(t.nivel) < 0) nivs.push(t.nivel); });
    var dias = []; ts.forEach(function (t) { t.dias.forEach(function (d) { if (dias.indexOf(d) < 0) dias.push(d); }); });
    var bio = (V.bios || {})[p.id] || ('Professor de ' + lista(mods.map(function (m) { return nomeMod(m).toLowerCase(); })) + ' na ' + D.nome + '.');
    return '<article class="prof" data-id="' + esc(p.id) + '"><span class="prof-ava" aria-hidden="true">' + esc(p.nome.charAt(0)) + '</span><div><h3>' + esc(p.nome) + '<span class="prof-sua" hidden>sua aula</span></h3><p>' + esc(bio) + '</p><div class="prof-tags">' +
      mods.map(function (m) { return '<span>' + esc(nomeMod(m)) + '</span>'; }).join('') + nivs.map(function (n) { return '<span>' + esc(nomeNivel(n)) + '</span>'; }).join('') + '<span>' + esc(diasTexto(dias)) + '</span></div></div></article>';
  }).join('');

  /* ---------- 6. Depois: plano e vaga ---------- */
  var P = { mod: E.mod || MODS[0], vezes: null };
  var semanasMes = 4.33;
  if (V.reservaHoras) $('#depoisSub').textContent = 'Saiu da aula querendo mais? Escolha o plano e a sua vaga na turma fica guardada por ' + V.reservaHoras + ' horas.';
  else $('#depoisSub').textContent = 'Saiu da aula querendo mais? Escolha o plano e garanta a vaga na sua turma.';
  function desenharPlanos() {
    if (MODS.length > 1) chip($('#dMod'), MODS.map(function (k) { var m = D.modalidades[k]; return { emo: m.emoji, t: m.nome, v: k }; }), P.mod, function (v) { P.mod = v; P.vezes = null; desenharPlanos(); });
    else $('#dMod').hidden = true;
    var ps = (D.modalidades[P.mod].planos || []).slice().sort(function (a, b) { return a.vezes - b.vezes; });
    var porTreino = ps.map(function (p) { return p.preco / (p.vezes * semanasMes); }), melhor = porTreino.indexOf(Math.min.apply(null, porTreino));
    if (P.vezes == null && ps.length) P.vezes = ps[Math.min(1, ps.length - 1)].vezes;
    $('#planos').innerHTML = ps.map(function (p, i) {
      return '<button type="button" class="plano" data-v="' + p.vezes + '" aria-pressed="' + (p.vezes === P.vezes) + '">' + (ps.length > 1 && i === melhor ? '<span class="plano-selo">menor preço por treino</span>' : '') +
        '<span class="plano-vezes">' + p.vezes + 'x por semana</span><span class="plano-preco">' + reais(p.preco) + '<small>/mês</small></span><span class="plano-treino">≈ ' + reais(Math.round(porTreino[i])) + ' por treino' + (D.avulsa ? ' · avulsa ' + reais(D.avulsa) : '') + '</span></button>';
    }).join('');
    todos('.plano').forEach(function (b) { b.addEventListener('click', function () { P.vezes = +b.dataset.v; desenharPlanos(); }); });
    atualizarPlano();
  }
  function mensagemPlano() {
    var p = (D.modalidades[P.mod].planos || []).filter(function (x) { return x.vezes === P.vezes; })[0]; if (!p) return '';
    var o = E.oc && E.oc.t.mod === P.mod ? E.oc : null;
    return 'Oi! ' + (E.nome ? 'Sou ' + E.nome + ', fiz' : 'Fiz') + ' a aula experimental de ' + nomeMod(P.mod).toLowerCase() + (o ? ' na turma ' + nomeNivel(o.t.nivel).toLowerCase() + ' (' + diasTexto(o.t.dias) + ' às ' + o.t.hora + ')' : '') + ' e quero fechar o plano de ' + p.vezes + 'x por semana (' + reais(p.preco) + '/mês). Ainda tem vaga?';
  }
  function atualizarPlano() { var m = mensagemPlano(); $('#previaPlano').textContent = m; }
  var acao = $('.depois-acao');
  if (V.reservaHoras) { var vg = document.createElement('p'); vg.className = 'vaga'; vg.innerHTML = '<b>' + V.reservaHoras + 'h</b> sua vaga fica guardada depois da experimental'; acao.insertBefore(vg, acao.firstChild); }
  $('#fechar').addEventListener('click', function () { enviar(mensagemPlano()); });
  if (D.avulsa) $('#avulsa').textContent = 'Ainda em dúvida? Mais uma aula avulsa (' + reais(D.avulsa) + ')';
  else $('#avulsa').hidden = true;
  $('#avulsa').addEventListener('click', function () { enviar('Oi! ' + (E.nome ? 'Sou ' + E.nome + ', fiz' : 'Fiz') + ' a aula experimental de ' + nomeMod(P.mod).toLowerCase() + ' e queria fazer mais uma aula avulsa antes de fechar o plano. Qual o próximo horário?'); });
  desenharPlanos();
  desenharEscolha();

  /* ---------- Fita, chegar, dúvidas, rodapé ---------- */
  var gal = (D.galeria || []).slice(0, 10);
  $('#fita').innerHTML = gal.concat(gal).map(function (g) { return '<img src="' + foto(g) + '" alt="" loading="lazy">'; }).join('');
  var en = D.endereco || {};
  $('#chegarEnd').textContent = en.linha1 || D.nome;
  $('#chegarSub').textContent = (en.linha2 ? en.linha2 + '. ' : '') + 'Chegue 10 minutos antes: o professor te apresenta pra turma.';
  $('#mapaLink').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(en.busca || D.nome);
  $('.chegar-card').style.setProperty('--foto-chegar', 'url(' + foto(V.fotoChegar || 'extra/refletor') + ')');
  $('#rodapeEnd').textContent = [en.linha1, en.linha2].filter(Boolean).join(' · ');
  var ri = $('#rodapeInsta'); ri.href = 'https://instagram.com/' + D.instagram; ri.textContent = '@' + D.instagram;

  var inic = D.turmas.filter(function (t) { return t.nivel === 'iniciante'; });
  var menor = Math.min.apply(null, MODS.map(function (k) { return Math.min.apply(null, (D.modalidades[k].planos || [{ preco: Infinity }]).map(function (p) { return p.preco; })); }));
  var FAQ = [];
  if (inic.length) FAQ.push(['Preciso saber jogar?', 'Não. A turma de iniciante é pra quem está começando do zero: ' + lista(inic.map(function (t) { return nomeMod(t.mod).toLowerCase() + ' ' + diasTexto(t.dias) + ' às ' + t.hora; })) + '.']);
  if (isFinite(menor)) FAQ.push(['Quanto custa depois da experimental?', 'Os planos começam em ' + reais(menor) + ' por mês' + (D.avulsa ? ', e a aula avulsa sai ' + reais(D.avulsa) : '') + '. Lá em cima, na etapa 5, dá pra ver quanto sai cada treino.']);
  if (temKids) { var k = D.turmas.filter(function (t) { return t.nivel === 'kids'; })[0]; FAQ.push(['Tem turma pra criança?', 'Tem: turma kids' + ((D.niveis.kids || {}).desc ? ' (' + D.niveis.kids.desc.toLowerCase() + ')' : '') + ', ' + diasTexto(k.dias) + ' às ' + k.hora + '.']); }
  FAQ.push(['E se eu não puder no dia marcado?', 'Sem problema. Responda na mesma conversa do WhatsApp e escolha outro horário.']);
  FAQ.push(['O que acontece depois da aula?', 'O professor te indica a turma do seu nível. Se gostar, é só escolher o plano' + (V.reservaHoras ? ': a vaga fica guardada por ' + V.reservaHoras + ' horas.' : '.')]);
  FAQ = FAQ.concat(V.duvidas || []);
  $('#faq').innerHTML = FAQ.map(function (q, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('');

  /* ---------- Trilha que se desenha com a rolagem ---------- */
  var jornada = $('#jornada'), svg = $('#trilha'), pFundo = $('#trilhaFundo'), pFeita = $('#trilhaFeita'), bola = $('#bola'), TOT = 0, X0 = 32;
  var etapas = todos('.etapa');
  function montarTrilha() {
    var H = jornada.offsetHeight, larg = innerWidth >= 1000 ? 110 : 64; X0 = larg / 2 + (innerWidth >= 1000 ? 4 : -6);
    svg.setAttribute('viewBox', '0 0 ' + larg + ' ' + H); svg.setAttribute('width', larg); svg.setAttribute('height', H);
    var d = 'M' + X0 + ' 40', amp = innerWidth >= 1000 ? 22 : 10;
    for (var y = 40; y <= H; y += 30) d += ' L' + (X0 + Math.sin(y / 140) * amp).toFixed(1) + ' ' + y;
    pFundo.setAttribute('d', d); pFeita.setAttribute('d', d);
    TOT = pFeita.getTotalLength(); pFeita.style.strokeDasharray = TOT; rolar();
  }
  var pedido = false;
  function rolar() {
    pedido = false;
    var r = jornada.getBoundingClientRect(), k = Math.max(0, Math.min(1, (innerHeight * 0.55 - r.top) / r.height));
    if (TOT) { pFeita.style.strokeDashoffset = TOT * (1 - k); var pt = pFeita.getPointAtLength(TOT * k); bola.style.transform = 'translate(' + pt.x + 'px,' + pt.y + 'px) rotate(' + (k * 2400) + 'deg)'; }
    etapas.forEach(function (e) { e.classList.toggle('passou', e.getBoundingClientRect().top < innerHeight * 0.55); });
    relogio();
  }
  addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(rolar); } }, { passive: true });
  addEventListener('resize', function () { clearTimeout(montarTrilha.t); montarTrilha.t = setTimeout(montarTrilha, 150); });
  addEventListener('load', montarTrilha);
  montarTrilha();

  /* ---------- Revelar ---------- */
  todos('.etapa, .medos, .duvidas, .chegar-card').forEach(function (x) { if (!x.classList.contains('medos')) x.setAttribute('data-revelar', ''); });
  if ('IntersectionObserver' in window && !reduz) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    todos('[data-revelar], .medos').forEach(function (x) { io.observe(x); });
  } else todos('[data-revelar], .medos').forEach(function (x) { x.classList.add('visto'); });
})();
