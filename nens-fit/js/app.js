/* Nen's Fit · lógica da página (lê window.NF de js/dados.js) */
(() => {
  const N = window.NF;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const limpa = (t) => String(t).replace(/\s*\(CONFIRMAR\)/g, "");
  const reais = (v) => "R$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const DIAS3 = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const NIVEL = ["", "Tranquilo", "Moderado", "Cheio"];
  if (N.demo) document.body.classList.add("demo-on");

  /* ---------- fotos ---------- */
  const urlFoto = (k, w = 1400) => { const f = N.fotos[k]; return typeof f === "number" ? `https://images.pexels.com/photos/${f}/pexels-photo-${f}.jpeg?auto=compress&cs=tinysrgb&w=${w}` : f; };
  $$("[data-foto]").forEach((el) => {
    el.style.backgroundImage = `url("${urlFoto(el.dataset.foto)}")`;
    if (N.demo && typeof N.fotos[el.dataset.foto] === "number") el.classList.add("foto-demo");
  });

  /* ---------- hora de Brasília ---------- */
  const agora = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), min: (+p.hour % 24) * 60 + +p.minute, seg: +p.second, ano: +p.year, mes: +p.month, d: +p.day };
  };
  const emMin = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
  const hTxt = (m) => { const h = Math.floor(m / 60), mm = m % 60; return mm ? `${h}h${String(mm).padStart(2, "0")}` : `${h}h`; };
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const aberto = (d, m) => { const h = N.horarios[d]; return !!h && m >= emMin(h[0]) && m < emMin(h[1]); };
  const mov = (d, m) => { const h = Math.floor(m / 60), x = N.movimento.dia[d]; return (x && x[h] != null) ? x[h] : N.movimento.base[h]; };
  const nivel = (v) => (v == null ? 0 : v < .45 ? 1 : v < .7 ? 2 : 3);

  function status() {
    const { dia, min } = agora(), h = N.horarios[dia];
    if (aberto(dia, min)) {
      const falta = emMin(h[1]) - min;
      return { aberto: true, txt: falta <= 60 ? `Aberta · fecha em ${falta} min` : `Aberta agora · até ${hTxt(emMin(h[1]))}`, falta: `fecha em ${Math.floor(falta / 60)}h${String(falta % 60).padStart(2, "0")}` };
    }
    if (h && min < emMin(h[0])) { const f = emMin(h[0]) - min; return { aberto: false, txt: `Fechada · abre hoje às ${hTxt(emMin(h[0]))}`, falta: `abre em ${Math.floor(f / 60)}h${String(f % 60).padStart(2, "0")}` }; }
    for (let i = 1; i < 8; i++) { const d = (dia + i) % 7, x = N.horarios[d]; if (x) return { aberto: false, txt: `Fechada · abre ${i === 1 ? "amanhã" : DIAS[d]} às ${hTxt(emMin(x[0]))}`, falta: "" }; }
    return { aberto: false, txt: "Fechada", falta: "" };
  }

  /* ---------- relógio de 24 horas ---------- */
  const C = 120, ang = (m) => ((m / 1440) * 360 + 180) * Math.PI / 180; // meio-dia no alto
  const ponto = (m, r) => [C + r * Math.sin(ang(m)), C - r * Math.cos(ang(m))];
  (function marcas() {
    let s = "";
    for (let h = 0; h < 24; h++) {
      const forte = h % 6 === 0, [x1, y1] = ponto(h * 60, forte ? 88 : 93), [x2, y2] = ponto(h * 60, 101);
      s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${forte ? "r-m-forte" : "r-m"}"/>`;
      if (forte) { const [tx, ty] = ponto(h * 60, 79); s += `<text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}" class="r-num">${h}h</text>`; }
    }
    $("#rMarcas").innerHTML = s;
    const h = N.horarios[agora().dia];
    if (h) {
      const a = emMin(h[0]), b = emMin(h[1]), [x1, y1] = ponto(a, 108), [x2, y2] = ponto(b, 108);
      $("#rAberto").setAttribute("d", `M${x1.toFixed(1)} ${y1.toFixed(1)} A108 108 0 ${b - a > 720 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    }
  })();
  function tique() {
    const t = agora(), m = t.min + t.seg / 60, [x, y] = ponto(m, 96);
    const p = $("#rPonteiro"); p.setAttribute("x2", x.toFixed(2)); p.setAttribute("y2", y.toFixed(2));
    $("#rHora").textContent = hhmm(t.min); $("#rSeg").textContent = ":" + String(t.seg).padStart(2, "0");
  }
  function pintaStatus() {
    const s = status();
    $$("[data-status]").forEach((el) => { el.classList.toggle("st-aberto", s.aberto); el.innerHTML = `<i class="st-ponto"></i>${esc(s.txt)}`; });
    $("#rFalta").textContent = s.falta;
  }

  /* ---------- números e letreiro ---------- */
  $("#numNota").textContent = N.nota; $("#numAnos").textContent = N.anos + "+"; $("#numSeg").textContent = N.seguidores;
  $("#fNota").textContent = N.nota; $("#fAval").textContent = N.avaliacoes;
  const itens = ["Musculação", ...N.coletivas.map((c) => c.nome), N.slogan];
  const faixa = itens.map((t) => `<span>${esc(t)}</span><i aria-hidden="true">●</i>`).join("");
  $("#letreiro").innerHTML = faixa + faixa;

  /* ---------- sua rotina ---------- */
  const rot = { dias: new Set([1, 3, 5]), min: 1140 };
  function desenhaDias() {
    $("#rotDias").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
      const fechado = !N.horarios[d];
      return `<button type="button" class="chip" data-dia="${d}" aria-pressed="${rot.dias.has(d)}" ${fechado ? "disabled title='Fechado aos domingos'" : ""}>${DIAS3[d]}${fechado ? "<small>fechado</small>" : ""}</button>`;
    }).join("");
  }
  function desenhaRotina() {
    $("#rotHoraTxt").textContent = hhmm(rot.min);
    $$("#rotDias .chip").forEach((b) => b.setAttribute("aria-pressed", rot.dias.has(+b.dataset.dia)));
    const dias = [1, 2, 3, 4, 5, 6].filter((d) => rot.dias.has(d));
    if (!dias.length) { $("#rotLista").innerHTML = `<li class="rot-vazio">Marque pelo menos um dia.</li>`; $("#rotDica").textContent = ""; return; }
    $("#rotLista").innerHTML = dias.map((d) => {
      const h = N.horarios[d], ab = aberto(d, rot.min);
      if (!ab) {
        const motivo = rot.min < emMin(h[0]) ? `abre às ${hTxt(emMin(h[0]))}` : `fecha às ${hTxt(emMin(h[1]))}`;
        return `<li class="rot-item fechado"><b>${DIAS3[d]}</b><span class="rot-st">Fechada nesse horário</span><small>${DIAS[d]} ${motivo}</small><i class="barra-mov" style="--v:0"></i></li>`;
      }
      const v = mov(d, rot.min), n = nivel(v), resto = emMin(h[1]) - rot.min;
      return `<li class="rot-item n${n}"><b>${DIAS3[d]}</b><span class="rot-st">${NIVEL[n]}</span><small>${resto < 60 ? `fecha em ${resto} min` : "aberta"}${v > .9 ? " · horário de pico" : ""}</small><i class="barra-mov" style="--v:${v}"></i></li>`;
    }).join("");
    // dica: horário mais calmo até 2h de distância, aberto em todos os dias marcados
    const media = (m) => dias.reduce((s, d) => s + (aberto(d, m) ? mov(d, m) : 9), 0) / dias.length;
    const atual = media(rot.min);
    let melhor = null;
    for (let dlt = 30; dlt <= 120; dlt += 30) for (const m of [rot.min - dlt, rot.min + dlt]) {
      if (m < 360 || m > 1290) continue;
      const v = media(m);
      if (v < 2 && nivel(v) < nivel(atual) && (!melhor || v < melhor.v - .05)) melhor = { m, v };
    }
    $("#rotDica").innerHTML = atual >= 2 ? "Nesse horário a academia está fechada em algum dos dias. Puxe a hora para o lado." :
      melhor ? `<b>Dica:</b> às <b>${hTxt(melhor.m)}</b> costuma estar ${NIVEL[nivel(melhor.v)].toLowerCase()}, mais calmo do que às ${hTxt(rot.min)}.` :
      nivel(atual) === 1 ? "<b>Ótima escolha:</b> é um dos horários mais calmos da semana." : "<b>Dica:</b> esse é o horário que você consegue, e o professor está no salão para te ajudar.";
  }
  $("#rotDias").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b || b.disabled) return;
    const d = +b.dataset.dia; rot.dias.has(d) ? rot.dias.delete(d) : rot.dias.add(d); desenhaRotina(); desenhaMapa();
  });
  $("#rotHora").addEventListener("input", (e) => { rot.min = +e.target.value; desenhaRotina(); desenhaMapa(); });

  function desenhaMapa() {
    const t = agora(), hs = []; for (let h = 6; h < 22; h++) hs.push(h);
    let s = `<div class="mg-cab" role="row"><span></span>${hs.map((h) => `<span role="columnheader">${h}h</span>`).join("")}</div>`;
    s += [1, 2, 3, 4, 5, 6].map((d) => `<div class="mg-linha${rot.dias.has(d) ? " sel" : ""}" role="row"><span class="mg-dia" role="rowheader">${DIAS3[d]}</span>${hs.map((h) => {
      const m = h * 60, ab = aberto(d, m), n = ab ? nivel(mov(d, m)) : 0;
      const agoraCel = d === t.dia && Math.floor(t.min / 60) === h, escolhida = rot.dias.has(d) && Math.floor(rot.min / 60) === h;
      return `<button type="button" role="gridcell" class="mg-cel n${n}${agoraCel ? " agora" : ""}${escolhida ? " esc" : ""}" data-d="${d}" data-m="${m}" ${ab ? "" : "disabled"} aria-label="${DIAS[d]} ${h}h: ${ab ? NIVEL[n] : "fechada"}${agoraCel ? " (agora)" : ""}"></button>`;
    }).join("")}</div>`).join("");
    $("#mapaGrade").innerHTML = s;
  }
  $("#mapaGrade").addEventListener("click", (e) => {
    const c = e.target.closest(".mg-cel"); if (!c || c.disabled) return;
    rot.dias.add(+c.dataset.d); rot.min = Math.min(1290, +c.dataset.m); $("#rotHora").value = rot.min; desenhaRotina(); desenhaMapa();
    toast(`${DIAS[+c.dataset.d]} às ${hTxt(rot.min)} marcado`);
  });

  /* ---------- coletivas ---------- */
  $("#colLista").innerHTML = N.coletivas.map((c, i) => `
    <li class="col-item">
      <span class="col-n">${String(i + 1).padStart(2, "0")}</span>
      <div class="col-txt"><h3>${esc(c.nome)}</h3><p>${esc(limpa(c.txt))}</p></div>
      <a class="col-btn" href="#" data-wa data-aula="${esc(c.nome)}">Quero experimentar <span aria-hidden="true">→</span></a>
    </li>`).join("");

  /* ---------- projetos ---------- */
  $("#amigoTxt").textContent = `(− ${reais(N.amigo)} por mês)`;
  $("#exemplo").hidden = !N.planosExemplo;
  function desenhaProjetos() {
    const am = $("#amigo").checked;
    $("#proj").innerHTML = N.projetos.map((p) => {
      const preco = p.preco - (am ? N.amigo : 0), dia = preco * 12 / 365;
      const [int, cent] = preco.toFixed(2).split(".");
      return `<article class="pj${p.selo ? " pj-dest" : ""}">
        ${p.selo ? `<span class="pj-selo">${esc(p.selo)}</span>` : ""}
        <h3>${esc(p.nome)}</h3>
        <p class="pj-txt">${esc(p.txt)}</p>
        <p class="pj-preco"><small>R$</small><b>${int}</b><span>,${cent}<em>/mês</em></span></p>
        <ul class="pj-info">
          <li><b>${reais(dia)}</b> por dia</li>
          <li>${p.meses > 1 ? `${p.meses} meses · ${reais(preco * p.meses)} no total` : "Renova todo mês"}</li>
        </ul>
        <a class="btn ${p.selo ? "btn-am" : "btn-esc"}" href="#" data-wa data-projeto="${p.id}">Quero este projeto</a>
      </article>`;
    }).join("");
  }
  $("#amigo").addEventListener("change", desenhaProjetos);
  $("#diaria").innerHTML = `<p><b>Diária ${reais(N.diaria)}</b> <span>O mesmo valor na recepção, no WhatsApp e aqui. Sem surpresa no balcão.</span></p><a class="btn btn-linha-esc" href="#" data-wa data-msg="diaria">Quero uma diária</a>`;

  /* ---------- aula experimental ---------- */
  const ing = { i: 0, m: null };
  const proximos = (() => {
    const t = agora(), base = Date.UTC(t.ano, t.mes - 1, t.d, 12), lista = [];
    for (let i = 0; lista.length < 6 && i < 10; i++) {
      const dt = new Date(base + i * 864e5), d = dt.getUTCDay(), h = N.horarios[d]; if (!h) continue;
      const slots = []; for (let m = emMin(h[0]); m <= emMin(h[1]) - 60; m += 60) if (i > 0 || m >= t.min + 60) slots.push(m);
      if (slots.length) lista.push({ dt, d, i, slots });
    }
    return lista;
  })();
  const rotuloDia = (p) => (p.i === 0 ? "Hoje" : p.i === 1 ? "Amanhã" : DIAS3[p.d]);
  const dataBR = (dt) => `${String(dt.getUTCDate()).padStart(2, "0")}/${String(dt.getUTCMonth() + 1).padStart(2, "0")}`;
  function desenhaIngresso() {
    const p = proximos[ing.i];
    if (!p.slots.includes(ing.m)) ing.m = p.slots.includes(1140) ? 1140 : p.slots[0];
    $("#ingDias").innerHTML = proximos.map((x, k) => `<button type="button" class="ing-dia" data-k="${k}" aria-pressed="${k === ing.i}"><b>${rotuloDia(x)}</b><small>${dataBR(x.dt)}</small></button>`).join("");
    $("#ingHoras").innerHTML = p.slots.map((m) => { const n = nivel(mov(p.d, m)); return `<button type="button" class="ing-h n${n}" data-m="${m}" aria-pressed="${m === ing.m}">${hTxt(m)}</button>`; }).join("");
    const n = nivel(mov(p.d, ing.m));
    $("#ingMov").innerHTML = `<i class="pt n${n}"></i>${DIAS[p.d]} às ${hTxt(ing.m)} costuma estar <b>${NIVEL[n].toLowerCase()}</b>.`;
    $("#ingResumo").textContent = `${rotuloDia(p)} ${dataBR(p.dt)} · ${hTxt(ing.m)}`;
  }
  $("#ingDias").addEventListener("click", (e) => { const b = e.target.closest(".ing-dia"); if (b) { ing.i = +b.dataset.k; desenhaIngresso(); } });
  $("#ingHoras").addEventListener("click", (e) => { const b = e.target.closest(".ing-h"); if (b) { ing.m = +b.dataset.m; desenhaIngresso(); } });
  $("#ingresso").addEventListener("submit", (e) => {
    e.preventDefault();
    const p = proximos[ing.i], nome = $("#ingNome").value.trim();
    zap(`Olá! Vim pelo site e quero agendar minha aula experimental na Nen's Fit: ${DIAS[p.d]}, ${dataBR(p.dt)}, às ${hTxt(ing.m)}.${nome ? ` Meu nome é ${nome}.` : ""}`);
  });
  $("#ingAgenda").addEventListener("click", () => {
    const p = proximos[ing.i], ini = new Date(p.dt.getTime() - 12 * 36e5 + (ing.m + 180) * 6e4), fim = new Date(ini.getTime() + 36e5);
    const f = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Nen's Fit//Aula experimental//PT", "BEGIN:VEVENT", `UID:${f(ini)}-nensfit`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(ini)}`, `DTEND:${f(fim)}`,
      "SUMMARY:Aula experimental na Nen's Fit", `LOCATION:Nen's Fit Academia\\, ${N.endereco}\\, ${N.bairro}`, "DESCRIPTION:Leve tênis fechado\\, garrafa de água e toalha.",
      "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:Seu treino na Nen's Fit é daqui a 2 horas", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "aula-nens-fit.ics"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast("Lembrete salvo. Abra o arquivo para pôr na agenda.");
  });

  /* ---------- depoimentos, endereço, dúvidas, rodapé ---------- */
  $("#dep").innerHTML = N.depoimentos.map((d) => `<figure class="dp"><span class="estrelas" aria-label="5 estrelas">★★★★★</span><blockquote>“${esc(d.txt)}”</blockquote><figcaption>${esc(d.nome)} <small>no Google</small></figcaption></figure>`).join("");
  $("#notaGoogle").href = N.maps;
  $("#notaGoogle").innerHTML = `<b>${N.nota}</b><span class="estrelas" aria-hidden="true">★★★★★</span><small>${N.avaliacoes} avaliações no Google</small>`;
  $("#endTxt").innerHTML = `<b>${esc(N.endereco)}</b><br>${esc(N.bairro)}<br>CEP ${esc(N.cep)} · Plus Code ${esc(N.plusCode)}`;
  const hoje = agora().dia;
  $("#horas").insertAdjacentHTML("beforeend", "<tbody>" + [1, 2, 3, 4, 5, 6, 0].map((d) => { const h = N.horarios[d]; return `<tr class="${d === hoje ? "hoje" : ""}"><th scope="row">${DIAS[d]}${d === hoje ? " <small>hoje</small>" : ""}</th><td>${h ? `${hTxt(emMin(h[0]))} às ${hTxt(emMin(h[1]))}` : "Fechado"}</td></tr>`; }).join("") + `<tr><th scope="row">feriados</th><td>Fechado</td></tr></tbody>`);
  $("#endRota").href = `https://www.google.com/maps/dir/?api=1&destination=${N.lat},${N.lon}`;
  $("#endFone").href = "tel:+" + N.whatsapp;
  $("#mapa").src = `https://maps.google.com/maps?q=${N.lat},${N.lon}&z=17&output=embed`;
  $("#faq").innerHTML = N.faq.map(([p, r]) => `<details><summary>${esc(p)}</summary><p>${esc(limpa(r))}</p></details>`).join("");
  $("#mote").innerHTML = N.mote.map((l, i) => `<span${i ? ' class="am"' : ""}>${esc(l)}</span>`).join("");
  $("#rodTxt").textContent = `Nen's Fit Academia · ${N.endereco} · ${N.bairro} · ${N.fone}`;
  $("#insta").href = `https://www.instagram.com/${N.instagram}/`; $("#insta").textContent = "@" + N.instagram;
  $("#rodAviso").textContent = `O perfil antigo @${N.instagramAntigo} vai sair do ar. Siga o @${N.instagram} para não perder as novidades.`;

  /* ---------- WhatsApp ---------- */
  const listaDias = (ds) => { const n = ds.map((d) => DIAS[d]); return n.length > 1 ? n.slice(0, -1).join(", ") + " e " + n.at(-1) : n[0]; };
  const MSG = {
    geral: () => "Olá! Vim pelo site e quero saber mais sobre a Nen's Fit.",
    rotina: () => { const ds = [1, 2, 3, 4, 5, 6].filter((d) => rot.dias.has(d)); return ds.length ? `Olá! Vim pelo site e quero começar na Nen's Fit. Consigo treinar ${listaDias(ds)}, por volta das ${hTxt(rot.min)}. Qual projeto vocês me indicam?` : MSG.geral(); },
    idade: () => "Olá! Vim pelo site. Quero começar a treinar com acompanhamento do professor. Como funciona?",
    diaria: () => `Olá! Vim pelo site e quero fazer uma diária (${reais(N.diaria)}). Posso ir hoje?`,
  };
  function zap(msg) {
    const link = `https://wa.me/${N.whatsapp}?text=${encodeURIComponent(msg)}`;
    if (!N.demo) { window.open(link, "_blank", "noopener"); return; }
    $("#demoMsg").textContent = msg; $("#demoAbrir").href = link; $("#demo").showModal();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-wa]"); if (!a) return;
    e.preventDefault();
    if (a.dataset.aula) return zap(`Olá! Vim pelo site e quero experimentar a aula de ${a.dataset.aula} na Nen's Fit. Quais são os dias e horários?`);
    if (a.dataset.projeto) {
      const p = N.projetos.find((x) => x.id === a.dataset.projeto), am = $("#amigo").checked;
      return zap(`Olá! Vim pelo site e quero o ${p.nome} (${reais(p.preco - (am ? N.amigo : 0))}/mês${am ? ", vou levar um amigo" : ""}). Como faço a matrícula?`);
    }
    zap((MSG[a.dataset.msg] || MSG.geral)());
  });
  $("#demoFechar").onclick = () => $("#demo").close();
  $("#demoAbrir").addEventListener("click", () => $("#demo").close());
  $("#demo").addEventListener("click", (e) => { if (e.target.id === "demo") $("#demo").close(); });

  let tT; function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("vis"); clearTimeout(tT); tT = setTimeout(() => el.classList.remove("vis"), 2400); }

  /* ---------- topo, menu, barra ---------- */
  const topo = $("#topo"), menu = $("#menu"), mb = $("#menuBtn");
  const fecha = () => { menu.classList.remove("aberto"); topo.classList.remove("menu-aberto"); mb.setAttribute("aria-expanded", "false"); };
  mb.onclick = () => { const a = !menu.classList.contains("aberto"); menu.classList.toggle("aberto", a); topo.classList.toggle("menu-aberto", a); mb.setAttribute("aria-expanded", a); };
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) fecha(); });
  const rola = () => topo.classList.toggle("solido", scrollY > 30);
  addEventListener("scroll", rola, { passive: true }); rola();
  new IntersectionObserver(([en]) => $("#barra").classList.toggle("some", en.isIntersecting), { threshold: .15 }).observe($("#primeira"));

  /* ---------- revelar ao rolar ---------- */
  $$(".sec-cab, .rot, .mapa-mov, .bento, .col-wrap, .id-txt, .id-fotos, .proj, .pri-txt, .ingresso, .dep, .end-info, .end-mapa, .faq").forEach((el) => el.classList.add("revela"));
  const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("vis"); io.unobserve(en.target); } }), { threshold: .08, rootMargin: "0px 0px -30px 0px" });
  $$(".revela").forEach((el) => io.observe(el));

  /* ---------- começar ---------- */
  desenhaDias(); desenhaRotina(); desenhaMapa(); desenhaProjetos(); desenhaIngresso();
  tique(); setInterval(tique, 1000);
  pintaStatus(); setInterval(pintaStatus, 30000);
})();
