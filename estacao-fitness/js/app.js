/* Landing de academia · modelo 1 — lê tudo de window.DADOS (js/dados.js) */
(() => {
  const D = window.DADOS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reais = (v, cent = false) => "R$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: cent ? 2 : 0, maximumFractionDigits: cent ? 2 : 0 });
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  const DIAS3 = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  if (D.demo) document.body.classList.add("demo-on");

  /* ---------- fotos: número = Pexels, texto = caminho/URL ---------- */
  const urlFoto = (chave, w = 1600) => {
    const f = D.fotos[chave];
    if (f == null) return "";
    if (typeof f === "number") return `https://images.pexels.com/photos/${f}/pexels-photo-${f}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
    return f;
  };
  const ehDemo = (chave) => D.demo && typeof D.fotos[chave] === "number";
  const pintaFoto = (el, chave, w) => {
    el.style.backgroundImage = `url("${urlFoto(chave, w)}")`;
    el.classList.add("foto");
    if (ehDemo(chave)) el.classList.add("foto-demo");
  };
  $$("[data-foto]").forEach((el) => pintaFoto(el, el.dataset.foto, el.classList.contains("hero-foto") ? 2000 : 1200));

  /* ---------- hora de Brasília ---------- */
  const agoraBR = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false })
      .formatToParts(new Date()).map((x) => [x.type, x.value]));
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
    const h = +p.hour % 24;
    return { dia, h, min: h * 60 + +p.minute };
  };
  const emMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const hora = (h) => (h === "24:00" ? "00:00" : h);
  const duracao = (min) => { const h = Math.floor(min / 60), m = min % 60; return h ? `${h}h${m ? " " + m + "min" : ""}` : `${m} min`; };

  /* ---------- logo, textos ---------- */
  const [l1, l2] = D.nomeCurto;
  $$("[data-logo]").forEach((el) => (el.innerHTML = `${esc(l1)} <b>${esc(l2)}</b>`));
  $$("[data-sigla]").forEach((el) => (el.textContent = D.sigla || D.nome[0]));
  $$("[data-logo-mini]").forEach((el) => { el.className = "logo-txt"; el.innerHTML = `${esc(l1)} <b>${esc(l2)}</b>`; });
  $("[data-hero-selo]").textContent = D.hero.selo;
  $("[data-hero-titulo]").innerHTML = D.hero.titulo.map((t) => `<span><i>${esc(t)}</i></span>`).join("");
  $("[data-hero-texto]").textContent = D.hero.texto;
  if (!D.aulaGratis) {
    $$("[data-txt-aula]").forEach((el) => (el.textContent = "Agendar visita"));
    $$("[data-txt-aula-curto], .topo-cta").forEach((el) => (el.textContent = "Agendar visita"));
    $("[data-aula-sobre]").textContent = "Venha conhecer";
    $("[data-aula-tag]").textContent = "Visita";
  }

  /* ---------- status aberto/fechado ---------- */
  function status() {
    const el = $("#status"), txt = $("span", el);
    const { dia, min } = agoraBR();
    const hoje = D.horarios[dia];
    el.className = "status";
    if (hoje && min >= emMin(hoje[0]) && min < emMin(hoje[1])) {
      const falta = emMin(hoje[1]) - min;
      if (falta <= 60) { el.classList.add("fechando"); txt.textContent = `Aberto · fecha em ${falta} min`; }
      else { el.classList.add("aberto"); txt.textContent = hoje[1] === "24:00" ? "Aberto agora · fecha à meia-noite" : `Aberto agora · fecha às ${hoje[1]}`; }
      return;
    }
    if (hoje && min < emMin(hoje[0])) { txt.textContent = `Fechado · abre hoje às ${hoje[0]}`; return; }
    for (let i = 1; i <= 7; i++) {
      const d = (dia + i) % 7, h = D.horarios[d];
      if (h) { txt.textContent = `Fechado · abre ${i === 1 ? "amanhã" : DIAS[d].toLowerCase()} às ${h[0]}`; return; }
    }
  }
  status(); setInterval(status, 60000);

  /* ---------- números do hero ---------- */
  const menorMes = Math.min(...D.planos.map((p) => p.total / p.meses));
  const semana = D.horarios[1];
  const nums = D.heroNumeros || [
    [semana ? semana[0] : "", "abre de segunda a sexta"],
    [reais(menorMes), "por mês no plano anual"],
    [D.andares ? `${D.andares} andares` : `${D.modalidades.filter((m) => m.mostrar !== false).length} modalidades`, D.andares ? "de academia" : "para treinar"],
    [reais(D.diaria), "a diária avulsa"],
  ];
  $("#heroNumeros").innerHTML = nums.map(([a, b]) => `<li><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join("");

  /* ---------- faixa ---------- */
  const palavras = D.faixa || [...D.modalidades.filter((m) => m.mostrar !== false).map((m) => m.nome), "Cardio", "Avaliação física", `Aberto até ${semana ? semana[1] : ""}`, D.cidade];
  $("#faixa").innerHTML = [...palavras, ...palavras, ...palavras, ...palavras].map((p) => `<span>${esc(p)}</span>`).join("");

  /* ---------- tour ---------- */
  const abas = $("#tourAbas"), trilho = $("#tourTrilho");
  abas.innerHTML = D.ambientes.map((a, i) => `<button class="aba" role="tab" aria-selected="${i === 0}" data-i="${i}">${esc(a.nome)}</button>`).join("");
  trilho.innerHTML = D.ambientes.map((a, i) => `
    <article class="slide${i === 0 ? " ativo" : ""}" data-i="${i}" aria-label="${esc(a.nome)}">
      <div class="foto" data-f="${a.foto}"></div>
      <div class="slide-txt"><h3>${esc(a.nome)}</h3><p>${esc(a.texto)}</p></div>
    </article>`).join("");
  $$(".slide .foto", trilho).forEach((el) => pintaFoto(el, el.dataset.f, 1400));
  let tourAtual = 0;
  const total = D.ambientes.length;
  const pad = (n) => String(n).padStart(2, "0");
  const marcaTour = (i) => {
    tourAtual = i;
    $$(".aba", abas).forEach((b, j) => b.setAttribute("aria-selected", j === i));
    $$(".slide", trilho).forEach((s, j) => s.classList.toggle("ativo", j === i));
    $("#tourCont").textContent = `${pad(i + 1)} / ${pad(total)}`;
    const aba = $$(".aba", abas)[i];
    abas.scrollTo({ left: aba.offsetLeft - abas.clientWidth / 2 + aba.clientWidth / 2, behavior: "smooth" });
  };
  const vaiTour = (i) => { i = (i + total) % total; trilho.scrollTo({ left: trilho.clientWidth * i + 16 * i, behavior: "smooth" }); marcaTour(i); };
  abas.addEventListener("click", (e) => { const b = e.target.closest(".aba"); if (b) vaiTour(+b.dataset.i); });
  $("#tourAnt").onclick = () => vaiTour(tourAtual - 1);
  $("#tourProx").onclick = () => vaiTour(tourAtual + 1);
  let tTour;
  trilho.addEventListener("scroll", () => {
    clearTimeout(tTour);
    tTour = setTimeout(() => {
      const i = Math.round(trilho.scrollLeft / (trilho.clientWidth + 16));
      if (i !== tourAtual) marcaTour(Math.max(0, Math.min(total - 1, i)));
    }, 90);
  }, { passive: true });
  $("#tourCont").textContent = `01 / ${pad(total)}`;

  /* ---------- movimento por horário ---------- */
  const lotDoDia = (d) => (d === 6 ? D.lotacao.sabado : d === 5 ? D.lotacao.sexta || D.lotacao.semana : d === 0 ? D.lotacao.domingo || null : D.lotacao.semana);
  const nivel = (v) => (v >= 70 ? 3 : v >= 40 ? 2 : 1);
  const NOMES = { 1: "tranquilo", 2: "moderado", 3: "cheio" };
  const { dia: hojeDia, h: horaAgora } = agoraBR();
  let movDia = hojeDia === 0 ? 1 : hojeDia;
  $("#movDias").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) =>
    `<button class="dia" role="tab" data-d="${d}" aria-selected="${d === movDia}" ${D.horarios[d] ? "" : "disabled title=\"Fechado\""}>${DIAS3[d]}</button>`).join("");
  function desenhaMov() {
    const lot = lotDoDia(movDia);
    const box = $("#movBarras");
    if (!lot) { box.innerHTML = `<p class="barras-vazio">Fechado neste dia.</p>`; return; }
    const horas = Object.keys(lot).map(Number).sort((a, b) => a - b);
    box.innerHTML = horas.map((h) => {
      const v = lot[h], agora = movDia === hojeDia && h === horaAgora;
      return `<div class="barra n${nivel(v)}${agora ? " agora" : ""}" title="${h}h · ${NOMES[nivel(v)]}"><i data-v="${v}"></i><small>${h}h</small></div>`;
    }).join("");
    void box.offsetHeight; // garante a animação das barras a partir do zero
    setTimeout(() => $$("i", box).forEach((i) => (i.style.height = Math.max(6, +i.dataset.v) + "%")), 30);
    // dica: 3 horas mais vazias
    const vazias = [...horas].sort((a, b) => lot[a] - lot[b]).slice(0, horas.length > 8 ? 3 : 2).sort((a, b) => a - b);
    const nomeDia = movDia === hojeDia ? "hoje" : DIAS[movDia].toLowerCase();
    $("#movDica").innerHTML = `Mais vazio ${movDia === 6 ? "no sábado" : nomeDia === "hoje" ? "hoje" : "na " + nomeDia.replace("-feira", "")}: <b>${vazias.map((h) => h + "h").join(", ")}</b>. Mais cheio: <b>${horas.reduce((a, b) => (lot[b] > lot[a] ? b : a))}h</b>.`;
  }
  (function textoAgora() {
    const lot = lotDoDia(hojeDia), h = D.horarios[hojeDia];
    const { min } = agoraBR();
    const aberto = h && min >= emMin(h[0]) && min < emMin(h[1]);
    const el = $("#movAgora");
    if (aberto && lot && lot[horaAgora] != null) el.innerHTML = `Agora (${horaAgora}h) a academia está <b>${NOMES[nivel(lot[horaAgora])]}</b>.`;
    else el.innerHTML = `A academia está <b>fechada agora</b>. Veja como fica o movimento ao longo do dia.`;
  })();
  $("#movDias").addEventListener("click", (e) => {
    const b = e.target.closest(".dia"); if (!b || b.disabled) return;
    movDia = +b.dataset.d;
    $$(".dia").forEach((x) => x.setAttribute("aria-selected", x === b));
    desenhaMov();
  });

  /* ---------- modalidades ---------- */
  $("#mods").innerHTML = D.modalidades.filter((m) => m.mostrar !== false).map((m) => `
    <article class="mod revela">
      <div class="foto" data-f="${m.foto}"></div>
      <div class="mod-in"><h3>${esc(m.nome)}</h3><p>${esc(m.texto)}</p>
        <ul>${m.itens.map((i) => `<li>${esc(i.replace(/\s*\(CONFIRMAR.*?\)/, ""))}</li>`).join("")}</ul>
      </div>
    </article>`).join("");
  $$("#mods .foto").forEach((el) => pintaFoto(el, el.dataset.f, 1000));

  /* ---------- aulas coletivas ---------- */
  const AULAS = D.aulas || [];
  if (!AULAS.length) { const sc = $("#coletivas"); if (sc) sc.hidden = true; }
  else {
    const doDia = (d) => AULAS.filter((a) => a.dias.includes(d)).sort((a, b) => emMin(a.hora) - emMin(b.hora));
    const ordemDias = [1, 2, 3, 4, 5, 6, 0];
    let gDia = hojeDia;
    const quando = (off, wd) => (off === 0 ? "hoje" : off === 1 ? "amanhã" : ["no domingo", "na segunda", "na terça", "na quarta", "na quinta", "na sexta", "no sábado"][wd]);
    const msgAula = (a, txtQuando) => `Olá! Quero fazer a aula de ${a.nome} ${txtQuando} às ${a.hora}.${D.aulaGratis ? " Pode ser a minha aula experimental?" : ""}`;
    const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    function proxima() {
      const { min } = agoraBR();
      for (let off = 0; off < 8; off++) {
        const wd = (hojeDia + off) % 7;
        for (const a of doDia(wd)) {
          const ini = emMin(a.hora), fim = ini + a.dur;
          if (off === 0 && fim <= min) continue;
          return { a, off, wd, agora: off === 0 && min >= ini, falta: off === 0 ? ini - min : null };
        }
      }
      return null;
    }
    function desenhaProx() {
      const p = proxima(), el = $("#gradeProx");
      if (!p) { el.innerHTML = ""; return; }
      const { a } = p;
      const fim = emMin(a.hora) + a.dur;
      const tit = p.agora ? "Rolando agora" : "Próxima aula";
      const sub = p.agora
        ? `até as ${hhmm(fim)}`
        : `${quando(p.off, p.wd)} às ${a.hora}${p.falta != null ? ` · começa em <b>${duracao(p.falta)}</b>` : ""}`;
      el.style.setProperty("--cor", a.cor || "var(--verde)");
      el.innerHTML = `
        <p class="gp-tag">${p.agora ? '<i class="gp-vivo"></i>' : ""}${tit}</p>
        <p class="gp-nome">${esc(a.nome)}</p>
        <p class="gp-sub">${sub}</p>
        <p class="gp-dur">${a.dur} minutos · inclusa no plano</p>
        <a class="btn btn-verde" href="#" data-wa data-msg="${esc(msgAula(a, quando(p.off, p.wd)))}">Quero fazer essa aula</a>`;
    }
    $("#gradeDias").innerHTML = ordemDias.map((d) =>
      `<button class="dia" role="tab" data-d="${d}" aria-selected="${d === gDia}" ${doDia(d).length ? "" : "disabled title=\"Sem aula coletiva\""}>${d === hojeDia ? "Hoje" : DIAS3[d]}</button>`).join("");
    const acabouHoje = doDia(hojeDia).every((a) => emMin(a.hora) + a.dur <= agoraBR().min);
    if (!doDia(gDia).length || acabouHoje) {
      const off = [1, 2, 3, 4, 5, 6, 7].find((o) => doDia((hojeDia + o) % 7).length);
      gDia = (hojeDia + off) % 7;
      $$("#gradeDias .dia").forEach((b) => b.setAttribute("aria-selected", +b.dataset.d === gDia));
    }
    function desenhaGrade() {
      const { min } = agoraBR();
      const off = (gDia - hojeDia + 7) % 7;
      $("#gradeLista").innerHTML = doDia(gDia).map((a) => {
        const ini = emMin(a.hora), fim = ini + a.dur;
        let st = "", cls = "";
        if (gDia === hojeDia) {
          if (min >= ini && min < fim) { st = "Agora"; cls = "agora"; }
          else if (min < ini) st = ini - min <= 180 ? `em ${duracao(ini - min)}` : "";
          else { st = "Encerrada"; cls = "passou"; }
        }
        return `<li class="aula-it ${cls}" style="--cor:${a.cor || "var(--verde)"}">
          <span class="ai-hora">${a.hora}</span>
          <span class="ai-info"><b>${esc(a.nome)}</b><small>${a.dur} min</small></span>
          ${st ? `<span class="ai-st">${st}</span>` : ""}
          <a class="ai-btn" href="#" data-wa data-msg="${esc(msgAula(a, quando(off, gDia)))}" aria-label="Quero fazer ${esc(a.nome)} às ${a.hora}">Quero ir</a>
        </li>`;
      }).join("");
    }
    $("#gradeDias").addEventListener("click", (e) => {
      const b = e.target.closest(".dia"); if (!b || b.disabled) return;
      gDia = +b.dataset.d;
      $$("#gradeDias .dia").forEach((x) => x.setAttribute("aria-selected", x === b));
      desenhaGrade();
    });
    $("#gradeFonte").textContent = D.aulasFonte || "";
    desenhaProx(); desenhaGrade();
    setInterval(() => { desenhaProx(); desenhaGrade(); }, 60000);
  }

  /* ---------- planos ---------- */
  const mensal = D.planos.find((p) => p.meses === 1) || D.planos[0];
  let plano = D.planos.find((p) => p.destaque) || D.planos[D.planos.length - 1];
  const vezes = $("#vezes");
  $("#planoSel").innerHTML = D.planos.map((p) => `<button class="psel" role="radio" aria-checked="${p === plano}" data-id="${p.id}">${esc(p.nome)}${p.destaque ? `<em>${esc(p.destaque)}</em>` : ""}</button>`).join("");
  function desenhaPlano() {
    const mes = plano.total / plano.meses;
    const v = +vezes.value;
    const treinosMes = v * 4.3;
    $("#pNome").textContent = plano.nome;
    $("#pMes").textContent = mes.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
    const mat = D.matricula > 0 ? ` + matrícula de ${reais(D.matricula)}` : "";
    $("#pTotal").textContent = plano.meses === 1 ? `Pago todo mês${mat}` : `${reais(plano.total)} no total · ${plano.meses} meses${mat}`;
    const eco = mensal.total * plano.meses - plano.total;
    $("#pEco").textContent = eco > 0 ? `Você economiza ${reais(eco)} em relação ao mensal` : "";
    $("#vezesTxt").textContent = `${v}x`;
    vezes.style.setProperty("--p", ((v - +vezes.min) / (+vezes.max - +vezes.min)) * 100 + "%");
    $("#pTreino").textContent = reais(mes / treinosMes, true);
    $("#pDiaria").textContent = reais(Math.round(D.diaria * treinosMes));
    $("#pBtn").textContent = `Quero o plano ${plano.nome.toLowerCase()}`;
    $("#pBtn").dataset.msg = `Olá! Quero o plano ${plano.nome.toLowerCase()} (${reais(plano.total)}${plano.meses > 1 ? `, ${reais(mes)} por mês` : ""}). Pretendo treinar ${v}x por semana. Como faço a matrícula?`;
  }
  $("#planoSel").addEventListener("click", (e) => {
    const b = e.target.closest(".psel"); if (!b) return;
    plano = D.planos.find((p) => p.id === b.dataset.id);
    $$(".psel").forEach((x) => x.setAttribute("aria-checked", x === b));
    desenhaPlano();
  });
  vezes.addEventListener("input", desenhaPlano);
  desenhaPlano();
  const inclusa = (v) => typeof v === "string";
  $("#extras").innerHTML = [
    ["Diária", "Treine um dia", D.diaria],
    ["Matrícula", "Paga uma vez só", D.matricula],
    ["Avaliação física", inclusa(D.avaliacao) ? "Sem custo extra" : "Opcional", D.avaliacao],
  ].filter(([, , v]) => inclusa(v) || v > 0).map(([a, b, v]) =>
    `<li class="${inclusa(v) ? "ex-inclusa" : ""}"><span><b>${a}</b>${b}</span><strong>${inclusa(v) ? "Inclusa ✓" : reais(v)}</strong></li>`).join("");
  if (D.planosExemplo) $("#pEx").hidden = false;
  if (D.app) {
    const A = D.app, card = $("#appCard");
    card.hidden = false;
    card.innerHTML = `
      <div class="app-marca" aria-hidden="true"><span>Aceitamos</span><strong>${esc(A.nome)}</strong></div>
      <div class="app-txt">
        <h3>${esc(A.titulo)}</h3>
        <p>${esc(A.texto)}</p>
        ${A.plano ? `<p class="app-plano">${esc(A.plano)}</p>` : ""}
        <ol class="app-passos">${(A.passos || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
        <a class="btn btn-escuro" href="#" data-wa data-msg="${esc(A.msg || `Olá! Tenho ${A.nome}. Como funciona?`)}">Tirar dúvida sobre o ${esc(A.nome)}</a>
      </div>`;
    // selo no topo
    $("#status").insertAdjacentHTML("afterend", `<a class="selo-app" href="#appCard">✓ Aceita <b>${esc(A.nome)}</b></a>`);
  } else if (D.aceita && D.aceita.length) {
    const ac = $("#aceita"); ac.hidden = false;
    ac.innerHTML = `Também aceitamos ${D.aceita.map((a) => `<b>${esc(a)}</b>`).join(" e ")}. É só fazer o check-in no app.`;
  }

  /* ---------- equipe + avaliações ---------- */
  const iniciais = (n) => n.replace(/^Prof(essor)?(\(a\)|a)?\.?\s*/i, "").split(/\s+/).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  $("#profs").innerHTML = D.equipe.map((p) => `<li class="prof"><span class="prof-av">${esc(iniciais(p.nome))}</span><div><b>${esc(p.nome)}</b><span>${esc(p.papel)} · ${esc(p.cref)}</span></div></li>`).join("");
  const A = D.avaliacoes;
  $("#avNota").textContent = A.nota;
  $("#avTotal").textContent = `${A.total} avaliações no Google`;
  if (A.link) {
    const nota = $(".aval-nota");
    const a = document.createElement("a");
    a.className = nota.className; a.href = A.link; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = nota.innerHTML; nota.replaceWith(a);
  }
  $("#avLista").innerHTML = A.itens.map((r) => `
    <blockquote class="av revela">${A.exemplo ? `<span class="av-ex">exemplo</span>` : ""}
      <p>${esc(r.texto)}</p><footer>${esc(r.nome)} <span>★★★★★</span></footer>
    </blockquote>`).join("");

  /* ---------- aula grátis / visita ---------- */
  const OBJ = ["Emagrecer", "Ganhar massa", "Condicionamento", "Saúde"];
  const sel = { objetivo: null, dia: null, periodo: null };
  const chip = (txt, val, sub = "") => `<button type="button" class="chip" aria-pressed="false" data-v="${val}">${esc(txt)}${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
  $("#fObjetivo").innerHTML = OBJ.map((o) => chip(o, o)).join("");
  // próximos dias abertos
  const diasAbertos = [];
  for (let i = 0; diasAbertos.length < 6 && i < 14; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    const wd = (hojeDia + i) % 7;
    if (!D.horarios[wd]) continue;
    if (i === 0) { const { min } = agoraBR(); if (min > emMin(D.horarios[wd][1]) - 60) continue; }
    const rot = i === 0 ? "Hoje" : i === 1 ? "Amanhã" : DIAS3[wd];
    diasAbertos.push({ wd, rot, data: d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "America/Sao_Paulo" }) });
  }
  $("#fDia").innerHTML = diasAbertos.map((d, i) => chip(d.rot, i, d.data)).join("");
  const PERIODOS = [["Manhã cedo", "05:50", "08:00"], ["Manhã", "08:00", "12:00"], ["Tarde", "12:00", "18:00"], ["Noite", "18:00", "24:00"]];
  function desenhaPeriodos() {
    const d = sel.dia != null ? diasAbertos[sel.dia] : null;
    const h = d ? D.horarios[d.wd] : D.horarios[1];
    const lista = PERIODOS.map(([n, a, b]) => {
      const ini = Math.max(emMin(a), emMin(h[0])), fim = Math.min(emMin(b), emMin(h[1]));
      return fim - ini >= 60 ? [n, `${String(Math.floor(ini / 60)).padStart(2, "0")}h–${String(Math.floor(fim / 60) % 24).padStart(2, "0")}h`] : null;
    }).filter(Boolean);
    if (sel.periodo && !lista.some(([n]) => n === sel.periodo)) sel.periodo = null;
    $("#fPeriodo").innerHTML = lista.map(([n, faixa]) => chip(n, n, faixa)).join("");
    $$("#fPeriodo .chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.v === sel.periodo));
  }
  desenhaPeriodos();
  const grupo = (id, chave, depois) => $(id).addEventListener("click", (e) => {
    const c = e.target.closest(".chip"); if (!c) return;
    const v = id === "#fDia" ? +c.dataset.v : c.dataset.v;
    sel[chave] = sel[chave] === v ? null : v;
    $$(".chip", $(id)).forEach((x) => x.setAttribute("aria-pressed", (id === "#fDia" ? +x.dataset.v : x.dataset.v) === sel[chave]));
    if (depois) depois();
    resumo();
  });
  grupo("#fObjetivo", "objetivo");
  grupo("#fDia", "dia", desenhaPeriodos);
  grupo("#fPeriodo", "periodo");
  $("#fNome").addEventListener("input", resumo);
  function msgAula() {
    const nome = $("#fNome").value.trim();
    const d = sel.dia != null ? diasAbertos[sel.dia] : null;
    const oQue = D.aulaGratis ? "agendar minha aula grátis" : "agendar uma visita";
    let m = `Olá! ${nome ? `Meu nome é ${nome} e ` : ""}quero ${oQue} na ${D.nome}.`;
    if (d) m += `\nDia: ${d.rot === "Hoje" || d.rot === "Amanhã" ? d.rot.toLowerCase() + " " : DIAS[d.wd].toLowerCase() + " "}(${d.data})`;
    if (sel.periodo) m += `\nPeríodo: ${sel.periodo.toLowerCase()}`;
    if (sel.objetivo) m += `\nObjetivo: ${sel.objetivo.toLowerCase()}`;
    return m;
  }
  function resumo() {
    const d = sel.dia != null ? diasAbertos[sel.dia] : null;
    const el = $("#fResumo");
    if (!d || !sel.periodo) { el.textContent = !d ? "Escolha o dia e o período." : "Agora escolha o período."; return; }
    const nome = $("#fNome").value.trim();
    el.innerHTML = `${nome ? esc(nome) + ", te" : "Te"} esperamos <b>${esc(d.rot === "Hoje" || d.rot === "Amanhã" ? d.rot.toLowerCase() : DIAS[d.wd].toLowerCase())} (${d.data})</b>, de <b>${esc(sel.periodo.toLowerCase())}</b>.`;
  }
  $("#aulaForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (sel.dia == null || !sel.periodo) {
      toast(sel.dia == null ? "Escolha o dia da aula" : "Escolha o período");
      ($(sel.dia == null ? "#fDia .chip" : "#fPeriodo .chip") || {}).focus?.();
      return;
    }
    abreZap(msgAula());
  });

  /* ---------- Pix ---------- */
  if (!D.pix) $("#pix").remove();
  else {
    $("[data-pix-nome]").textContent = D.pix.recebedor;
    $("[data-pix-tipo]").textContent = `Chave Pix · ${D.pix.tipo}`;
    const chaveFmt = D.pix.tipo.toLowerCase().startsWith("tel") && D.pix.chave.length === 11
      ? D.pix.chave.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3") : D.pix.chave;
    $("[data-pix-chave]").textContent = chaveFmt;
    $("#pixCopiar").onclick = async () => {
      try { await navigator.clipboard.writeText(D.pix.chave); }
      catch { const t = document.createElement("textarea"); t.value = D.pix.chave; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
      toast("Chave Pix copiada");
      $("#pixCopiar").textContent = "Copiada ✓";
      setTimeout(() => ($("#pixCopiar").textContent = "Copiar chave"), 2200);
    };

  }

  /* ---------- FAQ ---------- */
  $("#faq").innerHTML = D.faq.map(([p, r]) => `<details><summary>${esc(p)}</summary><p>${esc(r.replace(/\s*\(CONFIRMAR.*?\)/g, ""))}</p></details>`).join("");

  /* ---------- unidade ---------- */
  $("#uEnd").innerHTML = `${esc(D.endereco[0])}<span>${esc(D.endereco[1])}</span>`;
  if (D.comoAchar) $("#uEnd").insertAdjacentHTML("afterend", `<p class="unid-achar">${esc(D.comoAchar)}</p>`);
  $("#uHoras").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const h = D.horarios[d];
    return `<tr class="${d === hojeDia ? "hoje" : ""}"><td>${DIAS[d]}</td><td>${h ? `${h[0]} – ${hora(h[1])}` : "Fechado"}</td></tr>`;
  }).join("");
  const rota = D.lat ? `https://www.google.com/maps/dir/?api=1&destination=${D.lat},${D.lon}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(D.googleMaps)}`;
  $("#uBtns").innerHTML = `
    <a class="btn btn-escuro" href="${rota}" target="_blank" rel="noopener">Como chegar</a>
    <a class="btn btn-linha" href="tel:+${D.whatsapp}">Ligar</a>
    ${D.instagram ? `<a class="btn btn-linha" href="https://instagram.com/${esc(D.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}`;
  $("#uMapa").src = `https://maps.google.com/maps?q=${encodeURIComponent(D.lat ? `${D.lat},${D.lon} (${D.nome})` : D.googleMaps)}&z=16&output=embed`;
  if (D.fotos.fachada) {
    $("#uFachada").innerHTML = `<img src="${esc(urlFoto("fachada"))}" alt="Fachada da ${esc(D.nome)}" loading="lazy" referrerpolicy="no-referrer"><figcaption>${esc(D.comoAchar || "A nossa fachada")}</figcaption>`;
  }

  /* ---------- rodapé ---------- */
  $("#rodInfo").textContent = [D.endereco.join(" · "), D.cnpj ? `CNPJ ${D.cnpj}` : "", D.telefone].filter(Boolean).join(" · ");
  $("#credito").textContent = D.credito ? `Site por ${D.credito}` : "";

  /* ---------- WhatsApp (com modo demonstração) ---------- */
  const linkZap = (m) => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(m)}`;
  const dlg = $("#demo");
  function abreZap(msg) {
    if (!D.demo) { window.open(linkZap(msg), "_blank", "noopener"); return; }
    $("#demoMsg").textContent = msg;
    $("#demoAbrir").href = linkZap(msg);
    dlg.showModal();
  }
  $("#demoFechar").onclick = () => dlg.close();
  $("#demoAbrir").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-wa]"); if (!a) return;
    e.preventDefault();
    abreZap(a.dataset.msg || `Olá! Vim pelo site e quero saber mais sobre a ${D.nome}.`);
  });

  /* ---------- toast ---------- */
  let tToast;
  function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("vis"); clearTimeout(tToast); tToast = setTimeout(() => el.classList.remove("vis"), 2200); }

  /* ---------- topo, menu, barra do celular ---------- */
  const topo = $("#topo"), menu = $("#menu"), mBtn = $("#menuBtn"), barra = $("#barraCel");
  const fechaMenu = () => { menu.classList.remove("aberto"); topo.classList.remove("menu-aberto"); mBtn.setAttribute("aria-expanded", "false"); };
  mBtn.onclick = () => {
    const abre = !menu.classList.contains("aberto");
    menu.classList.toggle("aberto", abre); topo.classList.toggle("menu-aberto", abre); mBtn.setAttribute("aria-expanded", abre);
  };
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) fechaMenu(); });
  const aoRolar = () => topo.classList.toggle("solido", scrollY > 40);
  addEventListener("scroll", aoRolar, { passive: true }); aoRolar();
  // a barra some quando o formulário da aula está na tela
  new IntersectionObserver(([en]) => barra.classList.toggle("some", en.isIntersecting), { threshold: .25 }).observe($("#aula"));

  /* ---------- revelar ao rolar ---------- */
  $$(".sec-cab, .grade-prox, .grade-dir, .mov-txt, .mov-graf, .tour, .plano-card, .equipe-foto, .equipe-txt, .aval-nota, .aula-txt, .ingresso, .pix > *, .faq, .unid > *").forEach((el) => el.classList.add("revela"));
  const io = new IntersectionObserver((ens) => ens.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("vis"); io.unobserve(en.target);
    if (en.target.classList.contains("mov-graf")) desenhaMov();
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  $$(".revela").forEach((el) => io.observe(el));
  if (!("IntersectionObserver" in window)) desenhaMov();
})();
