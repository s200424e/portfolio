/* ============================================================
   PORTFÓLIO · lista de projetos
   ------------------------------------------------------------
   Para adicionar um site novo:
   1. Copie um bloco { ... } abaixo e troque os dados.
   2. "pasta" é o nome da pasta do site dentro de Claudio/.
   3. Rode o gerador de capas (veja LEIA-ME.md) ou coloque
      à mão capas/<pasta>.jpg (computador) e capas/<pasta>-m.jpg (celular).
   Para esconder um projeto do cliente: oculto: true
   ============================================================ */

window.PORTFOLIO = {
  nome: "TRIA",
  chamada: "Sites que trazem clientes",     // título grande do topo
  destaque: "clientes",                     // palavra da chamada que fica em verde-limão
  subtitulo: "Sites e landing pages para arenas, academias, bares, lojas, revendas e clínicas. Feitos para o cliente achar o que procura e chamar você no WhatsApp.",
  whatsapp: "",                            // ex.: "5561999999999" (só números). Vazio = copia a mensagem
  // fundadores: cada um tem a sua barra acesa (1 = menor, 3 = maior)
  fundadores: [
    { nome: "Samuel L.", barra: 1 },
    { nome: "Thales",    barra: 2 },
    { nome: "Samuel",    barra: 3 }
  ],
  categorias: [
    { id: "arena",     nome: "Arenas e esportes" },
    { id: "academia",  nome: "Academias" },
    { id: "bar",       nome: "Bares e restaurantes" },
    { id: "loja",      nome: "Lojas e moda" },
    { id: "carros",    nome: "Revendas de carros" },
    { id: "saude",     nome: "Saúde" },
    { id: "sistema",   nome: "Sistemas" },
    { id: "efeito",    nome: "Efeitos e vitrines" }
  ]
};

