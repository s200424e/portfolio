/* ============================================================
   D'BURGUER (Deusinha Lanches) — TUDO O QUE MUDA FICA AQUI
   Preços em reais (use ponto: 10.99). Para tirar um item do ar,
   coloque  esgotado: true  nele.
   ============================================================ */
window.LOJA = {
  demo: true, // true = antes de abrir o WhatsApp mostra a mensagem pronta (bom para apresentar)

  nome: "D'Burguer",
  nomeAntigo: "Deusinha Lanches",
  slogan: "A sua melhor escolha!",
  whatsapp: "5561982189055",
  whatsappVisivel: "(61) 98218-9055",
  instagram: "deusinhalanches",
  endereco: "Via NM3, SH Sol Nascente, 81 — Sol Nascente/Pôr do Sol, Ceilândia - DF",
  cep: "72275-109",
  geo: { lat: -15.8093918, lng: -48.1535278 },
  mapaLink: "https://maps.app.goo.gl/QmfoKxorFayDmr9b8",
  avaliarLink: "https://search.google.com/local/writereview?placeid=ChIJqwd3cADNW5MR3g2GKJIPuxU",

  // Horário (hora de Brasília). 0=domingo … 6=sábado. Terça (2) fechado, conforme o Instagram.
  horario: { dias: [0, 1, 3, 4, 5, 6], abre: "18:00", fecha: "24:00" },
  horarioTexto: "Quarta a segunda · 18h às 00h",

  // Pagamento aceito (CONFIRMAR com o dono)
  pagamentos: ["Pix", "Cartão (maquininha)", "Dinheiro"],

  // Taxa de entrega por região. Vazio = "taxa combinada no WhatsApp".
  // Exemplo: { nome: "Sol Nascente (trecho 1)", taxa: 3 }
  taxas: [],

  // Promoções por dia da semana (0=dom … 6=sáb). Aparecem no topo no dia certo.
  promocoes: [
    { dia: 2, titulo: "Terça do Artesanal", texto: "Hambúrguer artesanal a partir de R$ 9,99, só às terças.", item: "artesanal" }
  ],

  /* ---------- CARDÁPIO (do PDF do Linktree + Instagram) ---------- */
  adicionais: [
    { id: "ovo", nome: "Ovo", preco: 2.49 },
    { id: "salsicha", nome: "Salsicha", preco: 1.99 },
    { id: "frango", nome: "Filé de frango", preco: 2.99 },
    { id: "bacon", nome: "Bacon", preco: 2.99 },
    { id: "cheddar", nome: "Cheddar", preco: 2.99 },
    { id: "carne", nome: "Carne", preco: 2.99 }
  ],

  categorias: [
    {
      id: "burguer", nome: "Hambúrgueres", icone: "burguer", forma: "burguer", adicionais: true,
      itens: [
        { id: "artesanal", nome: "Artesanal D'", preco: 9.99, aPartir: true, selo: "Artesanal", foto: "img/burger-bacon.webp",
          ing: ["hamburguer artesanal", "queijo", "alface", "tomate"], desc: "Blend artesanal na chapa, no pão macio. Turbine com os adicionais." },
        { id: "x-bomba", nome: "X Bomba", preco: 11.99, ing: ["hamburguer", "queijo", "presunto", "ovo", "salsicha", "alface", "tomate"] },
        { id: "x-salada", nome: "X Salada", preco: 10.99, ing: ["hamburguer", "queijo", "presunto", "alface", "tomate"] },
        { id: "misto-simples", nome: "Misto Quente Simples", preco: 9.99, ing: ["queijo", "presunto"] },
        { id: "misto-completo", nome: "Misto Quente Completo", preco: 10.99, ing: ["queijo", "presunto", "ovo", "alface", "tomate"] },
        { id: "americano", nome: "Americano Especial", preco: 13.99, ing: ["hamburguer", "queijo", "presunto", "ovo", "alface", "tomate", "batata", "milho"] },
        { id: "especial-deusinha", nome: "Especial Deusinha", preco: 17.99, selo: "Da casa", destaque: true,
          ing: ["2 hamburguers", "queijo", "cheddar", "presunto", "calabresa", "ovo", "alface", "tomate", "batata", "milho"] },
        { id: "x-bacon", nome: "X Bacon", preco: 13.99, destaque: true, ing: ["hamburguer", "queijo", "bacon", "presunto", "alface", "tomate"] },
        { id: "x-egg", nome: "X-Egg", preco: 13.99, ing: ["hamburguer", "queijo", "presunto", "ovo", "alface", "tomate"] },
        { id: "x-tudo", nome: "X-Tudo", preco: 14.99, ing: ["hamburguer", "salsicha", "queijo", "presunto", "ovo", "batata", "milho", "bacon", "alface", "tomate"] },
        { id: "x-tudo-2", nome: "X-Tudo 2.0", preco: 16.99, selo: "Duplo", destaque: true,
          ing: ["2 hamburguers", "salsicha", "queijo", "presunto", "ovo", "batata", "milho", "bacon", "alface", "tomate"] },
        { id: "especial-casa", nome: "Especial da Casa", preco: 18.99,
          ing: ["2 hamburguers", "salsicha", "queijo", "presunto", "2 ovos", "batata", "milho", "bacon", "alface", "tomate"] },
        { id: "mega", nome: "Mega Burguer", preco: 24.99, selo: "Gigante", destaque: true,
          ing: ["3 hamburguers", "salsicha", "3 queijos", "3 presuntos", "2 ovos", "batata", "frango", "milho", "bacon", "alface", "tomate"] }
      ]
    },
    {
      id: "dog", nome: "Hot Dog", icone: "dog", forma: "dog", adicionais: true,
      itens: [
        { id: "dog-molho", nome: "Dog Molho", preco: 10.99, ing: ["salsicha", "queijo", "batata", "milho"] },
        { id: "dog-chapa", nome: "Dog na Chapa", preco: 10.99, ing: ["salsicha", "queijo", "batata", "milho"] },
        { id: "dog-bacon", nome: "Dog Bacon", preco: 12.99, foto: "img/dog-bacon.webp", ing: ["salsicha", "queijo", "bacon", "batata", "milho"] },
        { id: "dog-calabresa", nome: "Dog de Calabresa", preco: 12.99, ing: ["calabresa", "queijo", "batata", "milho"] },
        { id: "dog-leia", nome: "Dog Mexidão da Leia", preco: 13.99, selo: "Da casa", destaque: true,
          ing: ["salsicha", "queijo", "presunto", "carne", "maionese", "ketchup", "milho", "batata"] }
      ]
    },
    {
      id: "frango", nome: "Com Frango", icone: "frango", forma: "burguer", adicionais: true,
      itens: [
        { id: "dog-frango", nome: "Dog de Frango", preco: 13.99, forma: "dog", ing: ["frango", "queijo", "batata", "milho"] },
        { id: "x-file-frango", nome: "X-Filé de Frango", preco: 14.99, ing: ["frango", "queijo", "presunto", "alface", "tomate", "milho", "batata"] },
        { id: "x-egg-frango", nome: "X-Egg de Frango", preco: 15.99, ing: ["frango", "queijo", "presunto", "alface", "tomate", "milho", "batata", "ovo"] },
        { id: "x-bacon-frango", nome: "X Bacon de Frango", preco: 15.99, ing: ["frango", "queijo", "presunto", "bacon", "alface", "tomate", "milho", "batata"] },
        { id: "especial-frango", nome: "Especial de Frango", preco: 18.99,
          ing: ["frango", "queijo", "ovo", "presunto", "bacon", "salsicha", "alface", "tomate", "milho", "batata"] }
      ]
    },
    {
      id: "fritas", nome: "Fritas", icone: "fritas",
      itens: [
        { id: "fritas", nome: "Fritas Comum", icone: "fritas", tamanhos: [["P", 13.99], ["M", 16.99], ["G", 20.99]] },
        { id: "fritas-qb", nome: "Fritas com Queijo e Bacon", icone: "fritas", selo: "Pra dividir", tamanhos: [["P", 17.99], ["M", 21.99], ["G", 26.99]] }
      ]
    },
    {
      id: "espeto", nome: "Espetinhos", icone: "espeto", lista: true,
      nota: "Todos R$ 8,99. Quer com arroz, tropeiro e mandioca? Veja a Jantinha.",
      itens: [
        ["contra-file", "Contra filé"], ["medalhao-carne", "Medalhão de carne"], ["asinha", "Asinha de frango"],
        ["coracao", "Coração"], ["medalhao-frango", "Medalhão de frango"], ["toscana", "Linguiça toscana"],
        ["coalho", "Queijo coalho"], ["apimentada", "Linguiça apimentada"], ["lombinho", "Lombinho suíno"], ["kafta", "Kafta bovina"]
      ].map(([id, nome]) => ({ id: "esp-" + id, nome, preco: 8.99, icone: "espeto" }))
    },
    {
      id: "jantinha", nome: "Jantinha", icone: "jantinha",
      itens: [
        { id: "jantinha", nome: "Jantinha + Espeto", preco: 16.99, icone: "jantinha", selo: "Janta completa", destaque: true, escolheEspeto: true,
          desc: "Arroz, macarrão, feijão tropeiro, vinagrete e mandioca, com o espetinho que você escolher." }
      ]
    },
    {
      id: "sucos", nome: "Sucos e Cremes", icone: "copo",
      itens: [
        { id: "suco", nome: "Suco natural", icone: "copo", sabores: true, tamanhos: [["300 ml", 6.99], ["400 ml", 7.99], ["500 ml", 9.99]] },
        { id: "creme", nome: "Creme", icone: "copo", sabores: true, desc: "O suco batido cremoso.", tamanhos: [["300 ml", 7.99], ["400 ml", 9.99], ["500 ml", 11.99]] },
        { id: "acai", nome: "Vitamina de Açaí", icone: "copo", preco: 13.99, desc: "500 ml." }
      ]
    },
    {
      id: "bebidas", nome: "Bebidas", icone: "lata", lista: true,
      itens: [
        { id: "refri-lata", nome: "Refri lata", preco: 5.99 },
        { id: "coca-ks", nome: "Coca KS", preco: 4.99 },
        { id: "retornavel", nome: "Retornável", preco: 9.99 },
        { id: "coca-600", nome: "Coca 600 ml", preco: 7.99 },
        { id: "refri-2l", nome: "Refri 2 litros", preco: 11.99 },
        { id: "kuat", nome: "Kuat 1,5 L", preco: 7.99 },
        { id: "agua-gas", nome: "Água com gás", preco: 2.99 },
        { id: "agua", nome: "Água mineral", preco: 1.99 },
        { id: "cerveja", nome: "Cerveja", preco: 4.99 }
      ].map((b) => ({ ...b, icone: "lata" }))
    }
  ],

  sabores: ["Acerola", "Laranja c/ acerola", "Manga", "Cajá", "Maracujá", "Cupuaçu", "Goiaba", "Morango", "Abacaxi c/ hortelã", "Caju", "Uva"],

  faq: [
    ["Vocês entregam?", "Entregamos sim! Monte o pedido aqui, escolha \"Entrega\" e mande no WhatsApp. A gente confirma a taxa do seu endereço na hora."],
    ["Dá pra comer aí?", "Dá! Temos salão com mesas para receber todo mundo, e cerveja gelada."],
    ["Qual o horário?", "De quarta a segunda, das 18h à meia-noite. Terça a casa descansa."],
    ["Como eu pago?", "Pix, cartão na maquininha ou dinheiro (se precisar de troco, avise no pedido)."],
    ["Onde fica?", "Via NM3, no Sol Nascente (Ceilândia), número 81. Tem o mapa logo abaixo."],
    ["Era a Deusinha Lanches?", "É a mesma casa, com o mesmo lanche caprichado. Agora com nome novo: D'Burguer."]
  ]
};
