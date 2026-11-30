/* =========================================================
   DADOS DO PERFIL — edite apenas este objeto
   ========================================================= */
const perfil = {
  foto: "assets/foto.jpg",                 // se não existir, aparece um placeholder
  // Usuário e frase no mesmo campo, exibidos em caixa-alta no topo (como na referência)
  usuario: "@Ps.samuell | Só quem se arrisca merece viver o extraordinário",
  postagens: 58,
  seguidores: 10784,
  seguindo: 257,
  categoria: "Criador de sites",
  bio: [                                   // 3 linhas, cada uma com emoji
    "🌐 Sua linha 1 aqui",
    "🎨 Sua linha 2 aqui",
    "💡 Sua linha 3 aqui",
  ],
  link: {                                  // ícone de corrente + link
    texto: "seusite.com.br",
    url: "https://seusite.com.br",
  },
  redes: [                                 // viram chips com ícone
    { nome: "WhatsApp",  url: "https://wa.me/", icone: "whatsapp" },
    { nome: "Instagram", url: "https://instagram.com/", icone: "instagram" },
  ],
};

/* =========================================================
   ÍCONES (SVG inline, sem bibliotecas)
   ========================================================= */
const ICONES = {
  whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8 19.6z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.9" fill="currentColor"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>',
  pessoaAdd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/></svg>',
};

/* ---------- Utilidades ---------- */
const $ = (id) => document.getElementById(id);
const formatar = (n) => n.toLocaleString("pt-BR");   // 10784 -> "10.784"

/* Preenche a página com os dados de `perfil` */
function renderizarPerfil() {
  $("usuario").textContent = perfil.usuario;
  $("categoria").textContent = perfil.categoria;

  $("stat-postagens").textContent = formatar(perfil.postagens);
  $("stat-seguidores").textContent = formatar(perfil.seguidores);
  $("stat-seguindo").textContent = formatar(perfil.seguindo);

  // Bio: uma <p> por linha
  const bio = $("bio");
  bio.innerHTML = "";
  perfil.bio.forEach((linha) => {
    const p = document.createElement("p");
    p.textContent = linha;
    bio.appendChild(p);
  });

  // Link com ícone de corrente
  $("icone-link").innerHTML = ICONES.link;
  $("link").href = perfil.link.url;
  $("link-texto").textContent = perfil.link.texto;

  // Chips de redes
  const chips = $("chips");
  chips.innerHTML = "";
  perfil.redes.forEach((rede) => {
    const a = document.createElement("a");
    a.className = "chip";
    a.href = rede.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = ICONES[rede.icone] || "";
    const nome = document.createElement("span");
    nome.textContent = rede.nome;
    a.appendChild(nome);
    chips.appendChild(a);
  });

  // Ícone do botão quadrado de contato
  $("icone-pessoa").innerHTML = ICONES.pessoaAdd;

  // Foto + alt
  const foto = $("foto");
  foto.src = perfil.foto;
  foto.alt = `Foto de perfil de ${perfil.usuario}`;
}

/* Se a foto não carregar, mostra o placeholder circular.
   Checamos também o caso em que o erro já aconteceu antes deste script rodar. */
function configurarFoto() {
  const foto = $("foto");
  const trocarPorPlaceholder = () => {
    foto.hidden = true;
    $("placeholder").hidden = false;
  };
  foto.addEventListener("error", trocarPorPlaceholder);
  if (foto.complete && foto.naturalWidth === 0) trocarPorPlaceholder();
}

/* ---------- Botão "Seguir" <-> "Seguindo" ---------- */
function configurarSeguir() {
  const btn = $("btn-seguir");
  btn.addEventListener("click", () => {
    const seguindo = btn.classList.toggle("seguindo");
    btn.textContent = seguindo ? "Seguindo" : "Seguir";
    btn.setAttribute("aria-pressed", String(seguindo));

    // Reinicia a animação curta a cada clique
    btn.classList.remove("pulso");
    void btn.offsetWidth; // força reflow para o CSS reiniciar
    btn.classList.add("pulso");
  });
}

/* ---------- Botão X: some com o cartão; "Mostrar cartão" o traz de volta ---------- */
function configurarFechar() {
  const flutuacao = $("flutuacao");
  const entrada = $("entrada");
  const btnMostrar = $("btn-mostrar");
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esconder = () => {
    flutuacao.hidden = true;
    btnMostrar.hidden = false;
    btnMostrar.focus();
  };

  $("btn-fechar").addEventListener("click", () => {
    if (reduzir) {               // sem animação: esconde direto
      esconder();
      return;
    }
    entrada.classList.add("saindo");
    // Espera a animação "sair" terminar antes de esconder.
    // Eventos animationend "sobem" pela árvore (ex.: a animação do botão Seguir),
    // então filtramos pelo alvo e pelo nome da animação.
    const aoTerminar = (ev) => {
      if (ev.target !== entrada || ev.animationName !== "sair") return;
      entrada.removeEventListener("animationend", aoTerminar);
      esconder();
    };
    entrada.addEventListener("animationend", aoTerminar);
  });

  btnMostrar.addEventListener("click", () => {
    entrada.classList.remove("saindo", "pronto");   // a entrada toca de novo ao reexibir
    flutuacao.hidden = false;
    btnMostrar.hidden = true;
    $("btn-fechar").focus();
  });
}

/* ---------- Inclinação 3D + reflexo que seguem o mouse ---------- */
function configurarInclinacao() {
  const cartao = $("cartao");
  const MAX_GRAUS = 8;                                             // máx. ~8°
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toque = window.matchMedia("(pointer: coarse)").matches;   // celular/tablet

  // No celular e com "reduzir movimento" a inclinação fica desligada.
  // (Um giroscópio opcional pode ser adicionado depois.)
  if (reduzir || toque) return;

  const BASE_2D = "rotateZ(-1.5deg)";   // inclinação de repouso (igual ao CSS)

  cartao.addEventListener("pointermove", (e) => {
    const r = cartao.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;    // 0 a 1
    const y = (e.clientY - r.top) / r.height;    // 0 a 1

    const rotY = (x - 0.5) * 2 * MAX_GRAUS;      // esquerda/direita
    const rotX = (0.5 - y) * 2 * MAX_GRAUS;      // cima/baixo

    cartao.style.transform =
      `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) ${BASE_2D}`;
    cartao.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    cartao.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
  });

  // Ao sair do cartão, volta à posição de repouso (limpa o estilo inline)
  cartao.addEventListener("pointerleave", () => {
    cartao.style.transform = "";
  });
}

/* ---------- Inicialização ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // Quando a entrada termina, marca "pronto" (remove a animação do pai)
  const entrada = $("entrada");
  entrada.addEventListener("animationend", (ev) => {
    if (ev.target === entrada && ev.animationName === "entrar") {
      entrada.classList.add("pronto");
    }
  });

  renderizarPerfil();
  configurarFoto();
  configurarSeguir();
  configurarFechar();
  configurarInclinacao();
});
