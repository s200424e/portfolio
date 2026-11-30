/* =========================================================
   UP FUTEVÔLEI · dados da página
   Tudo que muda (horários, preços, contatos) fica aqui.
   Itens marcados com CONFIRMAR precisam ser conferidos com o dono.
   ========================================================= */
window.DADOS = {
  nome: "UP Futevôlei",
  slogan: "Faça parte do nosso time",
  textos: {
    lugar: "areia",
    compartilhar: "Futevôlei no Parque Sul, Águas Claras. Bora treinar com o Team Carninha?",
  },
  instagram: "up_futevolei",
  // A bio tem um wa.link, mas o número não aparece no print. CONFIRMAR
  // Formato: DDI + DDD + número, só dígitos. Ex.: "5561999999999".
  whatsapp: "",
  linkPagina: "", // CONFIRMAR

  endereco: {
    linha1: "Parque Sul", // CONFIRMAR: endereço exato da quadra
    linha2: "Águas Claras, Brasília - DF",
    cep: "",
    busca: "Parque Sul, Águas Claras, Brasília - DF",
  },

  perfil: { posts: 92, seguidores: 1202, seguindo: 13 },

  modalidades: {
    futevolei: {
      nome: "Futevôlei",
      curto: "Futevôlei", emoji: "⚽", dica: "Sem as mãos",
      resumo: "Centro de treinamento de futevôlei. Do primeiro toque na bola à turma da Série C, com o Team Carninha.",
      fotos: ["bicicleta", "dominio-costas", "peixinho"],
      planos: [
        { vezes: 1, preco: 120, ciclo: "mensal" },
        { vezes: 2, preco: 150, ciclo: "mensal" },
        { vezes: 3, preco: 225, ciclo: "mensal" },
        { vezes: 2, preco: 142, ciclo: "trimestral" },
        { vezes: 3, preco: 212, ciclo: "trimestral" },
      ],
    },
  },
  ciclos: {
    mensal: { nome: "Mensal", obs: "" },
    trimestral: { nome: "Trimestral", obs: "no plano de 3 meses" }, // CONFIRMAR: o cartaz não diz se é por mês
  },
  avulsa: 40,

  professores: [
    { id: "carninha", nome: "Carninha", instagram: "carninha" },
  ],

  // Grade do destaque "Horários" (story de 6 de abril). CONFIRMAR se continua valendo.
  turmas: [
    { dias: [1, 3], hora: "07:00", nivel: "aberto",    mod: "futevolei" },
    { dias: [1, 3], hora: "16:00", nivel: "aberto",    mod: "futevolei" },
    { dias: [1, 3], hora: "19:00", nivel: "iniciante", mod: "futevolei" },
    { dias: [1, 3], hora: "20:00", nivel: "seriec",    mod: "futevolei" },
    { dias: [2, 4], hora: "18:30", nivel: "aberto",    mod: "futevolei" },
    { dias: [2, 4], hora: "20:00", nivel: "iniciante", mod: "futevolei" },
    { dias: [6],    hora: "08:00", nivel: "aberto",    mod: "futevolei" },
  ],
  duracaoTurmaMin: 60, // CONFIRMAR

  experiencia: [
    { v: "nunca", emoji: "🌱", rotulo: "Nunca joguei",     dica: "Vou começar do zero",  nivel: "iniciante" },
    { v: "pouco", emoji: "🏃", rotulo: "Já jogo um pouco", dica: "Quero treinar mais",   nivel: "aberto", chip: "Jogo um pouco" },
    { v: "bem",   emoji: "🔥", rotulo: "Jogo bem",         dica: "Quero competir",       nivel: "seriec" },
  ],

  // A ordem aqui é a ordem em que os níveis aparecem
  niveis: {
    iniciante: { nome: "Iniciante", desc: "Para quem está começando" },
    aberto:    { nome: "Aberto",    desc: "Todos os níveis" },          // CONFIRMAR
    seriec:    { nome: "Série C",   desc: "Para quem já joga" },        // CONFIRMAR
  },

  stories: [
    { img: "img/story-horarios.webp", alt: "Story com os horários da semana", cta: "Quero treinar num desses horários" },
    { img: "img/story-valores.webp", alt: "Story com os valores dos planos", cta: "Quero começar num plano" },
    { img: "img/story-turma.webp", alt: "Foto da turma das 19h, iniciante", cta: "Quero entrar na turma das 19h" },
    { img: "img/story-professor.webp", alt: "Professor Carninha", cta: "Quero treinar com o Carninha" },
  ],

  placar: [
    { valor: "seguidores", rotulo: "seguidores no Instagram" },
    { valor: "treinos", rotulo: "treinos por semana" },
    { valor: "dias", rotulo: "dias com treino" },
    { valor: 40, prefixo: "R$ ", rotulo: "a aula avulsa" },
  ],

  faixa: ["Futevôlei", "Team Carninha", "Iniciante", "Aberto", "Série C", "Águas Claras", "Faça parte do time"],

  destaques: [
    {
      titulo: "Team Carninha",
      texto: "Quem treina na UP veste a camisa do time. Faça parte do nosso time.",
      foto: "img/feed/team-carninha.webp",
    },
    {
      titulo: "Professor Carninha",
      texto: "Quem comanda os treinos é o professor Carninha (@carninha).",
      foto: "img/feed/professor.webp",
    },
    {
      titulo: "Aula avulsa",
      texto: "Quer treinar sem fechar plano? A aula avulsa custa R$ 40.",
      foto: "img/feed/bolas.webp",
    },
  ],

  galeria: [
    "bicicleta", "turma-noite", "cabeceio-rede", "aluna-sorriso", "peixinho", "galera", "peito", "voleio-rosa",
    "duas-bolas", "rede-salto", "aluna-cabeca", "coxa", "turma-dia", "dominio-costas", "chute", "aluna-pe",
    "ataque", "treino-dupla", "aluna-bola", "camisa-amarela", "quadra", "aluno-coxa", "cabeca", "aluna-rede",
  ],
};
