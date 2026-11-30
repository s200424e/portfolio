(() => {
  const D = window.LOJA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = (v) => "R$ " + v.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const bonito = (t) => t.replace(/hamburguers/g, "hambúrgueres").replace(/hamburguer/g, "hambúrguer");
  const ingTexto = (ing) => cap(bonito(ing.join(", ")).replace(/, ([^,]*)$/, " e $1"));

  // índice de itens
  const ITENS = {};
  D.categorias.forEach((c) => c.itens.forEach((i) => { ITENS[i.id] = { ...i, cat: c }; }));
  const forma = (it) => it.forma || it.cat.forma;
  const precoBase = (it) => it.preco ?? it.tamanhos[0][1];

  /* ================= LOGO ================= */
  fetch("img/logo-d.svg").then((r) => r.text()).then((svg) => {
    $$("[data-logo]").forEach((el) => (el.innerHTML = svg));
    const rosa = svg.match(/<path fill="var\(--rosa[^>]+>/);
    const vb = svg.match(/viewBox="([^"]+)"/);
    if (rosa && vb) $("[data-respingo]").innerHTML = `<svg viewBox="${vb[1]}">${rosa[0]}</svg>`;
  }).catch(() => {});

  /* ================= ABERTO / FECHADO (hora de Brasília) ================= */
  const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  function agoraSP() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), min: +p.hour * 60 + +p.minute };
  }
  const hm = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  function situacao() {
    const { dia, min } = agoraSP();
    const a = hm(D.horario.abre), f = hm(D.horario.fecha);
    const abreHoje = D.horario.dias.includes(dia);
    if (abreHoje && min >= a && min < f) return { aberto: true, txt: f - min <= 45 ? `Aberto · fecha em ${f - min} min` : "Aberto · até 00h", dia };
    if (abreHoje && min < a) return { aberto: false, txt: `Fechado · abre hoje às ${D.horario.abre.replace(":00", "h")}`, dia };
    for (let k = 1; k <= 7; k++) {
      const d = (dia + k) % 7;
      if (D.horario.dias.includes(d)) return { aberto: false, txt: `Fechado · abre ${k === 1 ? "amanhã" : DIAS[d]} às ${D.horario.abre.replace(":00", "h")}`, dia };
    }
    return { aberto: false, txt: "Fechado", dia };
  }
  function pintarStatus() {
    const s = situacao();
    const el = $("#status");
    el.className = "status " + (s.aberto ? "aberto" : "fechado");
    el.lastElementChild.textContent = s.txt;
    return s;
  }
  pintarStatus(); setInterval(pintarStatus, 60000);

  /* ================= HERO: lanche que se monta ================= */
  const destaques = ["x-tudo-2", "especial-deusinha", "x-bacon", "mega", "dog-leia"].map((id) => ITENS[id]).filter(Boolean);
  let hAtual = 0, hTimer;
  const pontos = $("#pontos");
  destaques.forEach((it, i) => {
    const b = document.createElement("button");
    b.setAttribute("role", "tab"); b.setAttribute("aria-label", it.nome);
    b.onclick = () => { mostrarHero(i); reiniciaHero(); };
    pontos.append(b);
  });
  function mostrarHero(i) {
    hAtual = i;
    const it = destaques[i];
    $("#lancheHero").innerHTML = Lanche.svg(it.ing, { forma: forma(it), anim: true }).svg;
    $("#etqCat").textContent = it.selo || it.cat.nome;
    $("#etqNome").textContent = it.nome;
    $("#etqIng").textContent = ingTexto(it.ing);
    $("#etqPreco").textContent = brl(it.preco);
    $$("button", pontos).forEach((b, k) => b.setAttribute("aria-selected", k === i));
  }
  const reiniciaHero = () => { clearInterval(hTimer); hTimer = setInterval(() => mostrarHero((hAtual + 1) % destaques.length), 5200); };
  $("#etqBtn").onclick = () => abrirFicha(destaques[hAtual].id);
  mostrarHero(0); reiniciaHero();
  document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(hTimer) : reiniciaHero()));

  /* ================= PROMOÇÃO DO DIA ================= */
  const promo = D.promocoes.find((p) => p.dia === agoraSP().dia);
  if (promo) {
    const el = $("#promo");
    el.innerHTML = `<div><b>Hoje: ${esc(promo.titulo)}</b><p>${esc(promo.texto)}</p></div>${promo.item ? `<button class="btn">Pedir</button>` : ""}`;
    el.hidden = false;
    if (promo.item) $("button", el).onclick = () => abrirFicha(promo.item);
  }

  /* ================= CARDÁPIO ================= */
  function visual(it) {
    if (it.foto) return `<img src="${it.foto}" alt="" loading="lazy">`;
    if (it.ing && forma(it)) return Lanche.svg(it.ing, { forma: forma(it) }).svg;
    return Lanche.icone(it.icone || it.cat.icone);
  }
  function montarCardapio() {
    $("#abas").innerHTML = D.categorias.map((c) => `<a href="#cat-${c.id}" data-cat="${c.id}">${esc(c.nome)}</a>`).join("");
    $("#secoes").innerHTML = D.categorias.map((c) => {
      const corpo = c.lista
        ? `<ul class="lista">${c.itens.map((it) => `<li data-id="${it.id}" data-busca="${esc((it.nome + " " + c.nome).toLowerCase())}"><span class="lic">${Lanche.icone(it.icone)}</span><span class="ln">${esc(it.nome)}<small>${brl(it.preco)}</small></span><span class="stepper" data-rapido="${it.id}"><button type="button" data-d="-1" aria-label="Tirar um ${esc(it.nome)}">−</button><output>0</output><button type="button" data-d="1" aria-label="Adicionar ${esc(it.nome)}">+</button></span></li>`).join("")}</ul>`
        : `<div class="grade">${c.itens.map((it) => `
          <button class="item" data-id="${it.id}" data-busca="${esc((it.nome + " " + c.nome + " " + (it.ing || []).join(" ") + " " + (it.desc || "") + (it.sabores ? " " + D.sabores.join(" ") : "")).toLowerCase())}">
            <span class="i-txt">
              ${it.selo ? `<span class="selo-item">${esc(it.selo)}</span>` : ""}
              <h4>${esc(it.nome)}</h4>
              <p>${esc(it.desc || (it.ing ? ingTexto(it.ing) : it.sabores ? D.sabores.join(", ") : ""))}</p>
            </span>
            <span class="vis">${visual(ITENS[it.id])}</span>
            <span class="i-pe"><span class="preco">${it.aPartir || it.tamanhos ? "<small>a partir de</small>" : ""}${brl(precoBase(it))}</span><span class="mais" aria-hidden="true">+</span></span>
          </button>`).join("")}</div>`;
      return `<section class="secao" id="cat-${c.id}" data-cat="${c.id}"><h3>${esc(c.nome)} <small>${c.itens.length} ${c.itens.length > 1 ? "opções" : "opção"}</small></h3>${c.nota ? `<p class="nota">${esc(c.nota)}</p>` : ""}${corpo}</section>`;
    }).join("");

    $$(".item").forEach((b) => (b.onclick = () => abrirFicha(b.dataset.id)));
    $$("[data-rapido]").forEach((st) => st.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const id = st.dataset.rapido;
      const it = ITENS[id];
      const chave = id;
      const linha = sacola.find((l) => l.chave === chave);
      if (+b.dataset.d > 0) { if (linha) linha.qtd++; else sacola.push({ chave, id, nome: (it.cat.id === "espeto" ? "Espetinho de " : "") + it.nome, unit: it.preco, qtd: 1, det: [] }); toast(`${it.nome} na sacola`); }
      else if (linha) { linha.qtd--; if (linha.qtd <= 0) sacola.splice(sacola.indexOf(linha), 1); }
      salvar();
    }));

    // aba ativa conforme a rolagem
    const obs = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) {
        $$("#abas a").forEach((a) => a.classList.toggle("ativa", a.dataset.cat === e.target.dataset.cat));
        const a = $(`#abas a[data-cat="${e.target.dataset.cat}"]`);
        if (a) $("#abas").scrollTo({ left: a.offsetLeft - 18, behavior: "smooth" });
      }
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$(".secao").forEach((s) => obs.observe(s));
  }
  montarCardapio();

  // busca
  $("#busca").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    let algum = false;
    $$(".secao").forEach((s) => {
      let n = 0;
      $$("[data-busca]", s).forEach((el) => {
        const ok = !q || el.dataset.busca.normalize("NFD").replace(/[̀-ͯ]/g, "").includes(q);
        el.hidden = !ok; if (ok) n++;
      });
      s.hidden = n === 0; if (n) algum = true;
    });
    $("#vazio").hidden = algum;
  });

  /* ================= FICHA DO ITEM ================= */
  const ficha = $("#ficha");
  let F = null; // estado da ficha
  function abrirFicha(id) {
    const it = ITENS[id]; if (!it) return;
    F = { it, qtd: 1, extras: {}, sem: [], tam: it.tamanhos ? 0 : null, sabor: it.sabores ? D.sabores[0] : null, espeto: it.escolheEspeto ? ITENS["esp-contra-file"].nome : null, keys: null };
    $("#fCat").textContent = it.cat.nome;
    $("#fNome").textContent = it.nome;
    $("#fDesc").textContent = it.desc || (it.ing ? ingTexto(it.ing) : "");
    $("#fObs").value = "";
    let h = "";
    if (it.ing) {
      const tiraveis = it.ing.filter((t) => { const r = Lanche.ler(t, forma(it)); return r && !["carne"].includes(r.tipo) && !(forma(it) === "dog" && r.tipo === "salsicha"); });
      if (tiraveis.length) h += `<div class="grupo"><p>O que vai no seu <small>toque para tirar</small></p><div class="tags">${tiraveis.map((t) => `<button type="button" class="tag sem" aria-pressed="true" data-sem="${Lanche.ler(t, forma(it)).tipo}" data-nome="${esc(bonito(t))}">${esc(cap(bonito(t)))}</button>`).join("")}</div></div>`;
    }
    if (it.cat.adicionais) h += `<div class="grupo"><p>Turbinar <small>adicionais</small></p><div class="extras">${D.adicionais.map((a) => `<div class="extra"><span>${esc(a.nome)}</span><small>+ ${brl(a.preco)}</small><span class="stepper zero" data-extra="${a.id}"><button type="button" data-d="-1" aria-label="Menos ${esc(a.nome)}">−</button><output>0</output><button type="button" data-d="1" aria-label="Mais ${esc(a.nome)}">+</button></span></div>`).join("")}</div></div>`;
    if (it.tamanhos) h += `<div class="grupo"><p>Tamanho</p><div class="seg" data-grupo="tam">${it.tamanhos.map(([t, p], i) => `<button type="button" aria-pressed="${i === 0}" data-v="${i}">${esc(t)}<small>${brl(p)}</small></button>`).join("")}</div></div>`;
    if (it.sabores) h += `<div class="grupo"><p>Sabor</p><div class="tags" data-grupo="sabor">${D.sabores.map((s, i) => `<button type="button" class="tag" aria-pressed="${i === 0}" data-v="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>`;
    if (it.escolheEspeto) h += `<div class="grupo"><p>Qual espetinho?</p><div class="tags" data-grupo="espeto">${D.categorias.find((c) => c.id === "espeto").itens.map((e, i) => `<button type="button" class="tag" aria-pressed="${i === 0}" data-v="${esc(e.nome)}">${esc(e.nome)}</button>`).join("")}</div></div>`;
    $("#fOpcoes").innerHTML = h;
    desenharFicha(true);
    atualizarFicha();
    ficha.showModal();
    $(".ficha-corpo").scrollTop = 0;
  }
  function desenharFicha(primeira) {
    const it = F.it, vis = $("#fVis");
    if (it.ing && !(it.foto && primeira && false)) {
      const r = Lanche.svg(it.ing, { forma: forma(it), extras: F.extras, sem: F.sem, anim: primeira ? true : F.keys });
      vis.innerHTML = r.svg; F.keys = r.keys;
    } else vis.innerHTML = it.foto ? `<img src="${it.foto}" alt="">` : `<div class="ic">${Lanche.icone(it.icone || it.cat.icone)}</div>`;
  }
  function unitFicha() {
    const it = F.it;
    let u = F.tam !== null ? it.tamanhos[F.tam][1] : it.preco;
    D.adicionais.forEach((a) => (u += (F.extras[a.id] || 0) * a.preco));
    return u;
  }
  function atualizarFicha() {
    $("#fQtd").textContent = F.qtd;
    $("#fTotal").textContent = brl(unitFicha() * F.qtd);
  }
  $("#fOpcoes").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.sem) {
      const on = b.getAttribute("aria-pressed") === "true";
      b.setAttribute("aria-pressed", !on);
      F.sem = $$("[data-sem]", ficha).filter((x) => x.getAttribute("aria-pressed") === "false").map((x) => x.dataset.sem);
      desenharFicha();
    } else if (b.closest("[data-extra]")) {
      const st = b.closest("[data-extra]"), id = st.dataset.extra;
      F.extras[id] = Math.max(0, Math.min(5, (F.extras[id] || 0) + +b.dataset.d));
      $("output", st).textContent = F.extras[id];
      st.classList.toggle("zero", !F.extras[id]);
      desenharFicha();
    } else if (b.closest("[data-grupo]")) {
      const g = b.closest("[data-grupo]");
      $$("button", g).forEach((x) => x.setAttribute("aria-pressed", x === b));
      if (g.dataset.grupo === "tam") F.tam = +b.dataset.v;
      if (g.dataset.grupo === "sabor") F.sabor = b.dataset.v;
      if (g.dataset.grupo === "espeto") F.espeto = b.dataset.v;
    }
    atualizarFicha();
  });
  $(".ficha-pe .stepper").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    F.qtd = Math.max(1, Math.min(20, F.qtd + +b.dataset.q)); atualizarFicha();
  });
  ficha.addEventListener("click", (e) => { if (e.target === ficha) ficha.close(); });
  $("#fAdd").onclick = () => {
    const it = F.it, det = [];
    let nome = it.nome;
    if (F.tam !== null) nome += ` (${it.tamanhos[F.tam][0]})`;
    if (F.sabor) nome += ` de ${F.sabor}`;
    if (F.espeto) det.push(`Espeto: ${F.espeto}`);
    $$("[data-sem]", ficha).filter((x) => x.getAttribute("aria-pressed") === "false").forEach((x) => det.push(`sem ${x.dataset.nome}`));
    D.adicionais.forEach((a) => { const n = F.extras[a.id]; if (n) det.push(`+ ${n > 1 ? n + "x " : ""}${a.nome}`); });
    const obs = $("#fObs").value.trim(); if (obs) det.push(`Obs.: ${obs}`);
    const chave = [it.id, nome, ...det].join("|");
    const linha = sacola.find((l) => l.chave === chave);
    if (linha) linha.qtd += F.qtd; else sacola.push({ chave, id: it.id, nome, unit: +unitFicha().toFixed(2), qtd: F.qtd, det });
    salvar(); ficha.close(); toast(`${F.qtd > 1 ? F.qtd + "x " : ""}${nome} na sacola`);
    $("#abrirSacola").classList.remove("pula"); void $("#abrirSacola").offsetWidth; $("#abrirSacola").classList.add("pula");
  };

  /* ================= SACOLA ================= */
  let sacola = [];
  try { sacola = JSON.parse(localStorage.getItem("dburguer-sacola") || "[]"); } catch (e) {}
  const total = () => sacola.reduce((s, l) => s + l.unit * l.qtd, 0);
  const qtdTotal = () => sacola.reduce((s, l) => s + l.qtd, 0);
  function salvar() {
    localStorage.setItem("dburguer-sacola", JSON.stringify(sacola));
    pintarSacola();
  }
  function pintarSacola() {
    const n = qtdTotal();
    $("#qtdTopo").textContent = n; $("#qtdTopo").classList.toggle("tem", n > 0);
    $("#barraSacola").hidden = n === 0;
    $("#bsQtd").textContent = n; $("#bsTotal").textContent = brl(total());
    // passos rápidos da lista
    $$("[data-rapido]").forEach((st) => {
      const l = sacola.find((x) => x.chave === st.dataset.rapido);
      $("output", st).textContent = l ? l.qtd : 0; st.classList.toggle("zero", !l);
    });
    // selo "na sacola" nos cartões
    $$(".item").forEach((b) => {
      const q = sacola.filter((l) => l.id === b.dataset.id).reduce((s, l) => s + l.qtd, 0);
      let tag = $(".na-sacola", b);
      if (q && !tag) { tag = document.createElement("span"); tag.className = "na-sacola"; $(".i-pe", b).insertBefore(tag, $(".mais", b)); }
      if (tag) { if (q) tag.textContent = `${q} na sacola`; else tag.remove(); }
    });
    // gaveta
    $("#sItens").innerHTML = sacola.map((l, i) => `<li><h4>${l.qtd}x ${esc(l.nome)}</h4><span class="val">${brl(l.unit * l.qtd)}</span><span class="det">${l.det.map(esc).join("<br>")}</span><span class="stepper" data-linha="${i}"><button type="button" data-d="-1" aria-label="Menos">−</button><output>${l.qtd}</output><button type="button" data-d="1" aria-label="Mais">+</button></span></li>`).join("");
    $("#sVazia").hidden = n > 0;
    $("#sForm").hidden = n === 0; $("#sPe").hidden = n === 0;
    const temBebida = sacola.some((l) => ["bebidas", "sucos"].includes(ITENS[l.id]?.cat.id));
    $("#upsell").hidden = n === 0 || temBebida;
    contas();
  }
  $("#sItens").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const l = sacola[+b.closest("[data-linha]").dataset.linha];
    l.qtd += +b.dataset.d; if (l.qtd <= 0) sacola.splice(sacola.indexOf(l), 1);
    salvar();
  });
  $("#upsellItens").innerHTML = ["coca-600", "refri-lata", "refri-2l", "cerveja"].map((id) => `<button type="button" class="tag" data-up="${id}">${esc(ITENS[id].nome)} · ${brl(ITENS[id].preco)}</button>`).join("");
  $("#upsellItens").addEventListener("click", (e) => {
    const b = e.target.closest("[data-up]"); if (!b) return;
    const it = ITENS[b.dataset.up];
    sacola.push({ chave: it.id, id: it.id, nome: it.nome, unit: it.preco, qtd: 1, det: [] }); salvar();
  });

  // formulário
  $("#pagtos").innerHTML = D.pagamentos.map((p, i) => `<label><input type="radio" name="pag" value="${esc(p)}" ${i === 0 ? "checked" : ""}><span>${esc(p.replace(" (maquininha)", ""))}</span></label>`).join("");
  if (D.taxas.length) {
    $("#campoRegiao").hidden = false;
    $("#cRegiao").innerHTML = `<option value="">Escolha a sua região</option>` + D.taxas.map((t, i) => `<option value="${i}">${esc(t.nome)} · ${t.taxa ? brl(t.taxa) : "grátis"}</option>`).join("");
  }
  const tipo = () => $("input[name=tipo]:checked").value;
  const pag = () => $("input[name=pag]:checked").value;
  function taxa() { if (tipo() !== "entrega" || !D.taxas.length) return null; const i = $("#cRegiao").value; return i === "" ? null : D.taxas[+i].taxa; }
  function contas() {
    const t = taxa();
    $("#blocoEntrega").hidden = tipo() !== "entrega";
    $("#campoMesa").hidden = tipo() !== "salao";
    $("#linhaTaxa").hidden = tipo() !== "entrega";
    $("#sTaxa").textContent = t === null ? "a combinar" : t ? brl(t) : "grátis";
    $("#sSub").textContent = brl(total());
    $("#sTotal").textContent = brl(total() + (t || 0)) + (tipo() === "entrega" && t === null ? " + entrega" : "");
    $("#campoTroco").hidden = pag() !== "Dinheiro";
    const s = situacao();
    const av = $("#avisoFechado");
    av.hidden = s.aberto;
    if (!s.aberto) av.textContent = `${s.txt.replace("Fechado · ", "Estamos fechados agora. A cozinha ")}. Você pode mandar o pedido e a gente confirma quando abrir.`;
  }
  $("#sForm").addEventListener("change", contas);

  // lembrar dados do cliente
  const CLI = "dburguer-cliente";
  try { const c = JSON.parse(localStorage.getItem(CLI) || "{}"); ["cNome", "cEnd", "cRef"].forEach((k) => c[k] && ($("#" + k).value = c[k])); if (c.tipo) $(`input[name=tipo][value="${c.tipo}"]`).checked = true; if (c.pag && $(`input[name=pag][value="${c.pag}"]`)) $(`input[name=pag][value="${c.pag}"]`).checked = true; } catch (e) {}

  const sacolaDlg = $("#sacola");
  const abrirSacola = () => { pintarSacola(); sacolaDlg.showModal(); };
  $("#abrirSacola").onclick = abrirSacola;
  $("#barraSacola").onclick = abrirSacola;
  $("#fecharSacola").onclick = () => sacolaDlg.close();
  sacolaDlg.addEventListener("click", (e) => { if (e.target === sacolaDlg) sacolaDlg.close(); });
  $("#irCardapio").onclick = () => { sacolaDlg.close(); location.hash = "#cardapio"; };

  /* ================= MENSAGEM DO PEDIDO ================= */
  function mensagem() {
    const t = taxa(), tp = tipo();
    const L = [`🍔 *Pedido D'Burguer*`, ``, `👤 *${$("#cNome").value.trim()}*`];
    if (tp === "entrega") {
      L.push(`🛵 *Entrega*`, `📍 ${$("#cEnd").value.trim()}`);
      if ($("#cRef").value.trim()) L.push(`↳ Ref.: ${$("#cRef").value.trim()}`);
      if (t !== null) L.push(`Região: ${D.taxas[+$("#cRegiao").value].nome}`);
    } else if (tp === "retirada") L.push(`🥡 *Vou buscar no balcão*`);
    else L.push(`🍽️ *Comer no salão*${$("#cMesa").value.trim() ? " · mesa " + $("#cMesa").value.trim() : ""}`);
    L.push(``, `*Itens*`);
    sacola.forEach((l) => {
      L.push(`• ${l.qtd}x ${l.nome} — ${brl(l.unit * l.qtd)}`);
      l.det.forEach((d) => L.push(`   ${d}`));
    });
    L.push(``, `Subtotal: ${brl(total())}`);
    if (tp === "entrega") L.push(t === null ? `Entrega: a combinar` : `Entrega: ${t ? brl(t) : "grátis"}`);
    L.push(`*Total: ${brl(total() + (t || 0))}*${tp === "entrega" && t === null ? " + entrega" : ""}`);
    let pg = `💳 Pagamento: ${pag()}`;
    if (pag() === "Dinheiro" && $("#cTroco").value.trim()) pg += ` (troco para R$ ${$("#cTroco").value.trim()})`;
    L.push(pg);
    return L.join("\n");
  }
  function abrirZap(texto) {
    const link = `https://api.whatsapp.com/send?phone=${D.whatsapp}&text=${encodeURIComponent(texto)}`;
    if (!D.demo) { window.open(link, "_blank", "noopener"); return; }
    $("#demoMsg").textContent = texto; $("#demoAbrir").href = link; $("#demo").showModal();
  }
  $("#enviar").onclick = () => {
    const nome = $("#cNome"), end = $("#cEnd");
    let erro = null;
    [nome, end].forEach((x) => x.closest(".campo").classList.remove("erro"));
    if (!nome.value.trim()) erro = nome;
    else if (tipo() === "entrega" && !end.value.trim()) erro = end;
    if (erro) { erro.closest(".campo").classList.add("erro"); erro.focus(); toast(erro === nome ? "Diz seu nome pra gente 😉" : "Falta o endereço da entrega"); return; }
    localStorage.setItem(CLI, JSON.stringify({ cNome: nome.value.trim(), cEnd: end.value.trim(), cRef: $("#cRef").value.trim(), tipo: tipo(), pag: pag() }));
    localStorage.setItem("dburguer-ultimo", JSON.stringify(sacola));
    abrirZap(mensagem());
  };
  $("#demoFechar").onclick = () => $("#demo").close();
  $("#demo").addEventListener("click", (e) => { if (e.target.id === "demo") $("#demo").close(); });

  // pedir o de sempre
  try {
    const ult = JSON.parse(localStorage.getItem("dburguer-ultimo") || "null");
    if (ult && ult.length) {
      const b = $("#repetir"); b.hidden = false;
      b.onclick = () => { sacola = ult.filter((l) => ITENS[l.id]); salvar(); abrirSacola(); };
    }
  } catch (e) {}

  /* ================= LINKS, MAPA, HORÁRIO, FAQ ================= */
  $$("[data-zap]").forEach((a) => {
    a.href = `https://api.whatsapp.com/send?phone=${D.whatsapp}&text=${encodeURIComponent("Olá, D'Burguer! Vim pelo site 🍔")}`;
    a.target = "_blank"; a.rel = "noopener";
  });
  $("#insta").href = `https://instagram.com/${D.instagram}`;
  $("#endereco").textContent = D.endereco;
  $("#comoChegar").href = D.mapaLink;
  $("#avaliar").href = D.avaliarLink;
  $("#mapa").src = `https://maps.google.com/maps?q=${D.geo.lat},${D.geo.lng}&z=16&hl=pt-BR&output=embed`;
  const hoje = agoraSP().dia;
  $("#horas").innerHTML = [3, 4, 5, 6, 0, 1, 2].map((d) => {
    const abre = D.horario.dias.includes(d);
    return `<tr class="${d === hoje ? "hoje" : ""} ${abre ? "" : "folga"}"><td>${cap(DIAS[d])}${d === hoje ? " · hoje" : ""}</td><td>${abre ? "18h às 00h" : "fechado"}</td></tr>`;
  }).join("");
  $("#faq").innerHTML = D.faq.map(([p, r]) => `<details><summary>${esc(p)}</summary><p>${esc(r)}</p></details>`).join("");

  /* ================= TOAST ================= */
  let tT;
  function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(tT); tT = setTimeout(() => el.classList.remove("on"), 1800); }

  pintarSacola();
})();