window.PROJETOS = [
  /* ---------- ARENAS E ESPORTES ---------- */
  { pasta: "areia-alta", nome: "Modelo 1 · Clássico", cliente: "Areia Alta (conceito)", categoria: "arena", tipo: "Modelo",
    resumo: "Horários ao vivo, quiz “qual turma é a sua”, calculadora de planos, stories com os cartazes e aula experimental pelo WhatsApp.",
    destaques: ["Horários ao vivo", "Quiz de turma", "Área do aluno"] },
  { pasta: "areia-alta-v2", nome: "Modelo 2 · Cinematográfico", cliente: "Areia Alta (conceito)", categoria: "arena", tipo: "Modelo",
    resumo: "Fotos em movimento, “um dia na arena” do amanhecer à noite, cartão de sócio 3D, dúvidas em forma de conversa e reserva por calendário.",
    destaques: ["Rolagem lateral", "Cartão 3D", "Reserva por calendário"] },
  { pasta: "areia-alta-v3", nome: "Modelo 3 · Painel ao vivo", cliente: "Areia Alta (conceito)", categoria: "arena", tipo: "Modelo",
    resumo: "Cara de aplicativo: turma rolando agora, clima ao vivo, agenda semanal com a hora atual, planos com controle deslizante e modo escuro.",
    destaques: ["Clima ao vivo", "Agenda semanal", "Modo escuro"] },
  { pasta: "areia-alta-v4", nome: "Modelo 4 · Primeira aula", cliente: "Areia Alta (conceito)", categoria: "arena", tipo: "Modelo",
    resumo: "Feito para o aluno que marca a experimental e some: convite em forma de ingresso, lembrete na agenda do celular e checklist do que levar.",
    destaques: ["Convite-ingresso", "Lembrete no celular", "Checklist"] },
  { pasta: "areia-alta-v5", nome: "Modelo 5 · Clube de sócios", cliente: "Areia Alta (conceito)", categoria: "arena", tipo: "Modelo",
    resumo: "Contra a mensalidade atrasada: cartão de sócio holográfico, o aluno escolhe o vencimento, Pix na própria página e lembrete todo mês.",
    destaques: ["Pix na página", "Vencimento escolhido", "Cartão holográfico"] },
  { pasta: "gr-sports", nome: "GR Sports", cliente: "Futevôlei e vôlei de praia · Ceilândia", categoria: "arena", tipo: "Site",
    resumo: "Treinos de futevôlei e vôlei de praia com horários, planos, área do aluno e agendamento de aula experimental.",
    destaques: ["Horários", "Planos", "Área do aluno"] },
  { pasta: "up-futevolei", nome: "UP Futevôlei", cliente: "CT de futevôlei · Águas Claras", categoria: "arena", tipo: "Site",
    resumo: "Centro de treinamento com turmas iniciante, aberto e Série C, valores e aula experimental.",
    destaques: ["Turmas", "Valores", "Aula experimental"] },
  { pasta: "life-beach-tennis", nome: "Life Beach Tennis", cliente: "6 quadras de areia · Park Way", categoria: "arena", tipo: "Site",
    resumo: "Aulas, Day Use, Wellhub e TotalPass, bar e eventos, num visual claro e elegante.",
    destaques: ["Day Use", "Eventos", "Visual claro"] },

  /* ---------- ACADEMIAS ---------- */
  { pasta: "academia-mega-saude", nome: "Mega Saúde", cliente: "Academia · Ceilândia", categoria: "academia", tipo: "Site",
    resumo: "Musculação e funcional, horários de funcionamento, planos a partir de R$ 70 e primeira aula grátis.",
    destaques: ["Planos", "Aula grátis", "Horários"] },
  { pasta: "estacao-fitness", nome: "Estação Fitness", cliente: "Academia · Ceilândia P Norte", categoria: "academia", tipo: "Site",
    resumo: "Musculação, aulas coletivas (jump, fit dance, spinning, pilates, forró) e lutas, aberta das 5h à meia-noite.",
    destaques: ["Aulas coletivas", "Lutas", "Grade de aulas"] },
  { pasta: "vida-fit", nome: "Vida Fit Academia", cliente: "Duas unidades · Ceilândia", categoria: "academia", tipo: "Site",
    resumo: "Duas unidades, aulas coletivas, plano Exclusive e Melhor Idade, aceita Wellhub e TotalPass.",
    destaques: ["Duas unidades", "Planos", "Wellhub e TotalPass"] },
  { pasta: "nens-fit", nome: "Nen's Fit", cliente: "Academia · Sol Nascente", categoria: "academia", tipo: "Site",
    resumo: "Relógio de 24h ao vivo, “diga quando você pode” com o movimento de cada horário, coletivas, projetos com preço de balcão e aula experimental sem CPF.",
    destaques: ["Relógio ao vivo", "Mapa do movimento", "Aula experimental"] },

  /* ---------- BARES E RESTAURANTES ---------- */
  { pasta: "texxas-bar", nome: "Texxas Bar", cliente: "Casa de shows · Núcleo Bandeirante", categoria: "bar", tipo: "Site",
    resumo: "Letreiro de neon, agenda de shows com ingressos, lista de aniversário, mapa de lounges, cardápio e Réveillon com contagem regressiva.",
    destaques: ["Agenda e ingressos", "Aniversário", "Lounges"] },
  { pasta: "tropical-beer", nome: "Tropical Beer", cliente: "Bar · Ceilândia Sul", categoria: "bar", tipo: "Site",
    resumo: "Cardápio, agenda de shows, reservas e pedidos pelo WhatsApp.",
    destaques: ["Cardápio", "Agenda", "Reservas"] },
  { pasta: "landing-bar-modelo", nome: "Ipê Bar & Brasa", cliente: "Bar e restaurante (modelo)", categoria: "bar", tipo: "Modelo",
    resumo: "Cardápio, pedidos, reservas, agenda e rotas num só lugar.",
    destaques: ["Pedidos", "Reservas", "Rotas"] },
  { pasta: "deusinha-lanches", nome: "D'Burguer", cliente: "Lanchonete · Sol Nascente", categoria: "bar", tipo: "Site",
    resumo: "O cliente monta o pedido na página e manda pronto no WhatsApp. Delivery e salão.",
    destaques: ["Monte seu pedido", "Delivery", "Instala no celular"] },

  /* ---------- LOJAS E MODA ---------- */
  { pasta: "vancobs-boutique", nome: "Vancobs Boutique", cliente: "Moda feminina · Águas Lindas", categoria: "loja", tipo: "Site",
    resumo: "Loja com cara de grife: vitrine com busca e filtros, ficha de cada peça com tamanhos, looks completos com desconto e sacola que vira pedido no WhatsApp.",
    destaques: ["Vitrine e sacola", "Looks prontos", "Pedido no WhatsApp"] },

  /* ---------- REVENDAS DE CARROS ---------- */
  { pasta: "braziliancar-site", nome: "Brazilian Car", cliente: "Seminovos · Cidade do Automóvel", categoria: "carros", tipo: "Site",
    resumo: "Estoque com filtros, página de cada carro, financiamento, garantia e WhatsApp em tudo.",
    destaques: ["Estoque com filtros", "Página do carro", "Simulador"] },
  { pasta: "shopcar-site", nome: "Shopcar Veículos", cliente: "Seminovos · Taguatinga", categoria: "carros", tipo: "Site",
    resumo: "Estoque completo, financiamento em até 60x, análise de crédito e avaliação do usado na troca.",
    destaques: ["Estoque", "Financiamento", "Troca"] },
  { pasta: "suvcar-site", nome: "Suvcar Seminovos", cliente: "Seminovos · Vicente Pires", categoria: "carros", tipo: "Site",
    resumo: "Veículos periciados e com garantia, financiamento flexível e atendimento pelo WhatsApp.",
    destaques: ["Estoque", "Garantia", "WhatsApp"] },
  { pasta: "select-veiculos-site", nome: "Select Veículos", cliente: "Seminovos · Ceilândia Norte", categoria: "carros", tipo: "Site",
    resumo: "Cada carro comparado com a tabela FIPE e a média do mercado, simulação de parcelas e painel do lojista.",
    destaques: ["Comparação FIPE", "Simulação", "Painel do lojista"] },

  /* ---------- SAÚDE ---------- */
  { pasta: "revo-redesign", nome: "Revo Odontologia", cliente: "Clínica · Taguatinga Sul", categoria: "saude", tipo: "Site",
    resumo: "Site com várias páginas (clínica, tratamentos, equipe, blog e contato) e agendamento de avaliação pelo WhatsApp.",
    destaques: ["Várias páginas", "Blog", "Agendamento"] },

  /* ---------- SISTEMAS ---------- */
  { pasta: "gr-sistema", nome: "Sistema do CT", cliente: "GR Sports (protótipo)", categoria: "sistema", tipo: "Sistema",
    resumo: "Área do aluno, mensalidades, caixa, reserva de quadra, cantina e torneios.",
    destaques: ["Mensalidades", "Caixa", "Reserva de quadra"] },

  /* ---------- EFEITOS E VITRINES ---------- */
  { pasta: "vitrine-celular-3d", nome: "Vitrine 3D", cliente: "Efeito para lojas", categoria: "efeito", tipo: "Efeito", oculto: true,
    resumo: "Celular de vidro com os produtos saindo da tela e flutuando. Ótimo como topo de loja.",
    destaques: ["3D", "Produtos flutuando"] },
  { pasta: "amostragem-produtos", nome: "Vitrine em arco", cliente: "Efeito para lojas", categoria: "efeito", tipo: "Efeito", oculto: true,
    resumo: "Carrossel de produtos que gira com a roda do mouse, com o do centro em destaque.",
    destaques: ["Carrossel", "Rolagem"] },
  { pasta: "rolagem-zoom", nome: "Rolagem com zoom", cliente: "Efeito de topo de página", categoria: "efeito", tipo: "Efeito", oculto: true,
    resumo: "Um vídeo ou imagem começa pequeno e cresce até a tela cheia enquanto a página rola.",
    destaques: ["Vídeo", "Rolagem"] },
  { pasta: "cartao-perfil", nome: "Cartão de perfil", cliente: "Link na bio", categoria: "efeito", tipo: "Efeito", oculto: true,
    resumo: "Cartão de perfil em vidro fosco com inclinação 3D, ideal para link na bio.",
    destaques: ["Vidro fosco", "Link na bio"] }
];
