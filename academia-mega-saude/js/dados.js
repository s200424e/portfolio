/* =========================================================
   MEGA SAÚDE · Ceilândia/DF  —  protótipo para apresentar ao dono
   Tudo o que muda de uma academia para outra fica AQUI.
   O que está marcado "CONFIRMAR" foi tirado da página antiga
   ou é sugestão minha: confirme com o dono antes de publicar.
   Fotos: Pexels, só para o protótipo (créditos em CREDITOS.md).
   Depois do ensaio, troque cada "foto" pelo arquivo em img/.
   ========================================================= */
window.DADOS = {
  nome: "Mega Saúde",
  nomeCurto: ["MEGA", "SAÚDE"],          // logo em duas cores
  cidade: "Ceilândia",
  uf: "DF",

  // demo: true -> botões de WhatsApp mostram a mensagem antes de abrir
  // e as fotos ganham a etiqueta "foto ilustrativa". Na versão vendida: false.
  demo: true,

  whatsapp: "5561996132737",              // só números, com 55 + DDD
  telefone: "(61) 99613-2737",
  instagram: "",                          // CONFIRMAR: @ da academia (vazio esconde o botão)
  googleMaps: "Academia Mega Saúde, St. Q, Ceilândia, Brasília - DF, 72270-402",
  linkMaps: "https://maps.app.goo.gl/nAsrg7rZhQ9FC2Vs9",
  lat: -15.8069407, lon: -48.1435614,
  comoAchar: "Procure o prédio de vidro de 3 andares com o letreiro da Mega Saúde no alto.",
  endereco: ["St. Q – Ceilândia", "Brasília – DF · CEP 72270-402"],
  cnpj: "15.665.500/0001-50",
  andares: 3,                             // prédio de 3 andares (fotos e avaliações do Google)

  hero: {
    selo: "Academia em Ceilândia/DF",
    titulo: ["Ceilândia", "treina", "aqui."],  // a última palavra fica em verde
    texto: "Musculação e funcional das 05:50 às 23:00, com preço na página e a primeira aula por nossa conta.",
    foto: "hero",
  },

  // Seg = 1 ... Sáb = 6, Dom = 0. null = fechado.
  horarios: {
    1: ["05:50", "23:00"], 2: ["05:50", "23:00"], 3: ["05:50", "23:00"],
    4: ["05:50", "23:00"], 5: ["05:50", "23:00"], 6: ["07:00", "12:00"], 0: null,
  },

  // CONFIRMAR com o dono. Se ele não quiser aula grátis, troque por false
  // e o formulário vira "agendar visita".
  aulaGratis: true,

  // Fotos (id do Pexels por enquanto). Depois do ensaio: "img/musculacao-1.webp"
  fotos: {
    hero: 29392546,
    musculacao: 40371847,
    pesos: 6550849,
    cardio: 12250460,
    funcional: 33966785,
    vestiario: 34201254,
    recepcao: 37709375,
    cardMusculacao: 38771196,
    cardFuncional: 40279402,
    aula: 6455895,
    equipe: 37963582,
    // Foto real do Google Maps (link do Google pode mudar: baixe na versão final)
    fachada: "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9QR3EhUeykoXtznWSA7aeSitBP5GNNnr9clvgjodFrW07_AC-t6Y1T1WRv2A4S-WwWfg6KZ0pMgTdS3yqWEXQshN4zbYVEg1XUiexWrKt9vA0WfXYI0UCW1jxWiDeUqo38G2NJ1N1e9-kQG=w1200-h900-k-no",
    jump: 40279402,
  },

  // "Conheça por dentro": cada ambiente vira um slide
  ambientes: [
    { nome: "Musculação", foto: "musculacao", texto: "Máquinas para todos os grupos musculares, separadas por área para você não ficar esperando." },
    { nome: "Pesos livres", foto: "pesos", texto: "Halteres, anilhas e barras em rack organizado, do iniciante ao mais pesado." },
    { nome: "Cardio", foto: "cardio", texto: "Esteiras e bicicletas para aquecer, gastar energia ou fechar o treino." },
    { nome: "Funcional", foto: "funcional", texto: "Espaço livre com tapete, kettlebells e acessórios para as aulas de funcional." },
    { nome: "Vestiário", foto: "vestiario", texto: "Vestiário limpo para trocar de roupa e sair do treino direto para o trabalho." },
    { nome: "Recepção", foto: "recepcao", texto: "Equipe na entrada para tirar dúvida, fazer matrícula e receber o seu Pix." },
  ],

  modalidades: [
    {
      nome: "Musculação", foto: "cardMusculacao",
      texto: "Treino de força com acompanhamento, respeitando o seu nível e o seu objetivo.",
      itens: ["Ficha de treino montada pela equipe", "Máquinas e pesos livres", "Todo o horário de funcionamento"],
    },
    {
      nome: "Funcional", foto: "cardFuncional",
      texto: "Aulas dinâmicas para condicionamento, coordenação e mobilidade, em grupo.",
      itens: ["Turmas em grupo", "Para qualquer nível", "Horários com a equipe (CONFIRMAR grade)"],
    },
    // No Google Maps tem foto de aula de jump com luz neon. CONFIRMAR se ainda existe
    // e trocar mostrar para true.
    {
      nome: "Jump", foto: "jump", mostrar: false,
      texto: "Aula no mini trampolim, com música alta e luz neon. Queima muita caloria e é divertida.",
      itens: ["Aula em grupo", "Baixo impacto nas articulações", "Horários com a equipe"],
    },
  ],

  // Movimento estimado de 0 a 100 por hora (CONFIRMAR com a recepção).
  // A página mostra a hora de agora e sugere os horários mais vazios.
  lotacao: {
    semana: { 6: 62, 7: 70, 8: 46, 9: 26, 10: 20, 11: 24, 12: 36, 13: 30, 14: 18, 15: 24, 16: 40, 17: 68, 18: 94, 19: 100, 20: 80, 21: 54, 22: 28 },
    sexta:  { 6: 58, 7: 64, 8: 42, 9: 24, 10: 20, 11: 22, 12: 34, 13: 28, 14: 18, 15: 22, 16: 36, 17: 60, 18: 78, 19: 70, 20: 48, 21: 30, 22: 16 },
    sabado: { 7: 34, 8: 62, 9: 78, 10: 66, 11: 38 },
  },

  planos: [
    { id: "mensal", nome: "Mensal", meses: 1, total: 100 },
    { id: "trimestral", nome: "Trimestral", meses: 3, total: 270 },
    { id: "semestral", nome: "Semestral", meses: 6, total: 480 },
    { id: "anual", nome: "Anual", meses: 12, total: 840, destaque: "Menor preço" },
  ],
  diaria: 20,
  matricula: 30,
  avaliacao: 50,

  pix: {
    chave: "61984202915",                  // CONFIRMAR: na página antiga a chave é outro número
    tipo: "Telefone",
    recebedor: "Academia Mega Saúde",
  },

  // CONFIRMAR: nomes e CREF reais. Sem foto, aparecem as iniciais.
  equipe: [
    { nome: "Prof. Raphael", papel: "Musculação · salão", cref: "CREF 000000-G/DF" }, // citado nas avaliações do Google
    { nome: "Professor(a) 2", papel: "Funcional", cref: "CREF 000000-G/DF" },
    { nome: "Professor(a) 3", papel: "Avaliação física", cref: "CREF 000000-G/DF" },
  ],

  // Avaliações reais do Google Maps (nov/2026), trechos curtos com o primeiro nome.
  // Na versão final, peça ao dono para confirmar que pode usar.
  avaliacoes: {
    exemplo: false,
    nota: "4,4",
    total: "101",
    link: "https://maps.app.goo.gl/nAsrg7rZhQ9FC2Vs9",
    itens: [
      { nome: "Maria Clara", texto: "Os equipamentos são de marcas boas. O novo modelo de organização está mil vezes melhor que antes." },
      { nome: "Paulinho", texto: "Ficou mais organizado e divertido frequentar. O professor sabe ensinar e tem muita paciência com os alunos novos." },
      { nome: "Victoria", texto: "O ambiente melhorou muito! A recepção ficou com mais espaço e o professor ajuda todos, mesmo no horário corrido." },
    ],
  },

  faq: [
    ["Preciso pagar a aula grátis?", "Não. Você agenda pelo WhatsApp, vem no horário combinado e treina com a equipe. Se gostar, faz a matrícula."],
    ["Quanto custa para começar?", "Matrícula única de R$ 30 mais o plano escolhido. O mensal sai R$ 100 e o anual R$ 70 por mês."],
    ["Posso treinar só um dia?", "Pode. A diária custa R$ 20 e vale para o dia inteiro."],
    ["A avaliação física é obrigatória?", "Não. Ela é opcional, custa R$ 50 e ajuda a acompanhar sua evolução."],
    ["Como pago?", "Por Pix, aqui na página ou na recepção. Depois é só mandar o comprovante pelo WhatsApp."],
    ["Onde fica a entrada?", "No St. Q de Ceilândia, no prédio de vidro de 3 andares com o letreiro da Mega Saúde. O link do mapa está lá embaixo."],
    ["Abre em feriado?", "Depende do feriado. Chame a equipe no WhatsApp para confirmar o horário do dia."],
  ],

  // Rodapé: quem fez o site (aparece pequeno). Vazio esconde.
  credito: "",
};
