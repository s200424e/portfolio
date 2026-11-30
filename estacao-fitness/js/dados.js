/* =========================================================
   ESTAÇÃO FITNESS · Ceilândia P Norte/DF — protótipo para o dono
   Tudo o que muda de uma academia para outra fica AQUI.
   Fontes: Google Maps, Instagram @estacaofitdf e Wellhub (nov/2026).
   "CONFIRMAR" = sugestão minha ou dado que não achei: perguntar ao dono.
   Fotos: Pexels, só para o protótipo (créditos em CREDITOS.md).
   ========================================================= */
window.DADOS = {
  nome: "Estação Fitness",
  nomeCurto: ["ESTAÇÃO", "FITNESS"],     // logo em duas cores
  sigla: "EF",
  cidade: "Ceilândia",
  uf: "DF",

  // demo: true -> botões de WhatsApp mostram a mensagem antes de abrir
  // e as fotos ganham a etiqueta "foto ilustrativa". Na versão vendida: false.
  demo: true,

  // CONFIRMAR: o Google aponta o WhatsApp (61) 3573-2434 e o Instagram aponta o fixo.
  whatsapp: "556135732434",
  telefone: "(61) 3371-0783",
  instagram: "estacaofitdf",
  googleMaps: "Academia Estação Fitness, QNP 15 Conjunto B Lote 17-A, Ceilândia, Brasília - DF",
  linkMaps: "https://maps.app.goo.gl/M2wAqbCV5asBiN2G6",
  lat: -15.8122761, lon: -48.1313575,
  comoAchar: "",                          // CONFIRMAR: ponto de referência (ex.: "em frente ao..."). Vazio esconde.
  endereco: ["QNP 15, Conjunto B, Lote 17-A", "Ceilândia P Norte · Brasília – DF · CEP 72230-040"],
  cnpj: "",                               // CONFIRMAR

  hero: {
    selo: "Academia em Ceilândia P Norte",
    titulo: ["Treino", "o dia", "inteiro."],
    texto: "Musculação, aulas coletivas e lutas das 05h à meia-noite. Aberta também no sábado e no domingo.",
    foto: "hero",
  },
  // números do topo (se vazio, a página calcula sozinha)
  heroNumeros: [
    ["05h–00h", "de segunda a sexta"],
    ["4,5 ★", "459 avaliações no Google"],
    ["10", "aulas e lutas"],
    ["Domingo", "aberto das 8h às 13h"],
  ],
  faixa: ["Aceita Wellhub", "Musculação", "Jump", "Fit Dance", "Spinning", "Pilates", "Forró", "Jiu-jitsu", "Muay Thai", "Krav Maga", "Aberto até meia-noite"],

  // Seg = 1 ... Sáb = 6, Dom = 0. null = fechado. "24:00" = meia-noite.
  horarios: {
    1: ["05:00", "24:00"], 2: ["05:00", "24:00"], 3: ["05:00", "24:00"],
    4: ["05:00", "24:00"], 5: ["05:00", "24:00"], 6: ["07:00", "18:00"], 0: ["08:00", "13:00"],
  },

  // CONFIRMAR com o dono se oferece aula experimental. Se não, false (vira "agendar visita").
  aulaGratis: true,

  fotos: {
    hero: 9545914,
    musculacao: 40371847,
    pesos: 6550849,
    cardio: 12250460,
    coletivas: 40279402,
    lutas: 8612009,
    spinning: 8766368,
    vestiario: 34201254,
    cardMusculacao: 38771196,
    cardColetivas: 37972527,
    cardLutas: 7045757,
    equipe: 6455895,
  },

  ambientes: [
    { nome: "Musculação", foto: "musculacao", texto: "Aparelhos para todos os grupos musculares, em mais de um andar." },
    { nome: "Pesos livres", foto: "pesos", texto: "Halteres, anilhas e barras para quem gosta de treino pesado." },
    { nome: "Cardio", foto: "cardio", texto: "Esteiras e bicicletas para aquecer ou fechar o treino." },
    { nome: "Aulas coletivas", foto: "coletivas", texto: "Sala para jump, fit dance, GAP, pilates, abdominal e forró." },
    { nome: "Spinning", foto: "spinning", texto: "Bikes de spinning com aula na terça e na quinta de manhã." },
    { nome: "Lutas", foto: "lutas", texto: "Tatame para jiu-jitsu, muay thai e krav maga com a Escola Bukan." },
  ],

  modalidades: [
    {
      nome: "Musculação", foto: "cardMusculacao",
      texto: "Treino de força com professor no salão, do iniciante ao avançado.",
      itens: ["Professores no salão", "Aparelhos e pesos livres", "Das 05h à meia-noite"],
    },
    {
      nome: "Aulas coletivas", foto: "cardColetivas",
      texto: "Jump, fit dance, GAP, pilates solo, abdominal, spinning e forró, inclusos no plano.",
      itens: ["7 aulas diferentes", "Manhã e noite", "Grade da semana logo abaixo"],
    },
    {
      nome: "Lutas", foto: "cardLutas",
      texto: "Jiu-jitsu, muay thai e krav maga. A Estação é referência em krav maga pela Escola Bukan.",
      itens: ["Defesa pessoal", "Turmas por nível", "Horários com a equipe (CONFIRMAR)"],
    },
  ],

  // Grade das aulas coletivas (post fixado no Instagram, out/2026).
  // dias: 0 = dom ... 6 = sáb. CONFIRMAR o horário do forró (no post aparece cortado).
  aulas: [
    { nome: "GAP", dias: [1, 3, 5], hora: "07:30", dur: 50, cor: "#7bd84a" },
    { nome: "Jump", dias: [1, 3, 5], hora: "08:15", dur: 45, cor: "#ffc400" },
    { nome: "Fit Dance", dias: [1, 3, 5], hora: "18:40", dur: 45, cor: "#ff4fa3" },
    { nome: "Jump", dias: [1, 3, 5], hora: "19:20", dur: 45, cor: "#ffc400" },
    { nome: "Pilates solo", dias: [2, 4], hora: "07:30", dur: 50, cor: "#9b7bff" },
    { nome: "Spinning", dias: [2, 4], hora: "08:00", dur: 45, cor: "#ffb23e" },
    { nome: "Abdominal", dias: [2, 4], hora: "09:00", dur: 30, cor: "#3fd0d4" },
    { nome: "Forró", dias: [2, 4], hora: "20:00", dur: 60, cor: "#ff5a4f" },
  ],
  aulasFonte: "Grade do Instagram da academia (out/2026)",

  // Movimento estimado de 0 a 100 por hora (CONFIRMAR com a recepção).
  lotacao: {
    semana: { 5: 40, 6: 66, 7: 74, 8: 52, 9: 30, 10: 22, 11: 24, 12: 34, 13: 28, 14: 20, 15: 24, 16: 38, 17: 64, 18: 92, 19: 100, 20: 86, 21: 60, 22: 36, 23: 16 },
    sexta:  { 5: 36, 6: 60, 7: 68, 8: 48, 9: 28, 10: 20, 11: 22, 12: 32, 13: 26, 14: 18, 15: 22, 16: 34, 17: 58, 18: 76, 19: 70, 20: 52, 21: 34, 22: 20, 23: 10 },
    sabado: { 7: 30, 8: 52, 9: 70, 10: 72, 11: 58, 12: 40, 13: 30, 14: 26, 15: 24, 16: 22, 17: 16 },
    domingo: { 8: 40, 9: 58, 10: 54, 11: 36, 12: 20 },
  },

  // CONFIRMAR: preços de exemplo, não achei os valores da academia.
  planosExemplo: true,
  planos: [
    { id: "mensal", nome: "Mensal", meses: 1, total: 110 },
    { id: "trimestral", nome: "Trimestral", meses: 3, total: 300 },
    { id: "semestral", nome: "Semestral", meses: 6, total: 540 },
    { id: "anual", nome: "Anual", meses: 12, total: 960, destaque: "Menor preço" },
  ],
  diaria: 20,                             // CONFIRMAR o valor da diária
  matricula: 50,                          // taxa única. 0 esconde
  avaliacao: "inclusa",                   // número = preço · "inclusa" = já vem no plano · 0 esconde
  aceita: ["Wellhub"],                    // aparece em "Também aceitamos"

  // Destaque do app de benefício (selo no topo + cartão grande nos planos). null esconde.
  app: {
    nome: "Wellhub",
    titulo: "Tem Wellhub? Então você já treina aqui.",
    texto: "É só fazer o check-in no app quando chegar na recepção. Vale para musculação e aulas coletivas, sem pagar mensalidade à parte.",
    plano: "A partir do plano Basic do Wellhub", // CONFIRMAR o plano mínimo no app
    passos: ["Abra o app do Wellhub", "Procure Estação Fitness", "Faça o check-in na recepção"],
    msg: "Olá! Tenho Wellhub e quero treinar na Estação. Como funciona o check-in?",
  },

  pix: null,                              // CONFIRMAR chave Pix. null esconde a seção

  // Nomes tirados de vídeos marcados no Instagram da academia. CONFIRMAR e o CREF.
  equipe: [
    { nome: "Prof. João", papel: "Aulas coletivas", cref: "CREF 000000-G/DF" },
    { nome: "Nicoly", papel: "Personal trainer", cref: "CREF 000000-G/DF" },
    { nome: "William", papel: "Musculação", cref: "CREF 000000-G/DF" },
  ],

  // Trechos de avaliações reais do Google Maps (nov/2026).
  avaliacoes: {
    exemplo: false,
    nota: "4,5",
    total: "459",
    link: "https://maps.app.goo.gl/M2wAqbCV5asBiN2G6",
    itens: [
      { nome: "Ewerthon", texto: "Referência pelas aulas de krav maga da Escola Bukan e pela variedade de equipamentos modernos. Fora a equipe, sem igual." },
      { nome: "Aluno no Google", texto: "Melhor academia da região, aulas maravilhosas e a estrutura é muito boa." },
      { nome: "Aluno no Google", texto: "Ótima a academia, bons aparelhos, professores atenciosos, ótimo preço." },
    ],
  },

  faq: [
    ["A academia abre no domingo?", "Abre. Domingo das 8h às 13h, sábado das 7h às 18h e de segunda a sexta das 05h à meia-noite."],
    ["As aulas coletivas estão inclusas?", "Estão. Jump, fit dance, GAP, pilates solo, abdominal, spinning e forró entram no plano. (CONFIRMAR)"],
    ["Aceitam Wellhub?", "Aceitamos! Abra o app, procure Estação Fitness e faça o check-in na recepção. Vale a partir do plano Basic. (CONFIRMAR)"],
    ["Tem taxa de matrícula?", "Tem. A matrícula custa R$ 50 e é paga uma vez só. A avaliação física já está inclusa."],
    ["Tem aula experimental?", "Tem. Escolha o dia aqui na página e mande a mensagem pronta no WhatsApp."],
    ["Posso treinar só um dia?", "Pode. A diária custa R$ 20 e vale para o dia inteiro. (CONFIRMAR)"],
    ["Tem luta para iniciante?", "Tem. Jiu-jitsu, muay thai e krav maga recebem iniciantes. Chame a equipe para saber a turma certa."],
  ],

  credito: "",
};
