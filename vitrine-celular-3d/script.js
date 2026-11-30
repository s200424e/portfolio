/* =========================================================
   TEXTOS DA LOJA — edite aqui
   ========================================================= */
const loja = {
  marca: "SUA LOJA",
  preco: "R$ 299",
  colecao: "Novidades · Coleção Areia",
  destaqueNome: "Tênis Duna",
  destaquePreco: "R$ 459",
  busca: "BUSCAR PRODUTOS",

  // Fotos reais na tela do celular (opcional). Deixe null para usar o desenho.
  // Aqui podem ser fotos normais, com fundo; elas preenchem o quadro.
  fotos: {
    destaque: null,   // ex.: "assets/produtos/tenis-duna.jpg"
    card1: null,      // cartão alto da esquerda (pessoa)
    card2: null,      // cartão da direita (casaco)
  },
};

/* =========================================================
   OBJETOS FLUTUANTES
   Posições medidas nos quadros do vídeo, relativas ao centro do celular,
   em cqw (1% da largura do palco). z > 0 = na frente da tela; z < 0 = atrás.
   w = largura · r = rotação · espelho = vira na horizontal

   FOTOS REAIS DE PRODUTOS
   - Objeto flutuante com foto: use tipo "foto" e uma PNG/WebP com FUNDO TRANSPARENTE.
       { tipo: "foto", src: "assets/produtos/bone-areia.png", reserva: "bone", w: 26, x: 30, y: -17, z: 18, r: 22 },
     "reserva" (opcional) é o desenho mostrado se a foto não carregar: bone, aba, tenis ou bola.
   - Mini cartão com foto (pode ter fundo): adicione "foto" ao cartão.
       { tipo: "cartao", foto: "assets/produtos/casaco.jpg", img: "casaco", preco: "R$ 349", w: 17, x: 10, y: 3, z: 6 },
   ========================================================= */
const OBJETOS = [
  // Bola e bonés no alto
  { tipo: "bola",   w: 18, x:   9, y: -39, z:  6, r:   0 },
  { tipo: "bone",   w: 26, x:  30, y: -42, z: 14, r:  -4, espelho: true },
  { tipo: "bone",   w: 26, x:  30, y: -17, z: 18, r:  22 },
  { tipo: "bone",   w: 24, x: -28, y: -44, z: 10, r: -10 },
  { tipo: "bone",   w: 30, x: -27, y: -18, z: 22, r:  -6, espelho: true },
  // Abas douradas (bonés vistos por baixo)
  { tipo: "aba",    w: 24, x:  33, y: -12, z:  8, r: -25 },
  { tipo: "aba",    w: 20, x:   6, y: -20, z: 26, r:  35 },
  { tipo: "aba",    w: 15, x: -35, y: -31, z: -10, r: 15 },
  // Tênis
  { tipo: "tenis",  w: 32, x: -21, y:   0, z: 18, r:  -8, espelho: true },
  { tipo: "tenis",  w: 26, x:   8, y:  30, z: 12, r:  28 },
  { tipo: "tenis",  w: 26, x:  18, y:  27, z:  6, r:  32 },
  { tipo: "tenis",  w: 30, x:   4, y:  42, z:  2, r:  12 },
  { tipo: "tenis",  w: 22, x:  36, y:   3, z: -6, r: -15 },
  // Mini cartões de produto
  { tipo: "cartao", w: 15, x:  25, y:  11, z: 16, img: "pessoa", preco: "R$ 189" },
  { tipo: "cartao", w: 17, x:  10, y:   3, z:  6, img: "casaco", preco: "R$ 349" },
  { tipo: "cartao", w: 11, x: -36, y:  12, z: 20, img: "pessoa", preco: "R$ 129" },
  { tipo: "cartao", w: 14, x: -22, y:  19, z: 24, img: "casaco", preco: "R$ 299" },
  // Blocos de vidro com ícone
  { tipo: "bloco",  w:  9, x: -24, y: -16, z: 14 },
  { tipo: "bloco",  w:  6, x: -33, y:  -9, z:  4 },
  { tipo: "bloco",  w:  8, x: -28, y:  21, z: 10, icone: "sacola" },
  { tipo: "bloco",  w:  7, x:  37, y:  13, z: 12, icone: "estrela" },
  { tipo: "bloco",  w:  6, x:  45, y:  11, z:  2, icone: "etiqueta" },
  { tipo: "bloco",  w:  9, x:  28, y:  30, z:  8, icone: "coracao" },
  { tipo: "bloco",  w: 12, x: -31, y: -31, z: -8 },
  { tipo: "bloco",  w:  6, x:  39, y: -30, z:  4 },
  { tipo: "bloco",  w:  8, x:  -6, y:  46, z: 20, icone: "sacola" },
  { tipo: "bloco",  w:  5, x:  42, y:  -4, z: 16 },
  // Brilhos dourados
  { tipo: "brilho", w: 6, x: -12, y: -56, z:  0 },
  { tipo: "brilho", w: 4, x:  20, y: -50, z: 10 },
  { tipo: "brilho", w: 5, x: -40, y:   1, z:  6 },
  { tipo: "brilho", w: 4, x:  43, y: -24, z:  8 },
  { tipo: "brilho", w: 5, x:  24, y:  36, z: 14 },
  { tipo: "brilho", w: 4, x: -34, y:  30, z: 12 },
  { tipo: "brilho", w: 3, x:   2, y:  -8, z: 30 },
  { tipo: "brilho", w: 6, x:  37, y:  45, z:  4 },
  { tipo: "brilho", w: 4, x: -20, y:  50, z: 10 },
  { tipo: "brilho", w: 4, x:  15, y: -30, z: 24 },
  { tipo: "brilho", w: 3, x: -46, y: -20, z:  2 },
  { tipo: "brilho", w: 4, x:  48, y:  30, z:  6 },
  { tipo: "brilho", w: 7, x:  -2, y:  58, z:  0 },
  { tipo: "brilho", w: 4, x:  30, y: -60, z:  4 },
];

