/* Vancobs Boutique — vitrine, ficha, looks, sacola e pedido pelo WhatsApp */
(() => {
  const L = window.LOJA, P = window.PRODUTOS, C = window.CATEGORIAS, LOOKS = window.LOOKS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const porId = id => P.find(p => p.id === id);
  const pix = n => n * (1 - L.descontoPix);
  const nomeCat = id => (C.find(c => c.id === id) || {}).nome || "";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- desenho do frasco (perfumes Dubai's) ---------- */
  let nSvg = 0;
  function frasco(p, fundo = true) {
    const f = p.frasco, id = "g" + (nSvg++);
    return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(p.nome)}">
      <defs>
        <linearGradient id="${id}v" x1="0" x2="1"><stop offset="0" stop-color="${f.vidro}" stop-opacity=".95"/><stop offset=".45" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="${f.vidro}"/></linearGradient>
        <linearGradient id="${id}l" x1="0" x2="1"><stop offset="0" stop-color="${f.liquido}"/><stop offset=".5" stop-color="${f.liquido}" stop-opacity=".75"/><stop offset="1" stop-color="${f.liquido}"/></linearGradient>
        <linearGradient id="${id}t" x1="0" x2="1"><stop offset="0" stop-color="${f.tampa}"/><stop offset=".4" stop-color="#fff6dc"/><stop offset="1" stop-color="${f.tampa}"/></linearGradient>
        <radialGradient id="${id}f" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#fbf6ef"/><stop offset="1" stop-color="#e6dacb"/></radialGradient>
      </defs>
      ${fundo ? `<rect width="300" height="400" fill="url(#${id}f)"/><ellipse cx="150" cy="352" rx="92" ry="12" fill="#000" opacity=".12"/>` : ""}
      <path d="M126 70h48l-4 30h-40z" fill="url(#${id}t)"/>
      <path d="M150 14c16 16 26 30 26 42a26 26 0 0 1-52 0c0-12 10-26 26-42z" fill="url(#${id}t)"/>
      <rect x="120" y="96" width="60" height="16" rx="3" fill="url(#${id}t)"/>
      <path d="M150 110 L236 196 L150 352 L64 196 Z" fill="url(#${id}v)" stroke="${f.tampa}" stroke-width="2"/>
      <path d="M150 170 L210 220 L150 340 L90 220 Z" fill="url(#${id}l)" opacity=".85"/>
      <path d="M150 110 L236 196 L150 196 Z" fill="#fff" opacity=".18"/>
      <rect x="104" y="226" width="92" height="40" rx="4" fill="#fffdf9" opacity=".92"/>
      <text x="150" y="243" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="13" letter-spacing="2" fill="#1b1714">${esc(f.rotulo)}</text>
      <text x="150" y="258" text-anchor="middle" font-family="Jost, sans-serif" font-size="7" letter-spacing="3" fill="#8a7264">EAU DE PARFUM</text>
    </svg>`;
  }
  const foto = (nome, alt = "", lazy = true) => `<img src="img/${nome}.webp" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""}>`;
  const capa = (p, alt) => p.fotos ? foto(p.fotos[0], alt) : frasco(p);

  /* ---------- preços em textos soltos ---------- */
  $$(".js-preco").forEach(el => { const p = porId(el.dataset.id); if (p) el.textContent = brl(p.preco); });

  /* ---------- categorias ---------- */
  const filtroDe = (cat, p) => cat === "todos" || (cat === "luxo" ? p.luxo : p.cat === cat);
  $("#cats").innerHTML = C.filter(c => c.id !== "todos").map(c => {
    const n = P.filter(p => filtroDe(c.id, p)).length;
    let img;
    if (c.id === "perfumes") img = frasco(porId("perfume-vanilla"));
    else if (c.id === "luxo") img = foto("vestido-2", "");
    else img = foto(c.capa, "");
    return `<button class="cat" data-cat="${c.id}"><div class="cat__img">${img}</div><span>${c.nome}</span><small>${n} ${n === 1 ? "peça" : "peças"}</small></button>`;
  }).join("");
  $$(".cat").forEach(b => b.addEventListener("click", () => { escolherFiltro(b.dataset.cat); $("#loja").scrollIntoView({ behavior: "smooth" }); }));

  /* ---------- loja ---------- */
  let filtro = "todos", termo = "", ordem = "destaque";
  $("#filtros").innerHTML = C.map(c => {
    const n = P.filter(p => filtroDe(c.id, p)).length;
    return `<button class="filtro" role="tab" data-cat="${c.id}" aria-selected="${c.id === "todos"}">${c.nome}<sup>${n}</sup></button>`;
  }).join("");
  $$(".filtro").forEach(b => b.addEventListener("click", () => escolherFiltro(b.dataset.cat)));
  function escolherFiltro(cat) {
    filtro = cat;
    $$(".filtro").forEach(b => b.setAttribute("aria-selected", b.dataset.cat === cat));
    desenharGrade();
  }
  $("#busca").addEventListener("input", e => { termo = e.target.value.trim().toLowerCase(); desenharGrade(); });
  $("#ordem").addEventListener("change", e => { ordem = e.target.value; desenharGrade(); });
  if (!L.avisoPrecos) $("#avisoPrecos").hidden = true;

  const semAcento = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function desenharGrade() {
    let lista = P.filter(p => filtroDe(filtro, p));
    if (termo) {
      const t = semAcento(termo);
      lista = lista.filter(p => semAcento(p.nome + " " + p.cor + " " + nomeCat(p.cat) + " " + (p.selos || []).join(" ")).includes(t));
    }
    if (ordem === "menor") lista = [...lista].sort((a, b) => a.preco - b.preco);
    if (ordem === "maior") lista = [...lista].sort((a, b) => b.preco - a.preco);
    $("#vazio").hidden = lista.length > 0;
    $("#grade").innerHTML = lista.map((p, i) => `
      <article class="card" style="animation-delay:${i * 45}ms">
        <div class="card__midia">
          <button class="card__foto js-abrir" data-id="${p.id}" aria-label="Ver ${esc(p.nome)}">
            ${p.fotos ? foto(p.fotos[0], p.nome) + (p.fotos[1] ? foto(p.fotos[1], "") : "") : frasco(p)}
          </button>
          <div class="card__selos">${(p.selos || []).map(s => `<span class="selo${s === "Linha Luxo" ? " selo--luxo" : ""}">${s}</span>`).join("")}</div>
          <div class="card__rapido">
            <small>${p.tamanhos.length > 1 ? "Adicionar tamanho" : "Adicionar à sacola"}</small>
            ${p.tamanhos.map(t => `<button class="tam-rapido" data-id="${p.id}" data-tam="${t}">${t}</button>`).join("")}
          </div>
        </div>
        <div class="card__corpo">
          <div>
            <button class="card__nome js-abrir" data-id="${p.id}">${p.nome}</button>
            <p class="card__cor">${p.cor} · ${p.tamanhos.join(" ")}</p>
          </div>
          <p class="card__preco"><b>${brl(p.preco)}</b><small>${brl(pix(p.preco))} no Pix</small></p>
        </div>
      </article>`).join("");
    $$("#grade .js-abrir").forEach(b => b.addEventListener("click", () => abrirFicha(b.dataset.id)));
    $$("#grade .tam-rapido").forEach(b => b.addEventListener("click", () => {
      adicionar(b.dataset.id, b.dataset.tam, 1);
      avisar(`${porId(b.dataset.id).nome} (${b.dataset.tam}) foi para a sacola`);
    }));
  }
  desenharGrade();

  /* ---------- ficha do produto ---------- */
  let atual = null, tamAtual = null, qtd = 1, ultimoFoco = null;
  function abrirFicha(id) {
    atual = porId(id); if (!atual) return;
    ultimoFoco = document.activeElement;
    tamAtual = atual.tamanhos.length === 1 ? atual.tamanhos[0] : null; qtd = 1;
    $("#fichaCat").textContent = nomeCat(atual.cat) + (atual.luxo ? " · Linha Luxo" : "");
    $("#fichaNome").textContent = atual.nome;
    $("#fichaPreco").innerHTML = `${brl(atual.preco)}<small>${brl(pix(atual.preco))} no Pix · ou ${L.parcelas}x de ${brl(atual.preco / L.parcelas)} sem juros</small>`;
    $("#fichaDesc").textContent = atual.desc;
    $("#qtd").textContent = qtd;
    $("#guia").hidden = true;
    $("#abrirGuia").hidden = !atual.tamanhos.includes("M");
    $("#fichaTam").innerHTML = atual.tamanhos.map(t => `<button type="button" data-tam="${t}" aria-pressed="${t === tamAtual}">${t}</button>`).join("");
    $$("#fichaTam button").forEach(b => b.addEventListener("click", () => {
      tamAtual = b.dataset.tam;
      $$("#fichaTam button").forEach(x => x.setAttribute("aria-pressed", x === b));
    }));
    if (atual.fotos) {
      mostrarFoto(0);
      $("#fichaMinis").innerHTML = atual.fotos.length > 1 ? atual.fotos.map((f, i) => `<button type="button" data-i="${i}" aria-label="Foto ${i + 1}" aria-current="${i === 0}">${foto(f, "")}</button>`).join("") : "";
      $$("#fichaMinis button").forEach(b => b.addEventListener("click", () => mostrarFoto(+b.dataset.i)));
    } else {
      $("#fichaFoto").innerHTML = frasco(atual);
      $("#fichaMinis").innerHTML = "";
    }
    $("#ficha").hidden = false;
    document.body.style.overflow = "hidden";
    $("#ficha .fechar").focus();
  }
  function mostrarFoto(i) {
    $("#fichaFoto").innerHTML = foto(atual.fotos[i], atual.nome, false);
    $$("#fichaMinis button").forEach(b => b.setAttribute("aria-current", +b.dataset.i === i));
  }
  function fecharFicha() {
    $("#ficha").hidden = true; document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }
  $$("[data-fechar]").forEach(b => b.addEventListener("click", fecharFicha));
  $("#abrirGuia").addEventListener("click", () => { $("#guia").hidden = !$("#guia").hidden; });
  $("#menos").addEventListener("click", () => { qtd = Math.max(1, qtd - 1); $("#qtd").textContent = qtd; });
  $("#mais").addEventListener("click", () => { qtd = Math.min(9, qtd + 1); $("#qtd").textContent = qtd; });
  function exigeTamanho() {
    if (tamAtual) return true;
    const t = $("#fichaTam"); t.classList.remove("erro"); void t.offsetWidth; t.classList.add("erro");
    avisar("Escolha o tamanho primeiro");
    return false;
  }
  $("#adicionar").addEventListener("click", () => {
    if (!exigeTamanho()) return;
    adicionar(atual.id, tamAtual, qtd);
    fecharFicha();
    avisar(`${atual.nome} (${tamAtual}) foi para a sacola`);
  });
  $("#pedirSo").addEventListener("click", () => {
    if (!exigeTamanho()) return;
    const msg = `Oi, Vancobs! Vi no site e quero:\n\n• ${qtd}x ${atual.nome} — tamanho ${tamAtual} — ${brl(atual.preco * qtd)}\n\nTem disponível? 💛`;
    abrirWhats(msg);
  });
  $$(".js-abrir").forEach(b => { if (!b.closest("#grade")) b.addEventListener("click", () => abrirFicha(b.dataset.id)); });

  /* ---------- looks ---------- */
  $("#pctLook").textContent = Math.round(L.descontoLook * 100) + "%";
  $("#looksLista").innerHTML = LOOKS.map(look => {
    const itens = look.itens.map(porId);
    const soma = itens.reduce((s, p) => s + p.preco, 0);
    return `<article class="look revelar" data-look="${look.id}">
      <div class="look__foto">${foto(look.foto, look.nome)}<span>${look.nome}</span></div>
      <div class="look__corpo">
        <h3>${look.nome}</h3>
        <p>${look.frase}</p>
        <ul class="look__itens">
          ${itens.map(p => `<li class="look__item">
            ${p.fotos ? foto(p.fotos[0], "") : frasco(p)}
            <span>${p.nome}<br><small>${brl(p.preco)}</small></span>
            ${p.tamanhos.length > 1 ? `<select data-id="${p.id}" aria-label="Tamanho de ${esc(p.nome)}">${p.tamanhos.map(t => `<option>${t}</option>`).join("")}</select>` : `<small>${p.tamanhos[0]}</small>`}
          </li>`).join("")}
        </ul>
        <div class="look__total"><s>${brl(soma)}</s><b>${brl(soma * (1 - L.descontoLook))}</b><small>look completo</small></div>
        <button class="btn btn--escuro btn--largo" data-levar="${look.id}">Levar o look</button>
      </div>
    </article>`;
  }).join("");
  // tamanho M já marcado quando existir
  $$(".look__item select").forEach(s => { if ([...s.options].some(o => o.value === "M")) s.value = "M"; });
  $$("[data-levar]").forEach(b => b.addEventListener("click", () => {
    const art = b.closest(".look"), look = LOOKS.find(l => l.id === b.dataset.levar);
    look.itens.forEach(id => {
      const sel = art.querySelector(`select[data-id="${id}"]`);
      adicionar(id, sel ? sel.value : porId(id).tamanhos[0], 1);
    });
    avisar(`${look.nome} completo na sacola, com ${Math.round(L.descontoLook * 100)}% de desconto`);
    abrirSacola();
  }));

  /* ---------- sacola ---------- */
  let sacola = [];
  try { sacola = JSON.parse(localStorage.getItem("vb-sacola") || "[]").filter(i => porId(i.id)); } catch (e) { sacola = []; }
  const salvar = () => localStorage.setItem("vb-sacola", JSON.stringify(sacola));
  function adicionar(id, tam, q) {
    const ja = sacola.find(i => i.id === id && i.tam === tam);
    if (ja) ja.qtd = Math.min(9, ja.qtd + q); else sacola.push({ id, tam, qtd: q });
    salvar(); desenharSacola();
    const btn = $("#abrirSacola"); btn.classList.remove("pulou"); void btn.offsetWidth; btn.classList.add("pulou");
  }
  function contas() {
    const subtotal = sacola.reduce((s, i) => s + porId(i.id).preco * i.qtd, 0);
    let desconto = 0; const looksFechados = [];
    LOOKS.forEach(l => {
      if (l.itens.every(id => sacola.some(i => i.id === id))) {
        desconto += l.itens.reduce((s, id) => s + porId(id).preco, 0) * L.descontoLook;
        looksFechados.push(l.nome);
      }
    });
    const total = subtotal - desconto;
    return { subtotal, desconto, total, pix: pix(total), looksFechados };
  }
  function desenharSacola() {
    const n = sacola.reduce((s, i) => s + i.qtd, 0);
    const num = $("#numSacola"); num.textContent = n; num.classList.toggle("tem", n > 0);
    $("#sacolaVazia").hidden = n > 0; $("#sacolaForm").hidden = n === 0; $("#sacolaBarra").hidden = n === 0;
    $("#sacolaItens").innerHTML = sacola.map((i, k) => {
      const p = porId(i.id);
      return `<div class="item">
        <div class="item__foto">${capa(p, "")}</div>
        <div><h3>${p.nome}</h3><p>${p.tamanhos.length > 1 ? "Tamanho " : ""}${i.tam} · ${p.cor}</p>
          <div class="qtd"><button type="button" data-k="${k}" data-d="-1" aria-label="Menos">−</button><output>${i.qtd}</output><button type="button" data-k="${k}" data-d="1" aria-label="Mais">+</button></div></div>
        <div class="item__preco"><b>${brl(p.preco * i.qtd)}</b><button class="item__tirar" data-tirar="${k}">remover</button></div>
      </div>`;
    }).join("");
    $$("#sacolaItens [data-d]").forEach(b => b.addEventListener("click", () => {
      const it = sacola[+b.dataset.k]; it.qtd += +b.dataset.d;
      if (it.qtd < 1) sacola.splice(+b.dataset.k, 1); else it.qtd = Math.min(9, it.qtd);
      salvar(); desenharSacola();
    }));
    $$("#sacolaItens [data-tirar]").forEach(b => b.addEventListener("click", () => { sacola.splice(+b.dataset.tirar, 1); salvar(); desenharSacola(); }));
    const c = contas();
    $("#subtotal").textContent = brl(c.subtotal);
    $("#linhaLook").hidden = c.desconto === 0;
    $("#descLook").textContent = "− " + brl(c.desconto);
    $("#totalPix").textContent = brl(c.pix);
    $("#parcelas").textContent = `ou ${brl(c.total)} em até ${L.parcelas}x de ${brl(c.total / L.parcelas)} sem juros`;
  }
  function abrirSacola() { $("#sacola").hidden = false; document.body.style.overflow = "hidden"; $("#sacola .fechar").focus(); }
  function fecharSacola() { $("#sacola").hidden = true; document.body.style.overflow = ""; }
  $("#abrirSacola").addEventListener("click", abrirSacola);
  $$("[data-fechar-sacola]").forEach(b => b.addEventListener("click", fecharSacola));
  $$('input[name="entrega"]').forEach(r => r.addEventListener("change", () => { $("#cepCliente").hidden = r.value !== "Envio para outra cidade" || !r.checked; }));
  $("#nomeCliente").value = localStorage.getItem("vb-nome") || "";
  $("#sacolaForm").addEventListener("submit", e => {
    e.preventDefault();
    const c = contas(), nome = $("#nomeCliente").value.trim(), entrega = $('input[name="entrega"]:checked').value, cep = $("#cepCliente").value.trim();
    if (nome) localStorage.setItem("vb-nome", nome);
    const linhas = sacola.map(i => { const p = porId(i.id); return `• ${i.qtd}x ${p.nome} — ${p.tamanhos.length > 1 ? "tam. " : ""}${i.tam} — ${brl(p.preco * i.qtd)}`; });
    let msg = `Oi, Vancobs! ${nome ? "Aqui é " + nome + ". " : ""}Montei minha sacola no site:\n\n${linhas.join("\n")}\n\nSubtotal: ${brl(c.subtotal)}`;
    if (c.desconto) msg += `\nDesconto do look (${c.looksFechados.join(", ")}): −${brl(c.desconto)}`;
    msg += `\nTotal no Pix: ${brl(c.pix)}\n\nReceber: ${entrega}${entrega === "Envio para outra cidade" && cep ? " — CEP " + cep : ""}\n\nPode confirmar tamanho e disponibilidade? 💛`;
    abrirWhats(msg);
  });
  desenharSacola();

  /* ---------- WhatsApp ---------- */
  const linkWhats = msg => `https://wa.me/${L.whatsapp}?text=${encodeURIComponent(msg)}`;
  function abrirWhats(msg) {
    if (L.demo) {
      $("#previaTexto").textContent = msg;
      $("#previaEnviar").href = linkWhats(msg);
      $("#previa").hidden = false;
      $("#previaEnviar").focus();
    } else window.open(linkWhats(msg), "_blank", "noopener");
  }
  $$("[data-fechar-previa]").forEach(b => b.addEventListener("click", () => { $("#previa").hidden = true; }));
  $("#previaEnviar").addEventListener("click", () => { $("#previa").hidden = true; });
  $$(".js-wa").forEach(a => {
    a.href = linkWhats(a.dataset.msg || "Oi, Vancobs!");
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- Esc fecha o que estiver aberto ---------- */
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!$("#previa").hidden) $("#previa").hidden = true;
    else if (!$("#ficha").hidden) fecharFicha();
    else if (!$("#sacola").hidden) fecharSacola();
  });

  /* ---------- aberto / fechado (horário de Brasília) ---------- */
  const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  function agoraBrasilia() {
    const partes = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    const g = t => partes.find(p => p.type === t).value;
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(g("weekday"));
    return { dia, hora: (+g("hour") % 24) + (+g("minute")) / 60 };
  }
  function proximaAbertura(dia) {
    for (let k = 1; k <= 7; k++) {
      const d = (dia + k) % 7;
      if (L.horario[d]) return (k === 1 ? "amanhã" : DIAS[d].toLowerCase()) + " às " + L.horario[d][0] + "h";
    }
    return "";
  }
  function atualizarStatus() {
    const { dia, hora } = agoraBrasilia(), h = L.horario[dia];
    let aberta = false, curto, longo;
    if (h && hora >= h[0] && hora < h[1]) {
      aberta = true; curto = `Aberta · até ${h[1]}h`; longo = `Aberta agora · fecha às ${h[1]}h`;
    } else if (h && hora < h[0]) {
      curto = `Abre às ${h[0]}h`; longo = `Fechada agora · abre hoje às ${h[0]}h`;
    } else {
      const p = proximaAbertura(dia); curto = `Abre ${p}`; longo = `Fechada agora · abre ${p}`;
    }
    $("#status").classList.toggle("aberta", aberta); $("#status span").textContent = curto;
    $("#statusGrande").classList.toggle("aberta", aberta); $("#statusGrande").textContent = longo;
    $("#horario").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<li class="${d === dia ? "hoje" : ""}"><span>${DIAS[d]}</span><span>${L.horario[d] ? L.horario[d][0] + "h às " + L.horario[d][1] + "h" : "Fechado"}</span></li>`).join("");
  }
  atualizarStatus(); setInterval(atualizarStatus, 60000);

  /* ---------- dados soltos ---------- */
  $("#endereco").textContent = L.endereco;
  $("#cidade").textContent = L.cidade;
  $("#rotas").href = L.rotas;
  $("#mapa").src = L.mapa;
  $("#grupoVip").href = L.grupoVip;
  $("#lnkInsta").href = L.instagram;
  $("#lnkFace").href = L.facebook;
  $("#lnkShopee").href = L.shopee;
  $("#telLoja").textContent = "Loja " + L.telefoneLoja;
  $("#notaGoogle").textContent = L.notaGoogle;
  $("#seguidores").textContent = L.seguidores;
  $("#ano").textContent = new Date().getFullYear();

  /* ---------- efeitos de rolagem ---------- */
  const topo = $("#topo");
  addEventListener("scroll", () => topo.classList.toggle("rolou", scrollY > 20), { passive: true });
  $$(".secao-cab, .historia__foto, .historia__texto, .passos li, .visite__info, .visite__mapa, .vip__caixa").forEach(el => el.classList.add("revelar"));
  const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); obs.unobserve(e.target); } }), { threshold: .15 });
  $$(".revelar").forEach(el => obs.observe(el));

  /* ---------- aviso rápido ---------- */
  let tAviso;
  function avisar(t) {
    const a = $("#aviso"); a.textContent = t; a.classList.add("ver");
    clearTimeout(tAviso); tAviso = setTimeout(() => a.classList.remove("ver"), 2600);
  }
})();
