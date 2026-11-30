/* =========================================================
   NEN'S FIT ACADEMIA · Sol Nascente (Ceilândia/DF) — protótipo
   Fontes (nov/2026): ficha do Google (nota, avaliações, horário,
   fotos), Instagram @nensfit02 (perfil novo) e @nensfit (antigo,
   que vai ser descontinuado). "CONFIRMAR" = falta o dono confirmar.
   ========================================================= */
window.NF = {
  marca: "Nen's Fit",
  slogan: "A maior do Sol Nascente",
  mote: ["Força vem de dentro.", "Poder vem do alto."], // está escrito na fachada
  demo: true, // true: WhatsApp mostra a mensagem antes de abrir; fotos de banco ganham etiqueta

  whatsapp: "5561991479264",
  fone: "(61) 99147-9264",
  instagram: "nensfit02",
  instagramAntigo: "nensfit",

  endereco: "SHSN Chácara 02", // CONFIRMAR conjunto e lote (a placa da fachada é pequena demais na foto)
  bairro: "Sol Nascente/Pôr do Sol · Brasília – DF",
  cep: "72236-800",
  plusCode: "5RPX+23",
  lat: -15.8149044, lon: -48.1522794,
  maps: "https://www.google.com/maps/search/?api=1&query=Nen%27s%20Fit%20Academia&query_place_id=ChIJXWgekhvMW5MR0E5lcTVHG5I",
  nota: "4,8", avaliacoes: 48, anos: 5, seguidores: "3,6 mil",

  // Google + post de horário do Instagram (mai/2026). Dom = 0 ... Sáb = 6. null = fechado.
  horarios: { 1: ["06:00", "22:00"], 2: ["06:00", "22:00"], 3: ["06:00", "22:00"], 4: ["06:00", "22:00"], 5: ["06:00", "22:00"], 6: ["08:00", "13:00"], 0: null },
  feriado: "Domingos e feriados: fechado",

  // Movimento estimado (0 a 1) a partir dos "horários de pico" do Google:
  // pico às 11h e às 19h, quarta à noite é a mais cheia, manhãs de seg/qui/sex e tarde de terça são calmas.
  movimento: {
    base: { 6: .42, 7: .5, 8: .45, 9: .4, 10: .48, 11: .72, 12: .5, 13: .36, 14: .3, 15: .3, 16: .4, 17: .6, 18: .82, 19: .95, 20: .74, 21: .44 },
    dia: {
      1: { 6: .3, 7: .36, 8: .32, 9: .3 },
      2: { 14: .2, 15: .22, 16: .3 },
      3: { 18: .9, 19: 1, 20: .88, 21: .55 },
      4: { 6: .3, 7: .36, 8: .32, 9: .3 },
      5: { 6: .3, 7: .36, 8: .32, 9: .3, 19: .8, 20: .55 },
      6: { 8: .45, 9: .6, 10: .66, 11: .5, 12: .3 },
    },
  },

  fotos: {
    fachada: "img/fachada.jpg",
    musculacao: "img/musculacao.jpg",
    cardio: "img/cardio.jpg",
    andar: "img/andar.jpg",
    noite: "img/ig-noite.jpg",
    danca: "img/ig-danca.jpg",
    coletiva: "img/ig-coletiva.jpg",
    salao: "img/ig-salao.jpg",
    legpress: "img/ig-legpress.jpg",
    cuidado: "img/ig-cuidado.jpg",
    jump: 7312372, // Pexels (ilustrativa) — trocar pela do ensaio
  },

  // Aulas coletivas: destaques do @nensfit02 + faixa da fachada. CONFIRMAR a grade (dias e horários).
  coletivas: [
    { nome: "Jump", txt: "Mini trampolim e música alta. Uma hora que passa voando e queima muita caloria." },
    { nome: "Fit Dance", txt: "Coreografia de pop, funk e piseiro. Você sua dançando e nem percebe." },
    { nome: "G.A.P", txt: "Glúteo, abdômen e perna. Aula focada, com carga leve e muita repetição." },
    { nome: "Funcional", txt: "Circuito com o peso do corpo, elástico e kettlebell para ganhar fôlego e força." },
    { nome: "Forró", txt: "Aula de forró para mexer o corpo e fazer amizade. Não precisa saber dançar." },
  ],

  // Eles chamam os planos de "projetos". CONFIRMAR os valores: os últimos publicados são de 2023
  // (mensal R$ 69,90; R$ 59,90 trazendo amigo; projeto de 180 dias a R$ 68/mês).
  planosExemplo: true,
  projetos: [
    { id: "mensal", nome: "Mensal", meses: 1, preco: 89.90, txt: "Paga mês a mês. Bom para começar." },
    { id: "semestral", nome: "Projeto 180 dias", meses: 6, preco: 79.90, txt: "Seis meses para ver o resultado no espelho.", selo: "Nossa sugestão" },
    { id: "anual", nome: "Projeto 365 dias", meses: 12, preco: 69.90, txt: "O menor valor por mês. Um ano de treino." },
  ],
  amigo: 10, // desconto por mês trazendo um amigo (promoção que eles repetem) — CONFIRMAR
  diaria: 15, // CONFIRMAR. Avaliação no Google reclama de diária com preço diferente na recepção e no WhatsApp.

  // Trechos de avaliações reais do Google (nov/2026).
  depoimentos: [
    { nome: "Fabiano", txt: "Ótima academia, possui área extensa, boas máquinas e ótimos profissionais, valores justos." },
    { nome: "Natalia", txt: "Ótimo lugar e agora está com mais espaço, atendimento excelente." },
    { nome: "Reynan", txt: "Academia mais completa da região, profissionais super atenciosos, equipamentos de excelente qualidade." },
    { nome: "Regina", txt: "Professores qualificados e as aulas de jump, forró e fit dance são maravilhosas. Já perdi muito peso." },
    { nome: "Yuri", txt: "Ótimo lugar para treinar por um preço muito atrativo." },
    { nome: "Vagner", txt: "Professores atenciosos, aparelhos conservados e ambiente limpo e arejado. Eu recomendo." },
  ],

  faq: [
    ["Preciso de CPF para a aula experimental?", "Não. Escolha o dia e o horário aqui na página e mande a mensagem pronta no WhatsApp."],
    ["Qual é o horário?", "Segunda a sexta das 6h às 22h e sábado das 8h às 13h. Domingos e feriados a academia fica fechada."],
    ["Qual o horário mais tranquilo?", "Pelo Google, as manhãs e o meio da tarde são os mais calmos. O pico é por volta das 19h, e quarta à noite é o dia mais cheio."],
    ["O preço da página é o mesmo da recepção?", "É. O valor que está aqui é o que você paga no balcão e no WhatsApp. (CONFIRMAR)"],
    ["As aulas coletivas estão no plano?", "Pergunte na recepção quais coletivas entram em cada projeto. (CONFIRMAR)"],
    ["Quais formas de pagamento?", "Cartão de crédito, débito e por aproximação."],
    ["Tem acessibilidade?", "Tem banheiro acessível para cadeirantes."],
    ["O Instagram mudou?", "Mudou. Agora é o @nensfit02. O perfil antigo, @nensfit, vai sair do ar."],
  ],
};