/* Proporção (altura/largura) de cada desenho, para posicionar pelo centro */
const SIMBOLOS = {
  bola:  { id: "i-bola",  viewBox: "0 0 64 64" },
  bone:  { id: "i-bone",  viewBox: "0 0 124 80" },
  aba:   { id: "i-aba",   viewBox: "0 0 100 60" },
  tenis: { id: "i-tenis", viewBox: "0 0 140 70" },
};
const IMAGENS_CARTAO = {
  pessoa: { id: "i-pessoa", viewBox: "0 0 60 120" },
  casaco: { id: "i-casaco", viewBox: "0 0 80 110" },
};

/* ---------- Utilidades ---------- */
const $ = (id) => document.getElementById(id);
const svgUse = (id, viewBox) =>
  `<svg viewBox="${viewBox}" aria-hidden="true"><use href="#${id}"/></svg>`;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
const suavizar = (t) => 1 - Math.pow(1 - t, 3);   // easeOutCubic

const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const toque = window.matchMedia("(pointer: coarse)").matches;

/* Coloca uma foto dentro de um elemento. Se a foto falhar, mostra "reservaHTML"
   (o desenho SVG) ou some, caso não haja reserva. */
function colocarFoto(container, src, reservaHTML, classe = "") {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";                 // decorativa: a cena inteira já tem rótulo
  img.decoding = "async";
  img.draggable = false;
  if (classe) img.className = classe;
  img.addEventListener("error", () => {
    if (reservaHTML) container.innerHTML = reservaHTML;
    else container.hidden = true;
    console.warn(`Foto não encontrada: ${src}`);
  }, { once: true });
  container.innerHTML = "";
  container.appendChild(img);
}

/* Preenche os textos da interface e as fotos opcionais da tela */
function preencherTextos() {
  $("ui-marca").textContent = loja.marca;
  $("ui-preco").textContent = loja.preco;
  $("ui-colecao").textContent = loja.colecao;
  $("ui-destaque-nome").textContent = loja.destaqueNome;
  $("ui-destaque-preco").textContent = loja.destaquePreco;
  $("ui-busca").textContent = loja.busca;

  // Fotos na tela: troca o desenho do quadro, mantendo-o como reserva
  const quadros = {
    destaque: document.querySelector(".ui-destaque .ui-foto"),
    card1: document.querySelector(".ui-grade .ui-card:nth-child(1) .ui-foto"),
    card2: document.querySelector(".ui-grade .ui-card:nth-child(2) .ui-foto"),
  };
  for (const [chave, quadro] of Object.entries(quadros)) {
    const src = loja.fotos && loja.fotos[chave];
    if (src && quadro) colocarFoto(quadro, src, quadro.innerHTML, "preenche");
  }
}

