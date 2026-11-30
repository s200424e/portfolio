/* =========================================================
   TEXXAS BAR · dados do portal
   Tudo que muda (agenda, lotes, cardápio, contatos) fica aqui.
   A agenda e os lotes foram tirados da Sympla em 26/11/2026
   (scripts/atualizar-agenda.mjs refaz isso sozinho).
   Itens marcados EXEMPLO não existem em nenhum lugar público:
   são da demonstração e precisam ser trocados pelos reais.
   ========================================================= */
window.TX = {
  nome: 'Texxas Bar',
  slogan: 'A casinha mais aconchegante de Brasília',
  chamada: 'O maior After de Brasília',
  instagram: 'texxasbarbsb',
  whatsapp: '5561994508262',             // casa (bio, Sympla)
  whatsappLounge: '5561996555370',       // lounges (Rafael, informado no Réveillon)
  sympla: 'https://www.sympla.com.br/eventos?s=texxas%20bar',

  endereco: {
    linha1: 'SIBS Quadra 1, Conjunto D, AE 4',
    linha2: 'Núcleo Bandeirante, Brasília - DF',
    cep: '70297-400',
    busca: 'Texxas Bar, SIBS Q 1 Conjunto D, Núcleo Bandeirante, Brasília - DF',
  },

  // Funcionamento da bio do Instagram. Dias: 0 = domingo ... 6 = sábado.
  // Noites fora disso (quarta forrozeira, segunda) entram pela agenda.
  funcionamento: { dias: [5, 6, 0], abre: '20:00', fecha: '04:00' },

  numeros: {
    seguidores: 213000,
    posts: 10000,
    notaGoogle: 4.2,
    avaliacoes: 1435,
    fundacao: 2019, // aniversário de 7 anos em 16/05/2026
  },

  // Regras repetidas nas descrições da Sympla
  regras: [
    { t: 'Só maiores de 18', d: 'É proibida a entrada e a permanência de menores de 18 anos. Leve documento com foto.' },
    { t: 'Chegue cedo', d: 'Até 23h a entrada costuma ser grátis na lista e as promoções de bebida estão valendo. Depois disso a fila cresce.' },
    { t: 'Couvert artístico', d: 'Nas noites de show a casa cobra couvert artístico, à parte do ingresso.' },
    { t: 'Reembolso', d: 'Dá para cancelar até 7 dias depois da compra, desde que falte mais de 48 horas para o evento. Depois do evento, o ingresso não usado não é reembolsado.' },
    { t: 'Troca de nome', d: 'O nome do ingresso pode ser trocado uma vez, até 24 horas antes, direto na Sympla.' },
  ],

  // A noite no Texxas, montada com os horários dos lotes e das promoções
  noite: [
    { h: '20:00', t: 'A casa abre', d: 'Portas abertas e o DJ esquentando a pista.' },
    { h: '22:30', t: 'Último horário do aniversariante', d: 'O ingresso de aniversariante com garrafa vale até aqui.' },
    { h: '23:00', t: 'Fim da entrada grátis', d: 'A lista grátis e as promoções do bar acabam às 23h.' },
    { h: 'Madrugada', t: 'Show principal', d: 'A atração da noite sobe ao palco. O horário de cada show sai no Instagram da casa.' },
    { h: '04:00', t: 'Fim da noite', d: 'O After vai até as 4h. Em datas especiais, até as 5h.' },
  ],

  // ---------- Agenda (Sympla) ----------
  // lotes: status 'aberto' | 'esgotado' | 'em-breve'; ate = até que horas vale (quando o lote diz)
  eventos: [
    {
      id: '3636959', inicio: '2026-11-27T20:00', fim: '2026-11-28T04:00',
      atracao: 'Biu do Piseiro', tema: 'Chama na bota, papai',
      lineup: ['Biu do Piseiro', 'Galã do Piseiro', 'DJ Eddy Viana'],
      flyer: 'img/eventos/3636959.webp', couvert: true,
      url: 'https://www.sympla.com.br/evento/texxas-bar-sexta-biu-do-piseiro-chama-na-bota-papai-gala-do-piseiro-dj-eddy-viana/3636959',
      lotes: [
        { nome: 'Feminino', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Masculino', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Aniversariante da semana + garrafa', preco: 0, ate: '22:30', status: 'aberto', aniversario: true },
        { nome: '1º lote, a noite toda', preco: 25, taxa: 3.99, status: 'esgotado' },
        { nome: '2º lote, a noite toda', preco: 40, taxa: 4, status: 'aberto' },
      ],
    },
    {
      id: '3642481', inicio: '2026-11-28T20:00', fim: '2026-11-29T05:00',
      atracao: 'Marília Tavares', tema: 'Quero ser o seu amor, Palavras de perdão, Celular 2',
      lineup: ['Marília Tavares', 'Thalita Rangel', 'DJ Hércules'],
      flyer: 'img/eventos/3642481.webp', destaque: 'Show nacional',
      url: 'https://www.sympla.com.br/evento/texxas-bar-sabado-marilia-tavares-thalita-rangel-e-dj-hercules/3642481',
      lotes: [
        { nome: '1º lote promocional', preco: 25, taxa: 3.99, status: 'esgotado' },
        { nome: '2º lote', preco: 35, taxa: 3.99, status: 'esgotado' },
        { nome: '3º lote', preco: 54, taxa: 5.4, status: 'aberto' },
        { nome: 'Aniversariante da semana + garrafa', preco: 55, taxa: 5.5, status: 'aberto', aniversario: true },
        { nome: '4º lote', preco: 70, taxa: 7, status: 'em-breve' },
      ],
    },
    {
      id: '3660509', inicio: '2026-11-29T20:00', fim: '2026-11-30T04:00',
      atracao: 'Domingo Top 1', tema: 'Véspera de feriado',
      lineup: ['Violada Original', 'Galã do Piseiro', 'DJ Eddy Viana'],
      flyer: 'img/eventos/3660509.webp', couvert: true,
      promos: [ // do flyer do evento: "promoções válidas até às 23h"
        { item: 'Skol Beats', preco: 9.9 }, { item: 'Budweiser', preco: 8.9 },
        { item: 'Cozumel', preco: 6.9 }, { item: 'Combo Smirnoff', preco: 109.9 },
      ],
      url: 'https://www.sympla.com.br/evento/texxas-bar-domingo-top-1-vespera-de-feriado-violada-original-gala-do-piseiro-dj-eddy-viana/3660509',
      lotes: [
        { nome: 'Feminino + 1 drink', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Masculino', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Aniversariante da semana + garrafa', preco: 0, ate: '22:30', status: 'aberto', aniversario: true },
        { nome: 'Unissex, a noite toda', preco: 25, taxa: 3.99, status: 'aberto' },
      ],
    },
    {
      id: '3660193', inicio: '2026-12-04T20:00', fim: '2026-12-05T04:00',
      atracao: 'Forróboys', tema: 'O barulho é nosso',
      lineup: ['Forróboys', 'Galã do Piseiro', 'DJ Eddy Viana'],
      flyer: 'img/eventos/3660193.webp', couvert: true,
      url: 'https://www.sympla.com.br/evento/texxas-bar-sexta-forroboys-o-barulho-e-nosso-gala-do-piseiro-dj-eddy-viana/3660193',
      lotes: [
        { nome: 'Feminino', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Masculino', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Aniversariante da semana + garrafa', preco: 0, ate: '22:30', status: 'aberto', aniversario: true },
        { nome: 'Unissex, a noite toda', preco: 25, taxa: 3.99, status: 'aberto' },
      ],
    },
    {
      id: '3658494', inicio: '2026-12-05T20:00', fim: '2026-12-06T04:00',
      atracao: 'Robson Braazz', tema: 'Ela dança forró rodando',
      lineup: ['Robson Braazz', 'Júnior Original', 'DJ Hércules'],
      flyer: 'img/eventos/3658494.webp',
      url: 'https://www.sympla.com.br/evento/texxas-bar-sabado-robson-braazz-ela-danca-forro-rodando-junior-original-e-dj-hercules/3658494',
      lotes: [
        { nome: '1º lote promocional', preco: 25, taxa: 3.99, status: 'esgotado' },
        { nome: '2º lote', preco: 30, taxa: 3.99, status: 'aberto' },
        { nome: '3º lote', preco: 45, taxa: 4.5, status: 'aberto' },
      ],
    },
    {
      id: '3660200', inicio: '2026-12-12T20:00', fim: '2026-12-13T04:00',
      atracao: 'Oz Bambaz Retrô', tema: 'Noite retrô',
      lineup: ['Oz Bambaz Retrô', 'Danilo Lira'],
      flyer: 'img/eventos/3660200.webp', couvert: true,
      url: 'https://www.sympla.com.br/evento/texxas-bar-sexta-os-bambaz-retro-danilo-lira/3660200',
      lotes: [
        { nome: 'Feminino', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Masculino', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Aniversariante da semana + garrafa', preco: 0, ate: '22:30', status: 'aberto', aniversario: true },
        { nome: 'Unissex, a noite toda', preco: 25, taxa: 3.99, status: 'aberto' },
      ],
    },
    {
      id: '3666095', inicio: '2026-12-19T20:00', fim: '2026-12-20T04:00',
      atracao: "Trio Chapahall's", tema: 'Vamos fazer você dançar',
      lineup: ["Trio Chapahall's", 'SPX (Só Pra Xamegar)', 'DJ Hércules'],
      flyer: 'img/eventos/3666095.webp', couvert: true,
      url: 'https://www.sympla.com.br/evento/texxas-bar-sabado-trio-chapahalls-vamos-fazer-voce-dancar-spx-so-pra-xamegar-dj-hercules/3666095',
      lotes: [
        { nome: 'Feminino', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Masculino', preco: 0, ate: '23:00', status: 'aberto' },
        { nome: 'Aniversariante da semana + garrafa', preco: 0, ate: '22:30', status: 'aberto', aniversario: true },
        { nome: '1º lote, a noite toda', preco: 25, taxa: 3.99, status: 'aberto' },
        { nome: '2º lote, a noite toda', preco: 40, taxa: 4, status: 'aberto' },
      ],
    },
    {
      id: '3578484', inicio: '2026-12-31T19:00', fim: '2027-01-01T05:00',
      atracao: 'Réveillon Texxas Prime', tema: 'Open bar premium, open food e queima de fogos',
      lineup: ['Wilian Dias', 'Atração surpresa'],
      flyer: 'img/eventos/3578484.webp', reveillon: true, destaque: 'Réveillon',
      url: 'https://www.sympla.com.br/evento/texxas-bar-reveillon-texxas-prime-open-bar-premium-e-open-food-queima-de-fogos-100-coberto/3578484',
      lotes: [
        { nome: '1º lote + open bar + open food', preco: 36, taxa: 3.99, status: 'aberto' },
        { nome: '2º lote + open bar + open food', preco: 45, taxa: 4.5, status: 'aberto' },
        { nome: '3º lote + open bar + open food', preco: 55, taxa: 5.5, status: 'em-breve' },
        { nome: 'Lounge premium, 10 pessoas + espumante Chandon', preco: 1000, taxa: 100, status: 'aberto', lounge: true },
      ],
    },
    {
      id: '3665965', inicio: '2027-01-08T20:00', fim: '2027-01-09T04:00',
      atracao: 'Raquel dos Teclados', tema: 'A rainha da sofrência',
      lineup: ['Raquel dos Teclados', 'Galã do Piseiro', 'DJ Eddy Viana'],
      flyer: 'img/eventos/3665965.webp',
      url: 'https://www.sympla.com.br/evento/texxas-bar-sexta-raquel-dos-teclados-gala-do-piseiro-e-dj-eddy-viana/3665965',
      lotes: [
        { nome: '1º lote promocional', preco: 25, taxa: 3.99, status: 'aberto' },
        { nome: '2º lote', preco: 30, taxa: 3.99, status: 'aberto' },
        { nome: 'Aniversariante da semana + garrafa', preco: 30, taxa: 3.99, status: 'aberto', aniversario: true },
        { nome: '3º lote', preco: 45, taxa: 4.5, status: 'em-breve' },
      ],
    },
  ],

  // ---------- Réveillon (descrição da Sympla) ----------
  reveillon: {
    eventoId: '3578484',
    openBar: { horario: 'das 19h às 21h30', itens: ['Whisky Old Parr', 'Vodka Absolut', 'Gin Tanqueray', 'Cerveja', 'Energético', 'Água de coco', 'Refrigerante', 'Água'] },
    openFood: { horario: 'das 19h às 21h30', itens: ['Mesa de frutas', 'Salgados variados'] },
    extras: ['100% coberto', 'Garçons servindo a noite toda', 'Queima de fogos', 'O melhor do sertanejo, piseiro, forró e brasilidades'],
  },

  // ---------- Cardápio ----------
  // Só as promoções vieram de um flyer real (Domingo Top 1, válidas até 23h).
  // O resto é EXEMPLO para mostrar como fica: o cardápio real entra aqui.
  cardapio: [
    { cat: 'Promoções até 23h', real: true, itens: [
      { n: 'Skol Beats', p: 9.9 }, { n: 'Budweiser', p: 8.9 }, { n: 'Cozumel', p: 6.9 },
      { n: 'Combo Smirnoff', d: 'Garrafa + acompanhamentos', p: 109.9, combo: true },
    ] },
    { cat: 'Cervejas', itens: [
      { n: 'Heineken long neck', p: 14 }, { n: 'Budweiser long neck', p: 12 }, { n: 'Corona', p: 15 },
      { n: 'Balde com 6 long necks', d: 'Escolha a marca', p: 72, combo: true },
    ] },
    { cat: 'Drinks', itens: [
      { n: 'Caipirinha', d: 'Limão, morango ou maracujá', p: 22 }, { n: 'Gin tônica', p: 28 },
      { n: 'Copão de energético', d: 'Vodka ou whisky', p: 30 }, { n: 'Batida da casa', p: 24 },
    ] },
    { cat: 'Combos e garrafas', itens: [
      { n: 'Combo Absolut', d: 'Garrafa + 4 energéticos + gelo de coco', p: 260, combo: true },
      { n: 'Combo Red Label', d: 'Garrafa + 4 energéticos + gelo', p: 290, combo: true },
      { n: 'Combo Old Parr', d: 'Garrafa + 4 energéticos + gelo', p: 380, combo: true },
    ] },
    { cat: 'Para dividir', itens: [
      { n: 'Batata frita com cheddar e bacon', p: 42 }, { n: 'Calabresa acebolada', p: 45 },
      { n: 'Isca de frango', p: 48 }, { n: 'Caldo de feijão', d: 'Para fechar a noite', p: 18 },
    ] },
    { cat: 'Sem álcool', itens: [
      { n: 'Água', p: 6 }, { n: 'Refrigerante lata', p: 8 }, { n: 'Energético', p: 16 }, { n: 'Água de coco', p: 10 },
    ] },
  ],

  // ---------- Lounges ----------
  // O único lounge com preço público é o do Réveillon. Os outros são EXEMPLO para a demonstração.
  lounges: [
    { id: 'L1', nome: 'Lounge Palco', pessoas: 10, x: 14, y: 24 },
    { id: 'L2', nome: 'Lounge Palco 2', pessoas: 10, x: 30, y: 24 },
    { id: 'L3', nome: 'Lounge Pista', pessoas: 8, x: 78, y: 30 },
    { id: 'L4', nome: 'Lounge Bar', pessoas: 8, x: 78, y: 52 },
    { id: 'L5', nome: 'Camarote', pessoas: 15, x: 78, y: 74 },
    { id: 'L6', nome: 'Lounge Varanda', pessoas: 12, x: 14, y: 78 },
  ],

  // Frases curtas de avaliações públicas do Google
  depoimentos: [
    { t: 'Lugar show de bola, ótimas bandas.', a: 'Avaliação no Google' },
    { t: 'Ótimo local, equipe de atendentes e garçons muito prestativos.', a: 'Avaliação no Google' },
  ],

  galeria: [
    { src: 'img/casa/fachada-letreiro.webp', alt: 'Fachada do Texxas Bar com o letreiro' },
    { src: 'img/casa/galera-noite.webp', alt: 'Galera curtindo a noite no Texxas' },
    { src: 'img/casa/palco-marilia.webp', alt: 'Palco do Texxas com show' },
    { src: 'img/casa/galera-chapeu.webp', alt: 'Pista lotada em noite de forró' },
    { src: 'img/casa/palco-cantora.webp', alt: 'Cantora no palco do Texxas' },
    { src: 'img/casa/show-chapeu.webp', alt: 'Cantor de chapéu no palco' },
    { src: 'img/casa/fachada-fim-de-ano.webp', alt: 'Letreiro de neon do Texxas à noite' },
  ],

  perguntas: [
    { p: 'Como funciona a entrada grátis?', r: 'Em várias noites a Sympla tem ingresso grátis, feminino e masculino, válido até as 23h. Pegue o seu pelo link do evento e chegue antes desse horário. Depois das 23h vale o ingresso da noite toda.' },
    { p: 'Tem benefício para aniversariante?', r: 'Sim. O aniversariante da semana tem um ingresso com garrafa, válido até 22h30. Em algumas noites é grátis, em outras é pago. Monte a lista dos convidados na seção Aniversário e mande direto para a casa.' },
    { p: 'Posso reservar lounge ou camarote?', r: 'Pode. Escolha o espaço no mapa, a data e quantas pessoas, e o pedido vai pelo WhatsApp dos lounges.' },
    { p: 'Menor de idade entra?', r: 'Não. É proibida a entrada e a permanência de menores de 18 anos.' },
    { p: 'Tem couvert?', r: 'Nas noites de show a casa cobra couvert artístico, à parte do ingresso.' },
    { p: 'Comprei e não vou mais. E agora?', r: 'O cancelamento é aceito até 7 dias depois da compra, desde que falte mais de 48 horas para o evento. Também dá para trocar o nome do ingresso uma vez, até 24 horas antes.' },
  ],
};
