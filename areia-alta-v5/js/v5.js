/* =========================================================
   LANDING DE ARENA · MODELO 5 ("Clube de sócios")
   Contra a mensalidade atrasada: o aluno monta o plano, escolhe o dia do vencimento,
   vê o mês dele, paga no Pix da própria página, manda o comprovante e salva o lembrete mensal.
   Lê o MESMO js/dados.js dos outros modelos. Opcionais só deste modelo em DADOS.v5:
     v5: { titulo, fotos: [3], diasVencimento: [5,10,15,20], pix: { chave, nome, cidade },
           atraso: "texto", pausa: "texto", beneficios: [[emoji, título, texto]], duvidas: [[p, r]] }
   ========================================================= */
(function () {
  'use strict';
  var D = window.DADOS, V = D.v5 || {};
  var raiz = document.documentElement;
  raiz.classList.add('js');
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var todos = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function foto(n) { return 'img/' + (n.indexOf('/') > -1 ? n : 'feed/' + n) + '.webp'; }
  function reais(v) { return 'R$ ' + Math.round(v).toLocaleString('pt-BR'); }
  function lista(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : (a[0] || ''); }
  function grifo(t) { return esc(t).replace(/\*(.+?)\*/g, '<em>$1</em>'); }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ler(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function contar(el, fim, fmt) {
    var de = el._v || 0; el._v = fim;
    if (reduz) { el.textContent = fmt(fim); return; }
    var t0 = performance.now();
    (function passo(t) { var k = Math.min(1, (t - t0) / 700); el.textContent = fmt(de + (fim - de) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(passo); })(t0);
  }
  todos('[data-nome]').forEach(function (e) { e.textContent = D.nome; });

  /* ---------- Tempo ---------- */
  var DIA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'], DIA3 = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  var MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function hoje() {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { a: +p.year, m: +p.month, d: +p.day };
  }
  function diasNoMes(a, m) { return new Date(Date.UTC(a, m, 0)).getUTCDate(); }
  function semanaDe(a, m, d) { return new Date(Date.UTC(a, m - 1, d)).getUTCDay(); }
  // Próximo vencimento a partir de hoje (o próprio dia conta como "vence hoje")
  function proximoVenc(dia) {
    var h = hoje(), a = h.a, m = h.m;
    if (h.d > Math.min(dia, diasNoMes(a, m))) { m++; if (m > 12) { m = 1; a++; } }
    var d = Math.min(dia, diasNoMes(a, m));
    var falta = Math.round((Date.UTC(a, m - 1, d) - Date.UTC(h.a, h.m - 1, h.d)) / 864e5);
    return { a: a, m: m, d: d, falta: falta };
  }
  function emMin(h) { var p = h.split(':'); return +p[0] * 60 + +p[1]; }
  var MODS = Object.keys(D.modalidades);
  function nomeMod(k) { return (D.modalidades[k] || {}).nome || k; }
  function nomeNivel(k) { return (D.niveis[k] || {}).nome || k; }
  function profNome(t) { var p = (D.professores || []).filter(function (x) { return x.id === t.prof; })[0]; return p ? p.nome : ''; }

  /* ---------- Contato ---------- */
  var avisoT;
  function avisar(txt) { var a = $('#aviso'); a.textContent = txt; a.classList.add('mostra'); clearTimeout(avisoT); avisoT = setTimeout(function () { a.classList.remove('mostra'); }, 3800); }
  function enviar(msg) {
    if (D.demo) { avisar('Demonstração: numa arena de verdade, isso abre o WhatsApp com a mensagem pronta.'); return; }
    if (D.whatsapp) window.open('https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    else { copiarTexto(msg); avisar('Mensagem copiada. Cole no Direct da ' + D.nome + '.'); window.open('https://ig.me/m/' + D.instagram, '_blank', 'noopener'); }
  }
  function copiarTexto(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    var x = document.createElement('textarea'); x.value = t; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); } catch (e) {} x.remove(); return Promise.resolve();
  }
  if (D.demo) document.addEventListener('click', function (e) { if (e.target.closest('a[href*="instagram.com"]')) { e.preventDefault(); avisar('Demonstração: aqui abriria o Instagram da arena.'); } }, true);

  /* ---------- Estado do plano (lembra no aparelho) ---------- */
  var CHAVE = (D.instagram || 'arena') + '-v5-plano';
  var DIAS = V.diasVencimento || [5, 10, 15, 20];
  var S = ler(CHAVE) || {};
  if (!D.modalidades[S.mod]) S.mod = MODS[0];
  if (DIAS.indexOf(S.dia) < 0) S.dia = DIAS[Math.min(1, DIAS.length - 1)];
  S.nome = S.nome || '';
  function planos() { return (D.modalidades[S.mod].planos || []).slice().sort(function (a, b) { return a.vezes - b.vezes; }); }
  function plano() { var ps = planos(); return ps.filter(function (p) { return p.vezes === S.vezes; })[0] || ps[Math.min(1, ps.length - 1)]; }
  if (!planos().some(function (p) { return p.vezes === S.vezes; })) S.vezes = plano().vezes;
  var SEMANAS = 4.33;

  /* ---------- 1. Hero ---------- */
  var fotos = V.fotos || ['turma-praia', 'rede-por-do-sol', 'dupla-sorrindo'];
  $('#heroFoto').src = foto(fotos[0]);
  $('#h1').innerHTML = grifo(V.titulo || 'Treine como *sócio.*');
  $('#lead').textContent = 'Escolha o plano, o dia do vencimento que cabe no seu mês e pague no Pix aqui mesmo. Sem cobrança no grupo, sem “esqueci”, com lembrete todo mês.';
  var palavras = ['Sócio em dia', 'Pix na hora', 'Vencimento que você escolhe', 'Lembrete todo mês', 'Reposição garantida'].concat(MODS.map(nomeMod));
  $('#letreiro').innerHTML = palavras.concat(palavras).map(function (p) { return '<span>' + esc(p) + ' ✦</span>'; }).join('');

  // cartão: inclina com o mouse (computador) e com a rolagem (celular); o brilho gira junto
  var cartao = $('#cartao'), palco = $('.hero-cartao');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduz) {
    palco.addEventListener('pointermove', function (e) { var r = palco.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; cartao.style.setProperty('--ry', (x * 34) + 'deg'); cartao.style.setProperty('--rx', (-y * 26) + 'deg'); cartao.style.setProperty('--brilho', (x * 220) + 'deg'); });
    palco.addEventListener('pointerleave', function () { cartao.style.setProperty('--ry', '-18deg'); cartao.style.setProperty('--rx', '12deg'); });
  }

  /* ---------- 2. Monte seu plano ---------- */
  function seg(alvo, itens, atual, fn) {
    alvo.innerHTML = itens.map(function (i, n) { return '<button type="button" data-n="' + n + '" aria-pressed="' + (i.v === atual) + '">' + i.t + '</button>'; }).join('');
    todos('button', alvo).forEach(function (b) { b.addEventListener('click', function () { fn(itens[+b.dataset.n].v); }); });
  }
  function desenharCampos() {
    if (MODS.length > 1) seg($('#sMod'), MODS.map(function (k) { var m = D.modalidades[k]; return { t: (m.emoji ? m.emoji + ' ' : '') + esc(m.nome), v: k }; }), S.mod, function (v) { S.mod = v; S.vezes = null; S.vezes = plano().vezes; atualizar(true); });
    else $('#campoMod').hidden = true;
    seg($('#sVezes'), planos().map(function (p) { return { t: p.vezes + 'x', v: p.vezes }; }), S.vezes, function (v) { S.vezes = v; atualizar(true); });
    $('#sDia').innerHTML = DIAS.map(function (d) { return '<button type="button" class="dia-b" data-d="' + d + '" aria-pressed="' + (d === S.dia) + '"><small>dia</small><b>' + d + '</b></button>'; }).join('');
    todos('.dia-b').forEach(function (b) { b.addEventListener('click', function () { S.dia = +b.dataset.d; atualizar(true); }); });
  }
  $('#nome').value = S.nome;
  $('#nome').addEventListener('input', function () { S.nome = this.value.trim(); atualizar(false); });

  function mesNome(v) { return MES[v.m - 1]; }
  function atualizar(trocou) {
    var p = plano(), v = proximoVenc(S.dia), porTreino = p.preco / (p.vezes * SEMANAS);
    guardar(CHAVE, S);
    desenharCampos();
    // cartão
    $('#cNome').textContent = S.nome || 'SEU NOME';
    $('#cPlano').textContent = (MODS.length > 1 ? (D.modalidades[S.mod].curto || nomeMod(S.mod)) + ' ' : '') + p.vezes + 'x';
    $('#cDia').textContent = S.dia;
    $('#cValor').textContent = reais(p.preco);
    $('#cN').textContent = String(1000 + (S.nome.length * 97 + p.preco * 7 + S.dia * 13) % 9000) + ' · ' + hoje().a;
    $('#selo3').textContent = '📅 Vence dia ' + S.dia;
    if (trocou) { cartao.classList.remove('troca'); void cartao.offsetWidth; cartao.classList.add('troca'); }
    // resumo
    contar($('#rPreco'), p.preco, reais);
    $('#rTreino').textContent = '≈ ' + reais(porTreino) + ' por treino · ' + p.vezes + 'x por semana de ' + nomeMod(S.mod).toLowerCase();
    $('#rDia').textContent = 'todo dia ' + S.dia;
    $('#rProx').textContent = String(v.d).padStart(2, '0') + '/' + String(v.m).padStart(2, '0') + (v.falta === 0 ? ' (hoje)' : ' (em ' + v.falta + (v.falta === 1 ? ' dia)' : ' dias)'));
    var avulsoAno = D.avulsa ? D.avulsa * p.vezes * 52 : 0, socioAno = p.preco * 12;
    $('#rEco').textContent = avulsoAno > socioAno ? reais(avulsoAno - socioAno) + ' a menos' : '—';
    desenharMes(v);
    desenharPix(p, v);
    desenharBarras(p, avulsoAno, socioAno);
    desenharSemana();
  }
  $('#virar').addEventListener('click', function () {
    var p = plano();
    enviar('Oi! ' + (S.nome ? 'Sou ' + S.nome + ' e quero' : 'Quero') + ' virar sócio da ' + D.nome + ': plano de ' + nomeMod(S.mod).toLowerCase() + ', ' + p.vezes + 'x por semana (' + reais(p.preco) + '/mês), com vencimento todo dia ' + S.dia + '. Como faço o primeiro pagamento?');
  });

  /* ---------- 3. Calendário do mês ---------- */
  function desenharMes(v) {
    var h = hoje(), a = v.a, m = v.m, n = diasNoMes(a, m), ini = (semanaDe(a, m, 1) + 6) % 7; // semana começando na segunda
    var diasTreino = []; D.turmas.forEach(function (t) { if (t.mod === S.mod) t.dias.forEach(function (d) { if (diasTreino.indexOf(d) < 0) diasTreino.push(d); }); });
    var cab = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'].map(function (d) { return '<span class="cal-sem">' + d + '</span>'; }).join('');
    var cel = ''; for (var i = 0; i < ini; i++) cel += '<span class="cal-d fora"></span>';
    for (var d = 1; d <= n; d++) {
      var sem = semanaDe(a, m, d), c = ['cal-d'];
      if (diasTreino.indexOf(sem) > -1) c.push('treino');
      if (a === h.a && m === h.m && d === h.d) c.push('hoje');
      if ((a < h.a) || (a === h.a && m < h.m) || (a === h.a && m === h.m && d < h.d)) c.push('passado');
      if (d === v.d) c.push('vence');
      cel += '<span class="' + c.join(' ') + '">' + d + '</span>';
    }
    var treinos = 0; for (d = 1; d <= n; d++) if (diasTreino.indexOf(semanaDe(a, m, d)) > -1) treinos++;
    $('#calendario').innerHTML = '<div class="cal-cab"><b>' + MES[m - 1] + '</b><span>' + (v.falta === 0 ? 'vence hoje' : v.falta === 1 ? 'vence amanhã' : 'vence em ' + v.falta + ' dias') + '</span></div><div class="cal-grade">' + cab + cel + '</div>';
    $('#mesSub').textContent = 'Em ' + MES[m - 1] + ', ' + nomeMod(S.mod).toLowerCase() + ' tem turma em ' + treinos + ' dias, e você treina ' + plano().vezes + 'x por semana. O vencimento cai no dia ' + v.d + ', o que você escolheu.';
  }

  /* ---------- 4. Benefícios ---------- */
  var BEN = V.beneficios || [['🔁', 'Reposição', 'Faltou? Repõe em outra turma.'], ['📅', 'Vencimento escolhido', 'O dia que cabe no seu mês.'], ['⚡', 'Pix na hora', 'Sem pedir chave.'], ['🔔', 'Lembrete', 'Seu calendário avisa.']];
  $('#benef').innerHTML = BEN.map(function (b, i) { return '<article class="ben" data-n="0' + (i + 1) + '"><span class="ben-emo">' + b[0] + '</span><h3>' + esc(b[1]) + '</h3><p>' + esc(b[2]) + '</p></article>'; }).join('');

  /* ---------- 5. Pix ---------- */
  function emv(id, v) { return id + ('0' + v.length).slice(-2) + v; }
  function crc16(s) { var crc = 0xFFFF; for (var i = 0; i < s.length; i++) { crc ^= s.charCodeAt(i) << 8; for (var j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF; } return ('000' + crc.toString(16).toUpperCase()).slice(-4); }
  function limpo(t, n) { return String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 ]/g, '').toUpperCase().slice(0, n); }
  var PIX = V.pix || {}, temPix = !!(PIX.chave && PIX.chave.trim());
  function pixCopiaECola(valor, ref) {
    var p = emv('00', '01') + emv('26', emv('00', 'br.gov.bcb.pix') + emv('01', PIX.chave.trim())) + emv('52', '0000') + emv('53', '986') + emv('54', valor.toFixed(2)) + emv('58', 'BR') +
      emv('59', limpo(PIX.nome || D.nome, 25)) + emv('60', limpo(PIX.cidade || 'BRASILIA', 15)) + emv('62', emv('05', limpo(ref, 25).replace(/ /g, '') || 'MENSALIDADE')) + '6304';
    return p + crc16(p);
  }
  var codigoAtual = '';
  function desenharPix(p, v) {
    var ref = 'MENS' + String(v.m).padStart(2, '0') + String(v.a).slice(2);
    codigoAtual = temPix ? pixCopiaECola(p.preco, ref) : 'DEMONSTRACAO - ' + D.nome + ' e uma arena ficticia. Aqui entraria o Pix copia e cola de ' + reais(p.preco) + '.';
    var alvo = $('#pixQr');
    if (window.qrcode) { var q = qrcode(0, 'M'); q.addData(codigoAtual); q.make(); alvo.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); }
    else alvo.innerHTML = '';
    alvo.classList.toggle('demo', !temPix);
    contar($('#pixValor'), p.preco, reais);
    $('#pixPlano').textContent = nomeMod(S.mod) + ' · ' + p.vezes + 'x por semana · ' + mesNome(v) + ' (vence ' + String(v.d).padStart(2, '0') + '/' + String(v.m).padStart(2, '0') + ')';
    $('#pixNota').textContent = temPix ? 'O valor e a referência do mês já vão no código. Confira o nome ' + (PIX.nome || D.nome) + ' antes de pagar.' : 'Demonstração: com a chave Pix da arena, este QR já sai com o valor do plano e a referência do mês.';
  }
  $('#copiar').addEventListener('click', function () { copiarTexto(codigoAtual).then(function () { avisar(temPix ? 'Pix copia e cola copiado. Cole no app do banco.' : 'Demonstração: numa arena de verdade, aqui você copia o Pix com o valor certo.'); }); });
  $('#comprovante').addEventListener('click', function () {
    var p = plano(), v = proximoVenc(S.dia);
    enviar('Oi! ' + (S.nome ? 'Aqui é ' + S.nome + '. ' : '') + 'Paguei a mensalidade de ' + mesNome(v) + ' no Pix: ' + nomeMod(S.mod).toLowerCase() + ' ' + p.vezes + 'x por semana, ' + reais(p.preco) + '. Segue o comprovante.');
  });
  // .ics mensal: todo dia X às 9h, com aviso um dia antes
  $('#lembrete').addEventListener('click', function () {
    var p = plano(), v = proximoVenc(S.dia);
    var ini = new Date(Date.UTC(v.a, v.m - 1, v.d, 12, 0)), fim = new Date(ini.getTime() + 15 * 60000);
    var f = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); };
    var linhas = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + D.nome + '//Mensalidade//PT', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:mensalidade-' + S.dia + '-' + (D.instagram || 'arena') + '@socio', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(ini), 'DTEND:' + f(fim), 'RRULE:FREQ=MONTHLY',
      'SUMMARY:Mensalidade ' + D.nome + ' · ' + reais(p.preco), 'DESCRIPTION:Plano de ' + nomeMod(S.mod).toLowerCase() + ' ' + p.vezes + 'x por semana. Pague pelo Pix da página: ' + location.href.split('#')[0] + '#pagar',
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Amanhã vence a mensalidade da ' + D.nome, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'];
    var url = URL.createObjectURL(new Blob([linhas.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
    var a = document.createElement('a'); a.href = url; a.download = 'mensalidade-dia-' + S.dia + '.ics'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    avisar('Abra o arquivo: o lembrete repete todo dia ' + S.dia + ', com aviso um dia antes.');
  });

  /* ---------- 6. Sócio x avulso ---------- */
  function desenharBarras(p, avulso, socio) {
    var alvo = $('#barras');
    if (!avulso) { alvo.innerHTML = '<p class="sub">Com o valor da aula avulsa nos dados, aqui aparece a comparação de 12 meses.</p>'; return; }
    var max = Math.max(avulso, socio);
    alvo.innerHTML = '<div class="barra-l"><span>Pagando avulsa (' + reais(D.avulsa) + ' × ' + p.vezes + ' por semana)<b>' + reais(avulso) + '</b></span><div class="barra barra-avulsa"><i data-w="' + (avulso / max * 100) + '"></i></div></div>' +
      '<div class="barra-l"><span>Sócio ' + p.vezes + 'x (' + reais(p.preco) + ' × 12)<b>' + reais(socio) + '</b></span><div class="barra barra-socio"><i data-w="' + (socio / max * 100) + '"></i></div></div>' +
      (avulso > socio ? '<p class="economia"><b>' + reais(avulso - socio) + '</b>a menos no ano, e com reposição e vencimento no dia que você escolheu.</p>' : '');
    var cheio = alvo.dataset.visto === '1';
    todos('.barra i', alvo).forEach(function (i) { if (cheio) i.style.width = i.dataset.w + '%'; });
  }
  if ('IntersectionObserver' in window) {
    var ioB = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.dataset.visto = '1'; todos('.barra i', e.target).forEach(function (i) { i.style.width = i.dataset.w + '%'; }); } }); }, { threshold: 0.3 });
    ioB.observe($('#barras'));
  } else $('#barras').dataset.visto = '1';

  /* ---------- 7. Semana ---------- */
  function desenharSemana() {
    var hojeSem = semanaDe(hoje().a, hoje().m, hoje().d);
    $('#semanaGrade').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
      var ts = D.turmas.filter(function (t) { return t.mod === S.mod && t.dias.indexOf(d) > -1; }).sort(function (a, b) { return emMin(a.hora) - emMin(b.hora); });
      return '<div class="sem-dia' + (d === hojeSem ? ' hoje' : '') + '"><h3>' + DIA3[d] + (d === hojeSem ? '<small>hoje</small>' : '') + '</h3>' +
        (ts.length ? ts.map(function (t) { return '<div class="sem-t"><b>' + t.hora + '</b><span>' + esc(nomeNivel(t.nivel)) + (profNome(t) ? ' · ' + esc(profNome(t)) : '') + '</span></div>'; }).join('') : '<p class="sem-vazio">sem turma</p>') + '</div>';
    }).join('');
  }

  /* ---------- 8. Dúvidas ---------- */
  var FAQ = [
    ['Posso escolher qualquer dia de vencimento?', 'Você escolhe entre os dias ' + lista(DIAS.map(String)) + '. Escolha o que fica perto do seu salário: é o que mais evita atraso.'],
    ['Como pago todo mês?', 'Pelo Pix desta página: o QR já vem com o valor do seu plano. Depois, toque em “Mandar o comprovante” e a mensagem sai pronta.'],
    ['E se eu esquecer?', 'Salve o “Lembrete todo mês”: o seu calendário avisa um dia antes do vencimento, todo mês, sem ninguém precisar te cobrar.'],
  ];
  if (V.atraso) FAQ.push(['E se eu atrasar?', V.atraso]);
  if (V.pausa) FAQ.push(['Posso pausar o plano?', V.pausa]);
  if (D.avulsa) FAQ.push(['E se eu quiser só uma aula?', 'Tem a aula avulsa por ' + reais(D.avulsa) + '. Mas a conta ali em cima mostra quanto o plano economiza no ano.']);
  FAQ = FAQ.concat(V.duvidas || []);
  $('#faq').innerHTML = FAQ.map(function (q, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>'; }).join('');

  /* ---------- 9. Final e rodapé ---------- */
  $('#finalFotos').innerHTML = fotos.map(function (f) { return '<img src="' + foto(f) + '" alt="" loading="lazy">'; }).join('');
  var menor = Math.min.apply(null, MODS.map(function (k) { return Math.min.apply(null, (D.modalidades[k].planos || [{ preco: Infinity }]).map(function (p) { return p.preco; })); }));
  $('#finalTxt').textContent = 'Planos a partir de ' + reais(menor) + ' por mês, vencimento no dia que você escolhe e Pix na própria página.';
  var en = D.endereco || {};
  $('#rodapeEnd').textContent = [en.linha1, en.linha2].filter(Boolean).join(' · ');
  var ri = $('#rodapeInsta'); ri.href = 'https://instagram.com/' + D.instagram; ri.textContent = '@' + D.instagram;

  atualizar(false);

  /* ---------- Revelar e brilho do cartão com a rolagem ---------- */
  todos('.secao, .final').forEach(function (x) { x.setAttribute('data-revelar', ''); });
  if ('IntersectionObserver' in window && !reduz) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }); }, { threshold: 0.08 });
    todos('[data-revelar]').forEach(function (x) { io.observe(x); });
  } else todos('[data-revelar]').forEach(function (x) { x.classList.add('visto'); });
  if (!reduz) addEventListener('scroll', function () { var y = Math.min(1, scrollY / innerHeight); cartao.style.setProperty('--brilho', (y * 300) + 'deg'); if (!window.matchMedia('(hover: hover)').matches) { cartao.style.setProperty('--ry', (-18 + y * 30) + 'deg'); } }, { passive: true });
})();