/* Cria os elementos flutuantes a partir da lista OBJETOS */
function criarObjetos() {
  const raiz = $("flutuantes");
  return OBJETOS.map((o, i) => {
    const el = document.createElement("div");
    el.className = `obj ${o.tipo}`;
    el.style.width = `${o.w}cqw`;

    if (SIMBOLOS[o.tipo]) {
      el.innerHTML = svgUse(SIMBOLOS[o.tipo].id, SIMBOLOS[o.tipo].viewBox);
    } else if (o.tipo === "foto") {
      // Foto real com fundo transparente; o desenho "reserva" entra se ela falhar
      const r = SIMBOLOS[o.reserva];
      colocarFoto(el, o.src, r ? svgUse(r.id, r.viewBox) : "");
    } else if (o.tipo === "cartao") {
      const img = IMAGENS_CARTAO[o.img] || IMAGENS_CARTAO.casaco;
      const desenho = svgUse(img.id, img.viewBox);
      el.innerHTML =
        `<div class="ui-foto">${desenho}</div>` +
        `<div class="rodape"><span></span><i class="ponto"></i></div>`;
      el.querySelector(".rodape span").textContent = o.preco || "";
      if (o.foto) colocarFoto(el.querySelector(".ui-foto"), o.foto, desenho, "preenche");
    } else if (o.tipo === "bloco") {
      if (o.icone) el.innerHTML = svgUse(`i-${o.icone}`, "0 0 24 24");
      else el.classList.add("vazio");
    } else if (o.tipo === "brilho") {
      el.style.animationDelay = `${(i * 0.37) % 2.6}s`;
    }

    raiz.appendChild(el);

    // Valores próprios de cada objeto para a flutuação não ficar sincronizada
    return {
      ...o,
      el,
      fase: i * 1.7,
      periodo: 3.8 + (i % 5) * 0.7,                 // segundos
      atraso: Math.hypot(o.x, o.y) * 11 + (i % 4) * 40,   // quem está longe sai depois
    };
  });
}

/* ---------- Animação ---------- */
const DURACAO_SAIDA = 1700;   // ms para os objetos saírem da tela
let inicio = performance.now();
let mouse = { x: 0, y: 0 };    // -1 a 1

function quadro(agora, objetos, cena) {
  const t = agora - inicio;           // ms desde o início
  const s = agora / 1000;             // segundos (para a flutuação)

  // Câmera: giro lento como no vídeo + leve resposta ao mouse
  const rotY = 16 + Math.sin(s * 0.35) * 6 + mouse.x * 6;
  const rotX = 3 + Math.cos(s * 0.28) * 1.5 - mouse.y * 4;
  cena.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;

  for (const o of objetos) {
    // p: 0 = dentro da tela, 1 = posição final
    const p = suavizar(limitar((t - o.atraso) / DURACAO_SAIDA, 0, 1));

    // Flutuação contínua
    const onda = Math.sin(s * (2 * Math.PI / o.periodo) + o.fase);
    const fy = onda * 1.4;
    const fx = Math.cos(s * (2 * Math.PI / (o.periodo * 1.3)) + o.fase) * 0.7;
    const fr = onda * 4;

    const x = o.x * p + fx * p;
    const y = o.y * p + fy * p;
    const z = -2 + (o.z + 2) * p;
    const escala = 0.25 + 0.75 * p;
    const giro = (o.r || 0) * p + fr - (1 - p) * 40;
    const espelho = o.espelho ? -1 : 1;

    o.el.style.opacity = p < 0.02 ? 0 : Math.min(1, p * 1.8);
    o.el.style.transform =
      `translate(-50%, -50%) translate3d(${x.toFixed(2)}cqw, ${y.toFixed(2)}cqw, ${z.toFixed(2)}cqw) ` +
      `rotateZ(${giro.toFixed(2)}deg) scale(${(escala * espelho).toFixed(3)}, ${escala.toFixed(3)})`;
  }
}

function iniciar() {
  preencherTextos();
  const objetos = criarObjetos();
  const cena = $("cena");

  // Movimento reduzido: mostra a cena final parada
  if (reduzir) {
    inicio = -1e9;
    quadro(0, objetos, cena);
    return;
  }

  const loop = (agora) => {
    quadro(agora, objetos, cena);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // Repetir a "explosão" de produtos
  $("btn-repetir").addEventListener("click", () => { inicio = performance.now(); });

  // Mouse inclina a câmera (só em telas com mouse)
  if (!toque) {
    window.addEventListener("pointermove", (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    });
  }
}

document.addEventListener("DOMContentLoaded", iniciar);
