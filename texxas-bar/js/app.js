/* =========================================================
   TEXXAS BAR · portal
   Tudo sai de window.TX (js/dados.js). Horário sempre de Brasília.
   ========================================================= */
(function () {
  'use strict';
  const D = window.TX;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- datas (sempre no fuso de Brasília) ---------- */
  const data = s => new Date(s + ':00-03:00');
  const agora = () => new Date();
  const fmt = (d, o) => new Intl.DateTimeFormat('pt-BR', Object.assign({ timeZone: 'America/Sao_Paulo' }, o)).format(d);
  const diaSemana = d => fmt(d, { weekday: 'long' }).replace('-feira', '');
  const diaMes = d => fmt(d, { day: 'numeric' });
  const mesCurto = d => fmt(d, { month: 'short' }).replace('.', '');
  const mesLongo = d => fmt(d, { month: 'long' });
  const hora = d => { const h = fmt(d, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }); return h.endsWith(':00') ? h.slice(0, 2).replace(/^0/, '') + 'h' : h.replace(':', 'h'); };
  const chave = d => fmt(d, { year: 'numeric', month: '2-digit', day: '2-digit' }).split('/').reverse().join('-');
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const quando = d => {
    const hoje = chave(agora()), amanha = chave(new Date(Date.now() + 864e5));
    const k = chave(d);
    if (k === hoje) return 'Hoje';
    if (k === amanha) return 'Amanhã, ' + diaSemana(d);
    return cap(diaSemana(d)) + ', ' + diaMes(d) + ' de ' + mesLongo(d);
  };
  // data fixa para mensagens (quem lê depois não sabe o que era "amanhã")
  const dataFixa = d => cap(diaSemana(d)) + ', ' + fmt(d, { day: '2-digit', month: '2-digit' });
  const reais = v => v === 0 ? 'Grátis' : v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: v % 1 ? 2 : 0 });
  const reais2 = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const wa = (num, msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  const waLivre = msg => `https://wa.me/?text=${encodeURIComponent(msg)}`;

  /* ---------- eventos ---------- */
  // Agenda vinda da API da Sympla (scripts/atualizar-agenda.mjs), se existir: junta pelo id
  if (window.TX_SYMPLA && Array.isArray(window.TX_SYMPLA.eventos)) {
    const titulo = s => s.toLowerCase().replace(/(^|\s|\()(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/\b(E|Do|Da|De|Dos|Das)\b/g, w => w.toLowerCase()).replace(/\bDj\b/g, 'DJ');
    const DIAS = /^(segunda|terça|quarta|quinta|sexta|sábado|domingo)(-feira)?\s*[-:]?\s*/i;
    window.TX_SYMPLA.eventos.forEach(s => {
      const ja = D.eventos.find(e => e.id === s.id);
      if (ja) { Object.assign(ja, { inicio: s.inicio, fim: s.fim, url: s.url || ja.url }); return; }
      const partes = s.titulo.split('|').map(p => p.trim()).filter(p => !/^texxas bar$/i.test(p));
      if (partes[0] && DIAS.test(partes[0])) { partes[0] = partes[0].replace(DIAS, ''); if (!partes[0]) partes.shift(); }
      const [atracao = s.titulo, tema = '', ...resto] = partes.flatMap((p, i) => i === 0 ? p.split(/\s+-\s+/) : [p]);
      D.eventos.push({
        id: s.id, inicio: s.inicio, fim: s.fim, url: s.url, flyer: s.imagem, couvert: s.couvert,
        atracao: titulo(atracao), tema: titulo(tema), lineup: [titulo(atracao)].concat(resto.join(' - ').split(/\s+[-+]\s+|\s+e\s+/i).filter(Boolean).map(titulo)),
        lotes: [],
      });
    });
  }
  const EV = D.eventos.map(e => Object.assign({}, e, { ini: data(e.inicio), fimD: data(e.fim) })).sort((a, b) => a.ini - b.ini);
  const vindo = () => EV.filter(e => e.fimD > agora());
  const gratis = e => e.lotes.find(l => l.preco === 0 && l.status === 'aberto' && !l.aniversario);
  const loteAni = e => e.lotes.find(l => l.aniversario);
  const pagos = e => e.lotes.filter(l => l.preco > 0 && !l.lounge);
  const aPartir = e => { const ab = pagos(e).filter(l => l.status === 'aberto'); return ab.length ? Math.min(...ab.map(l => l.preco)) : null; };
  const rolando = e => e.ini <= agora() && agora() < e.fimD;

  /* ---------- aviso rápido ---------- */
  let tT;
  function avisar(t) { const el = $('#toast'); el.textContent = t; el.classList.add('ver'); clearTimeout(tT); tT = setTimeout(() => el.classList.remove('ver'), 3000); }
  function copiar(t, msg) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => avisar(msg), () => avisar(msg)); }

  /* =========================================================
     O LETREIRO ACENDE (o único momento coreografado da página)
     ========================================================= */
  function acender() {
    const b = document.body;
    if (reduz) { b.classList.add('aceso'); return; }
    b.classList.add('acendendo');
    setTimeout(() => { b.classList.add('aceso'); b.classList.remove('acendendo'); b.classList.add('zumbido'); }, 1650);
  }

  /* =========================================================
     STATUS DA CASA + PRÓXIMO SHOW
     ========================================================= */
  function status() {
    const el = $('#status'), tx = $('#statusTexto');
    const agoraEv = EV.find(rolando);
    el.className = 'status';
    if (agoraEv) { el.classList.add('aberto'); tx.textContent = `Rolando agora: ${agoraEv.atracao}, até as ${hora(agoraEv.fimD)}`; return; }
    const prox = vindo()[0];
    if (!prox) { tx.textContent = 'Agenda nova em breve. Fique de olho no Instagram.'; return; }
    if (chave(prox.ini) === chave(agora())) { el.classList.add('hoje'); tx.textContent = `Hoje tem ${prox.atracao}, a partir das ${hora(prox.ini)}`; return; }
    tx.textContent = `Fechado agora. Abre ${quando(prox.ini).toLowerCase().replace(/^amanhã, /, 'amanhã, ')} às ${hora(prox.ini)}`;
  }

  function contagemCurta(alvo) {
    let ms = alvo - agora();
    if (ms <= 0) return 'começou';
    const d = Math.floor(ms / 864e5); ms -= d * 864e5;
    const h = Math.floor(ms / 36e5); ms -= h * 36e5;
    const m = Math.floor(ms / 6e4);
    return 'começa em ' + (d ? d + 'd ' : '') + String(h).padStart(2, '0') + 'h ' + String(m).padStart(2, '0') + 'min';
  }

  function canhoto(e, comAcoes) {
    const g = gratis(e), ap = aPartir(e), ani = loteAni(e);
    const selos = [];
    if (e.reveillon) selos.push(`<span class="selo selo-ouro">Réveillon</span>`);
    else if (e.destaque) selos.push(`<span class="selo selo-neon">${esc(e.destaque)}</span>`);
    if (g) selos.push(`<span class="selo">${ic('ticket')}Grátis até ${g.ate.replace(':00', 'h')}</span>`);
    if (ani) selos.push(`<span class="selo">${ic('bolo')}Aniversariante ${ani.preco ? reais(ani.preco) : 'grátis'}</span>`);
    if (pagos(e).some(l => l.status === 'esgotado') && pagos(e).some(l => l.status === 'aberto')) selos.push(`<span class="selo selo-brasa">1º lote esgotado</span>`);
    const preco = g ? `<span>Entrada</span><strong class="gratis">Grátis até ${g.ate.replace(':00', 'h')}</strong>`
      : ap != null ? `<span>Ingresso a partir de</span><strong>${reais(ap)}</strong>`
      : !e.lotes.length ? `<span>Ingressos</span><strong>Na Sympla</strong>` : `<span>Ingressos</span><strong>Esgotados</strong>`;
    return `
      <div class="canhoto-dia"><b>${diaMes(e.ini)}</b><span><strong>${cap(diaSemana(e.ini))}</strong><em>${mesCurto(e.ini)}, ${hora(e.ini)}</em></span></div>
      <h3 class="canhoto-atracao">${esc(e.atracao)}</h3>
      <p class="canhoto-tema">${esc(e.tema)}</p>
      <p class="canhoto-lineup">${esc(e.lineup.join(', '))}</p>
      <div class="selos">${selos.join('')}</div>
      <div class="canhoto-preco">${preco}</div>
      ${comAcoes ? `<div class="canhoto-acoes">
        <a class="btn btn-cobre" href="${e.url}" target="_blank" rel="noopener">${ic('ticket')}${g ? 'Pegar ingresso grátis' : 'Comprar ingresso'}</a>
        <button class="btn btn-linha" type="button" data-detalhe="${e.id}">Ver detalhes</button></div>` : ''}`;
  }

  function proximo() {
    const e = EV.find(rolando) || vindo()[0];
    const el = $('#proximo');
    if (!e) { el.hidden = true; return; }
    el.innerHTML = `
      <p class="proximo-rotulo">${rolando(e) ? 'Rolando agora' : 'Próximo show'} <span class="contagem-mini" id="contaProx">${rolando(e) ? '' : contagemCurta(e.ini)}</span></p>
      <div class="ingresso">
        <div class="ingresso-flyer"><img src="${e.flyer}" alt="Flyer: ${esc(e.atracao)}" width="1280" height="670" fetchpriority="high"></div>
        <div class="ingresso-canhoto">${canhoto(e, true)}</div>
      </div>`;
    setInterval(() => { const c = $('#contaProx'); if (c && !rolando(e)) c.textContent = contagemCurta(e.ini); }, 30000);
  }

  /* =========================================================
     AGENDA
     ========================================================= */
  let filtro = 'tudo';
  // até a segunda-feira 6h que vem (a noite de domingo termina na madrugada de segunda)
  function fimDeSemana(e) {
    const hoje = data(chave(agora()) + 'T06:00');
    const dow = new Date(chave(agora()) + 'T12:00').getDay();
    const ate = new Date(hoje.getTime() + (((8 - dow) % 7) || 7) * 864e5);
    return e.ini < ate;
  }
  function agenda() {
    const lista = vindo().filter(e => filtro === 'tudo' || (filtro === 'gratis' && gratis(e)) || (filtro === 'aniversario' && loteAni(e)) || (filtro === 'semana' && fimDeSemana(e)));
    const el = $('#ingressos');
    if (!lista.length) { el.innerHTML = '<p class="vazio">Nenhum show com esse filtro por enquanto. Veja a agenda completa.</p>'; return; }
    let mesAtual = '';
    el.innerHTML = lista.map(e => {
      const m = mesLongo(e.ini);
      const cab = m !== mesAtual ? `<h3 class="mes">${cap(m)}</h3>` : '';
      mesAtual = m;
      return cab + `<button class="ingresso" type="button" data-detalhe="${e.id}" aria-label="${esc(e.atracao)}, ${quando(e.ini)}. Ver detalhes">
        <span class="ingresso-flyer"><img src="${e.flyer}" alt="" width="1280" height="670" loading="lazy"></span>
        <span class="ingresso-canhoto">${canhoto(e, false)}</span></button>`;
    }).join('');
    // o corte do picote no celular fica na altura exata do flyer
    picote();
  }
  function picote() {
    $$('.ingresso').forEach(t => { const f = $('.ingresso-flyer', t); if (f) t.style.setProperty('--flyer-h', f.offsetHeight + 'px'); });
  }
  addEventListener('resize', picote);
  $('#filtros').addEventListener('click', ev => {
    const b = ev.target.closest('[data-filtro]'); if (!b) return;
    filtro = b.dataset.filtro;
    $$('#filtros .chip').forEach(c => { const on = c === b; c.classList.toggle('ativo', on); c.setAttribute('aria-pressed', on); });
    agenda();
  });

  /* ---------- folha de detalhes ---------- */
  function ics(e) {
    const z = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Texxas Bar//PT', 'BEGIN:VEVENT', `UID:${e.id}@texxasbar`, `DTSTAMP:${z(new Date())}`,
      `DTSTART:${z(e.ini)}`, `DTEND:${z(e.fimD)}`, `SUMMARY:Texxas Bar: ${e.atracao}`, `LOCATION:${D.endereco.linha1}, ${D.endereco.linha2}`,
      `DESCRIPTION:${e.lineup.join(', ')}. Ingressos: ${e.url}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(txt);
  }
  function lotesHTML(e) {
    const atual = pagos(e).find(l => l.status === 'aberto');
    return e.lotes.map(l => {
      const st = l.status === 'esgotado' ? 'Esgotado' : l.status === 'em-breve' ? 'Ainda não começou' : '';
      const info = [l.ate ? `Vale até ${l.ate.replace(':00', 'h')}` : '', l.taxa ? `+ ${reais2(l.taxa)} de taxa da Sympla` : '', st].filter(Boolean).join('. ');
      return `<li class="${l.status === 'esgotado' ? 'esgotado' : ''} ${l === atual || (l.preco === 0 && l.status === 'aberto') ? 'atual' : ''}">
        <span class="l-nome">${esc(cap(l.nome))}</span><span class="l-preco">${reais(l.preco)}</span>${info ? `<span class="l-info">${esc(info)}</span>` : ''}</li>`;
    }).join('');
  }
  function abrirEvento(id) {
    const e = EV.find(x => x.id === id); if (!e) return;
    const ani = loteAni(e);
    const msg = `Bora no Texxas? ${e.atracao}, ${dataFixa(e.ini).toLowerCase()} às ${hora(e.ini)}. ${gratis(e) ? 'Tem ingresso grátis até as 23h: ' : 'Ingresso: '}${e.url}`;
    $('#folhaCorpo').innerHTML = `
      <img class="folha-flyer" src="${e.flyer}" alt="Flyer: ${esc(e.atracao)}">
      <div class="folha-corpo">
        <p class="folha-quando">${quando(e.ini)}, das ${hora(e.ini)} às ${hora(e.fimD)}</p>
        <h2 id="folhaTitulo">${esc(e.atracao)}</h2>
        <p class="sutil">${esc(e.tema)}. Com ${esc(e.lineup.join(', '))}.</p>
        <ul class="lotes">${lotesHTML(e)}</ul>
        ${e.promos ? `<p class="promo-noite"><span>Promoções até 23h</span>${e.promos.map(p => `<span class="promo-item">${esc(p.item)} <b>${reais2(p.preco)}</b></span>`).join('')}</p>` : ''}
        <div class="folha-acoes">
          <a class="btn btn-cobre" href="${e.url}" target="_blank" rel="noopener">${ic('ticket')}${gratis(e) ? 'Pegar ingresso na Sympla' : 'Comprar na Sympla'}</a>
          <a class="btn btn-linha" href="${waLivre(msg)}" target="_blank" rel="noopener">${ic('whats')}Chamar a galera</a>
          <a class="btn btn-linha" href="${ics(e)}" download="texxas-${e.id}.ics">${ic('cal')}Pôr na agenda</a>
          ${ani ? `<button class="btn btn-linha" type="button" data-ani="${e.id}">${ic('bolo')}Fazer aniversário nessa noite</button>` : ''}
        </div>
        <p class="folha-nota">Proibida a entrada de menores de 18 anos.${e.couvert ? ' A casa cobra couvert artístico.' : ''} Lotes e preços da Sympla em 26/11; a página da Sympla tem o valor atualizado.</p>
      </div>`;
    const f = $('#folha'); f.showModal(); document.body.classList.add('travado');
  }
  function fecharFolha() { const f = $('#folha'); if (f.open) f.close(); }
  $('#folha').addEventListener('close', () => document.body.classList.remove('travado'));
  $('#folha').addEventListener('click', ev => {
    if (ev.target.closest('[data-fechar]') || ev.target === ev.currentTarget) fecharFolha();
    const a = ev.target.closest('[data-ani]');
    if (a) { fecharFolha(); $('#aniEvento').value = a.dataset.ani; aniLote(); location.hash = '#aniversario'; }
  });
  document.addEventListener('click', ev => { const b = ev.target.closest('[data-detalhe]'); if (b) abrirEvento(b.dataset.detalhe); });

  /* =========================================================
     A NOITE
     ========================================================= */
  function noite() {
    const hNow = Number(fmt(agora(), { hour: '2-digit', hourCycle: 'h23' }));
    const ev = EV.find(rolando);
    let atual = -1;
    if (ev) { atual = hNow >= 20 && hNow < 22 ? 0 : hNow < 23 && hNow >= 22 ? 1 : hNow === 23 ? 2 : hNow < 4 ? 3 : 4; }
    $('#linhaNoite').innerHTML = D.noite.map((n, k) => `<li class="${k === atual ? 'agora' : ''}"><span class="ln-hora${/\d/.test(n.h) ? '' : ' ln-texto'}">${esc(n.h.replace(':00', 'h').replace(':', 'h').replace(/^0/, ''))}</span><span class="ln-ponto"></span><span class="ln-t">${esc(n.t)}</span><span class="ln-d">${esc(n.d)}</span></li>`).join('');
    const p = EV.find(e => e.promos);
    if (p) $('#promoNoite').innerHTML = `<span>Promoções até 23h</span>${p.promos.map(x => `<span class="promo-item">${esc(x.item)} <b>${reais2(x.preco)}</b></span>`).join('')}<small>Valores do flyer do ${esc(p.atracao)} (${diaMes(p.ini)}/${fmt(p.ini, { month: '2-digit' })}). Cada noite pode ter promoções diferentes.</small>`;
    else $('#promoNoite').hidden = true;
  }

  /* =========================================================
     ANIVERSÁRIO
     ========================================================= */
  const EV_ANI = () => vindo().filter(loteAni);
  function aniOpcoes() {
    $('#aniEvento').innerHTML = EV_ANI().map(e => `<option value="${e.id}">${quando(e.ini)}: ${esc(e.atracao)}</option>`).join('');
    aniLote();
  }
  function aniLote() {
    const e = EV.find(x => x.id === $('#aniEvento').value); if (!e) return;
    const l = loteAni(e);
    $('#aniLote').innerHTML = `Ingresso de aniversariante + garrafa: <b>${l.preco ? reais(l.preco) : 'grátis'}</b>${l.ate ? `, válido até ${l.ate.replace(':', 'h').replace('h00', 'h')}` : ''}${l.taxa ? ` (+ ${reais2(l.taxa)} de taxa)` : ''}.`;
    $('#aniSympla').href = e.url;
    aniValida();
  }
  function aniValida() {
    const e = EV.find(x => x.id === $('#aniEvento').value), v = $('#aniForm').data.value, av = $('#aniAviso');
    if (!e || !v) { av.hidden = true; return; }
    // "aniversariante da semana": de segunda a domingo da semana do evento
    const ev = new Date(chave(e.ini) + 'T12:00');
    const seg = new Date(ev); seg.setDate(ev.getDate() - ((ev.getDay() + 6) % 7));
    const dom = new Date(seg); dom.setDate(seg.getDate() + 6);
    const [, mm, dd] = v.split('-').map(Number);
    const niver = new Date(ev.getFullYear(), mm - 1, dd, 12);
    const ok = niver >= seg && niver <= dom;
    av.hidden = ok;
    if (!ok) av.textContent = `O benefício é para quem faz aniversário na semana do evento (de ${seg.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} a ${dom.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}). Confirme com a casa.`;
  }
  const nomesLista = () => $('#aniLista').value.split(/\n|,/).map(s => s.trim().replace(/\s+/g, ' ')).filter(Boolean).filter((n, i, a) => a.findIndex(x => x.toLowerCase() === n.toLowerCase()) === i);
  function aniPrev() {
    const n = nomesLista();
    $('#aniPrev').innerHTML = n.length ? `<div class="lp-cab"><span>Lista para a portaria</span><span>${n.length} convidado${n.length > 1 ? 's' : ''}</span></div><ol>${n.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : '';
  }
  $('#aniEvento').addEventListener('change', aniLote);
  $('#aniForm').data.addEventListener('change', aniValida);
  $('#aniLista').addEventListener('input', aniPrev);
  $('#aniForm').addEventListener('submit', ev => {
    ev.preventDefault();
    const f = new FormData(ev.target), e = EV.find(x => x.id === f.get('evento')), n = nomesLista();
    const [y, m, d] = String(f.get('data')).split('-');
    const msg = `Oi, Texxas! Quero fazer meu aniversário aí.\n\nNoite: ${quando(e.ini)} (${e.atracao})\nAniversariante: ${f.get('nome')}\nData de nascimento: ${d}/${m}\n\nLista de convidados (${n.length}):\n${n.map((x, i) => `${i + 1}. ${x}`).join('\n') || '(ainda vou mandar)'}\n\nPode confirmar os benefícios?`;
    window.open(wa(D.whatsapp, msg), '_blank', 'noopener');
  });

  /* =========================================================
     LOUNGES
     ========================================================= */
  let loungeSel = null;
  function lounges() {
    $('#plantaPinos').innerHTML = D.lounges.map(l => `
      <g class="pino" tabindex="0" role="button" data-lounge="${l.id}" aria-label="${esc(l.nome)}, até ${l.pessoas} pessoas" transform="translate(${l.x} ${l.y})">
        <circle r="5.6"/><text y="1">${l.id}</text><text class="pino-cap" y="9.6">${l.pessoas} pessoas</text></g>`).join('');
    $('#loungeEvento').innerHTML = vindo().map(e => `<option value="${e.id}">${quando(e.ini)}: ${esc(e.atracao)}</option>`).join('');
    $('#loungeEvento').addEventListener('change', loungeRev);
    loungeRev();
  }
  function escolherLounge(id) {
    loungeSel = D.lounges.find(l => l.id === id);
    $$('.pino').forEach(p => p.classList.toggle('ativo', p.dataset.lounge === id));
    $('#loungeEscolhido').innerHTML = `<strong>${esc(loungeSel.nome)}</strong><span>Até ${loungeSel.pessoas} pessoas</span>`;
    $('#loungeForm').pessoas.value = loungeSel.pessoas;
  }
  $('#planta').addEventListener('click', ev => { const p = ev.target.closest('[data-lounge]'); if (p) escolherLounge(p.dataset.lounge); });
  $('#planta').addEventListener('keydown', ev => { const p = ev.target.closest('[data-lounge]'); if (p && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); escolherLounge(p.dataset.lounge); } });
  function loungeRev() {
    const e = EV.find(x => x.id === $('#loungeEvento').value), box = $('#loungeReveillon');
    const l = e && e.lotes.find(x => x.lounge);
    box.hidden = !l;
    if (l) box.innerHTML = `Nessa noite o lounge é vendido na Sympla: ${esc(l.nome)}, ${reais2(l.preco)} + ${reais2(l.taxa)} de taxa. <a href="${e.url}" target="_blank" rel="noopener">Ver na Sympla</a>.`;
  }
  $('#loungeForm').addEventListener('submit', ev => {
    ev.preventDefault();
    if (!loungeSel) { avisar('Escolha um lounge no mapa'); $('#planta').scrollIntoView({ block: 'center' }); return; }
    const f = new FormData(ev.target), e = EV.find(x => x.id === f.get('evento'));
    const msg = `Oi! Quero reservar um lounge no Texxas.\n\nNoite: ${quando(e.ini)} (${e.atracao})\nEspaço: ${loungeSel.nome}\nPessoas: ${f.get('pessoas')}\nOcasião: ${f.get('ocasiao')}\nNome: ${f.get('nome')}\n\nQual o valor e como faço para garantir?`;
    window.open(wa(D.whatsappLounge, msg), '_blank', 'noopener');
  });

  /* =========================================================
     RÉVEILLON: contagem + cartão que cresce ao rolar
     ========================================================= */
  function reveillon() {
    const R = D.reveillon, e = EV.find(x => x.id === R.eventoId);
    if (!e) { $('#reveillon').hidden = true; return; }
    $('#revBarH').textContent = R.openBar.horario; $('#revFoodH').textContent = R.openFood.horario;
    $('#revBar').innerHTML = R.openBar.itens.map(i => `<li>${esc(i)}</li>`).join('');
    $('#revFood').innerHTML = R.openFood.itens.map(i => `<li>${esc(i)}</li>`).join('');
    $('#revExtras').innerHTML = R.extras.concat(['Show com ' + e.lineup.join(' e ').replace(' e Atração', ' e atração')]).map(i => `<li>${esc(i)}</li>`).join('');
    $('#revLotes').innerHTML = lotesHTML(e);
    $('#revSympla').href = e.url;
    const tick = () => {
      let ms = e.ini - agora();
      if (ms < 0) ms = 0;
      const p = [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];
      $('#contagem').innerHTML = ['dias', 'horas', 'min', 'seg'].map((r, k) => `<div><b>${String(p[k]).padStart(2, '0')}</b><span>${r}</span></div>`).join('');
    };
    tick(); setInterval(tick, 1000);
    if (reduz) return;
    // mecânica da skill /rolagem-zoom: mede no resize, só conta no scroll
    const palco = $('.rev-palco'), cartao = $('#revCartao');
    let ini = 0, fim = 1, alvo = 0, atual = 0, rodando = false;
    const medir = () => { const top = palco.getBoundingClientRect().top + scrollY; ini = top - innerHeight * .9; fim = top + palco.offsetHeight * .45 - innerHeight * .5; };
    const passo = () => {
      atual += (alvo - atual) * 0.14;
      cartao.style.setProperty('--rev-escala', (0.62 + 0.38 * atual).toFixed(4));
      cartao.style.setProperty('--rev-rot', (-4 + 4 * atual).toFixed(3) + 'deg');
      if (Math.abs(alvo - atual) > 0.001) requestAnimationFrame(passo); else rodando = false;
    };
    const rolar = () => { alvo = Math.min(1, Math.max(0, (scrollY - ini) / (fim - ini))); if (!rodando) { rodando = true; requestAnimationFrame(passo); } };
    medir(); rolar();
    addEventListener('resize', () => { medir(); rolar(); });
    addEventListener('scroll', rolar, { passive: true });
  }

  /* =========================================================
     CARDÁPIO + RACHA DO COMBO
     ========================================================= */
  function cardapio() {
    const abas = $('#cardAbas');
    abas.innerHTML = D.cardapio.map((c, k) => `<button class="aba" role="tab" id="aba${k}" aria-selected="${k === 0}" aria-controls="cardMenu" data-cat="${k}">${esc(c.cat)}</button>`).join('');
    const mostrar = k => {
      const c = D.cardapio[k];
      $$('.aba', abas).forEach((b, i) => b.setAttribute('aria-selected', i === k));
      $('#cardMenu').setAttribute('aria-labelledby', 'aba' + k);
      $('#cardMenu').innerHTML = `<div class="m-cab"><h3>${esc(c.cat)}</h3><span>${c.real ? 'Preços reais, do flyer de 29/11' : 'Itens de exemplo'}</span></div>
        <ul class="${c.real ? 'm-real' : ''}">${c.itens.map(i => `<li><span class="m-nome">${esc(i.n)}${i.d ? `<small>${esc(i.d)}</small>` : ''}</span><span class="m-pontos"></span><span class="m-preco">${reais2(i.p)}</span></li>`).join('')}</ul>`;
    };
    abas.addEventListener('click', ev => { const b = ev.target.closest('[data-cat]'); if (b) mostrar(Number(b.dataset.cat)); });
    abas.addEventListener('keydown', ev => {
      const atual = $$('.aba', abas).findIndex(b => b.getAttribute('aria-selected') === 'true');
      const n = ev.key === 'ArrowRight' ? atual + 1 : ev.key === 'ArrowLeft' ? atual - 1 : null;
      if (n == null) return;
      const k = (n + D.cardapio.length) % D.cardapio.length; mostrar(k); $('#aba' + k).focus();
    });
    mostrar(0);
    // racha
    const combos = D.cardapio.flatMap(c => c.itens.filter(i => i.combo).map(i => Object.assign({ real: c.real }, i)));
    let pessoas = 4;
    $('#rachaCombo').innerHTML = combos.map((c, k) => `<option value="${k}">${esc(c.n)}, ${reais2(c.p)}${c.real ? '' : ' (exemplo)'}</option>`).join('');
    const calc = () => {
      const c = combos[Number($('#rachaCombo').value)];
      $('#rachaPessoas').textContent = pessoas;
      $('#rachaValor').textContent = reais2(Math.ceil(c.p / pessoas * 100) / 100);
    };
    $('#rachaCombo').addEventListener('change', calc);
    $('#rachaMenos').addEventListener('click', () => { pessoas = Math.max(2, pessoas - 1); calc(); });
    $('#rachaMais').addEventListener('click', () => { pessoas = Math.min(20, pessoas + 1); calc(); });
    $('#rachaMandar').addEventListener('click', () => {
      const c = combos[Number($('#rachaCombo').value)];
      window.open(waLivre(`Racha do combo no Texxas: ${c.n} (${reais2(c.p)}) dividido por ${pessoas} dá ${$('#rachaValor').textContent} pra cada. Bora?`), '_blank', 'noopener');
    });
    calc();
  }

  /* =========================================================
     ANTES DE IR, COMO CHEGAR, CASA, PERGUNTAS
     ========================================================= */
  function info() {
    $('#regras').innerHTML = D.regras.map(r => `<div><dt>${esc(r.t)}</dt><dd>${esc(r.d)}</dd></div>`).join('');
    const end = `${D.endereco.linha1}, ${D.endereco.linha2}`;
    $('#endTexto').textContent = end;
    const nomes = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
    const f = D.funcionamento;
    $('#horaTexto').textContent = `Abre ${f.dias.map(d => nomes[d]).join(', ').replace(/, ([^,]*)$/, ' e $1')}, das ${f.abre.replace(':00', 'h')} às ${f.fecha.replace(':00', 'h').replace(/^0/, '')}. Noites extras aparecem na agenda.`;
    const q = encodeURIComponent(D.endereco.busca);
    $('#lnkMaps').href = `https://www.google.com/maps/search/?api=1&query=${q}`;
    $('#lnkWaze').href = `https://waze.com/ul?q=${q}&navigate=yes`;
    $('#lnkUber').href = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${q}`;
    $('#copiarEnd').addEventListener('click', () => copiar(`${end}, CEP ${D.endereco.cep}`, 'Endereço copiado'));
    $('#carregarMapa').addEventListener('click', () => { $('#mapa').innerHTML = `<iframe title="Mapa do Texxas Bar" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${q}&output=embed"></iframe>`; });
    $('#rodEnd').textContent = end;
    const msgCasa = 'Oi, Texxas! Vim pelo site e queria uma informação.';
    $('#rodWhats').href = $('#barraWhats').href = wa(D.whatsapp, msgCasa);
    $('#galeria').innerHTML = D.galeria.map(g => `<figure><img src="${g.src}" alt="${esc(g.alt)}" loading="lazy"></figure>`).join('');
    $('#depos').innerHTML = D.depoimentos.map(d => `<blockquote>${esc(d.t)}</blockquote>`).join('') + `<figcaption>Avaliações públicas no Google, nota 4,2 em 1.435 avaliações</figcaption>`;
    $('#faq').innerHTML = D.perguntas.map(p => `<details><summary>${esc(p.p)}</summary><p>${esc(p.r)}</p></details>`).join('');
    const anos = Math.floor((agora() - new Date(D.numeros.fundacao + '-05-16T12:00')) / (365.25 * 864e5));
    $('#anosCasa').textContent = anos + ' anos';
  }

  /* ---------- menu ativo conforme a rolagem ---------- */
  function menuAtivo() {
    const links = $$('.topo-nav a');
    const obs = new IntersectionObserver(ents => ents.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.classList.toggle('ativo', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(a => { const s = $(a.getAttribute('href')); if (s) obs.observe(s); });
  }

  /* ---------- liga tudo ---------- */
  status(); setInterval(status, 60000);
  proximo(); agenda(); noite(); aniOpcoes(); lounges(); reveillon(); cardapio(); info(); menuAtivo();
  addEventListener('load', picote);
  requestAnimationFrame(() => setTimeout(acender, 250));
})();
