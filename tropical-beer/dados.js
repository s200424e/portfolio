/* =====================================================================
   TROPICAL BEER · dados da página
   Tudo que muda de um cliente para outro (ou de uma semana para outra)
   fica aqui. O resto do código não precisa ser mexido.
   Itens marcados com "CONFIRMAR" foram deduzidos dos posts e precisam
   ser checados com o dono.
   ===================================================================== */
window.DADOS = {
  nome: "Tropical Beer",
  nomeCurto: "Tropical",
  slogan: "Forró, rock e chopp gelado em Ceilândia Sul.",
  endereco: "QNM 07 Conjunto O Lote 45 · Ceilândia Sul, Brasília - DF",
  whatsapp: "",            // CONFIRMAR: DDI+DDD+número (ex.: 5561999999999). Vazio = o WhatsApp abre para escolher o contato.
  whatsappExibicao: "",    // CONFIRMAR: ex.: (61) 99999-9999
  instagram: "",           // CONFIRMAR: usuário sem @. Vazio = botão some.
  linkPagina: "",          // CONFIRMAR: endereço final da página.

  // 0 = domingo ... 6 = sábado. abre/fecha "HH:MM". fecha null = não informado (a página não afirma "aberto/fechado").
  horarios: {
    0: { abre: "12:00", fecha: null },
    1: { abre: "16:00", fecha: null },
    2: null,                               // CONFIRMAR: terça não aparece nos posts
    3: { abre: "16:00", fecha: null },
    4: { abre: "16:00", fecha: null },     // CONFIRMAR
    5: { abre: "16:00", fecha: null },
    6: { abre: "12:00", fecha: null }
  },
  happyHour: { ate: "21:00", oferta: "Chopp Brahma 300 ml", preco: 7.90 },
  almoco: { dias: "Sábado e domingo", desde: "12:00", preco: 29.90, regra: "O prato, sem repetição" },
  selos: ["Happy hour até 21h", "Brinquedoteca grátis", "Ambiente familiar"],

  // Programação fixa da semana (dia da semana -> evento). Troque "atracao" e "cartaz" toda semana.
  semana: {
    1: { titulo: "Segunda Forrozeira", tipo: "Forró ao vivo", desde: "16:00", extra: "Happy hour até 21h" },
    3: { titulo: "Quarta do Happy Hour", tipo: "Chopp gelado, drinks e petiscos", desde: "16:00", extra: "Brinquedoteca liberada" },
    4: { titulo: "Quinta do Pé de Serra", tipo: "Forró pé de serra ao vivo", desde: "16:00", extra: "Happy hour até 21h" },
    5: { titulo: "Sexta Rock Tropical", tipo: "Rock ao vivo", desde: "16:00", show: "22:00", extra: "Show a partir das 22h" },
    6: { titulo: "Almoço de sábado", tipo: "Self-service a partir das 12h, música à noite", desde: "12:00", extra: "Happy hour até 21h" },   // CONFIRMAR atração da noite
    0: { titulo: "Almoço de domingo com forró", tipo: "Almoço self-service a partir das 12h", desde: "12:00", extra: "Happy hour até 21h" }
  },
  // Eventos com data marcada: sobrescrevem a programação fixa daquele dia.
  eventos: [
    { data: "2026-11-23", titulo: "Segunda Forrozeira", atracao: "Celso Alves, o Covarde do Piseiro, e Felipe Pressão", desde: "16:00", extra: "Happy hour até 21h", cartaz: "img/seg-forrozeira.webp" },
    { data: "2026-12-13", titulo: "Matinê Dance Classics", atracao: "Os clássicos da dance music de volta à pista", desde: null, extra: "Horário em breve", cartaz: "img/matine.webp" } // CONFIRMAR horário
  ],

  avisos: [
    { t: "Taxa de serviço de 10%", d: "Opcional. Você decide na hora de pagar." },
    { t: "Entrada em dias de evento", d: "Nos dias de show é cobrada entrada." },
    { t: "Ambiente familiar", d: "Brinquedoteca grátis para a criançada." },
    { t: "Proibido fumar", d: "Em todas as dependências do bar." },
    { t: "Quebra de copos é cobrada", d: "Copo americano R$ 3,00 · Tulipa R$ 7,00 · Taça e long drink R$ 10,00 · Taça de gin R$ 12,00." }
  ],
  denuncias: "Disque 100: abuso de crianças e adolescentes · Disque 180: violência contra a mulher · Procon 151",

  /* -------------------- Cardápio --------------------
     v: lista de [rótulo, preço]. Um preço só = [["", preço]]. */
  cardapio: [
    { id: "porcoes", nome: "Porções", nota: "Campeãs de pedidos. Inteira ou meia.", itens: [
      { n: "Chapa Nordestina", d: "Carne de sol da casa com queijo e mandioca ou batata frita.", v: [["Inteira", 95.90], ["Meia", 69.90]], tag: "Mais pedida" },
      { n: "Picanha Tropical", d: "Picanha especial com queijo e mandioca ou batata frita.", v: [["Inteira", 124.90], ["Meia", 89.90]], tag: "Da casa" },
      { n: "Torresmo Mineiro", d: "Barriga suína com carne, pururucada e crocante, com molho barbecue.", v: [["Inteira", 39.90], ["Meia", 29.90]] },
      { n: "Isca de Peixe", d: "Filé de tilápia em tiras, empanado e crocante.", v: [["Inteira", 64.90], ["Meia", 49.90]] },
      { n: "Frango Crocante", d: "Coxa e sobrecoxa com tempero especial, alho torrado e molho barbecue.", v: [["Inteira", 44.90], ["Meia", 29.90]] },
      { n: "Calabresa Flambada", d: "Calabresa na chapa com cebola e ervas finas.", v: [["Inteira", 59.90], ["Meia", 39.90]] },
      { n: "Kibe Recheado", d: "8 kibes recheados com queijo. Receita da casa.", v: [["Inteira", 39.90], ["Meia", 24.90]] },
      { n: "Mini Pastéis", d: "De frango, carne ou misto.", v: [["Inteira", 35.90], ["Meia", 22.90]] },
      { n: "Batata Frita", d: "Batatas descascadas e bem fritas, aqui vai na moral.", v: [["Inteira", 32.90], ["Meia", 19.90]] },
      { n: "Batata com Queijo", d: "A dobradinha de sucesso: batata frita e queijo.", v: [["Inteira", 36.90], ["Meia", 24.90]] },
      { n: "Batata, Queijo e Bacon", d: "Batata com queijo e muito bacon.", v: [["Inteira", 39.90], ["Meia", 29.90]] },
      { n: "Coxa Creme", d: "Coxa de frango desfiada e temperada, com queijo e empanada.", v: [["Unidade", 24.90]] },
      { n: "Bisteca Tropical", d: "Bisteca bovina à paulista com cebola e tomate.", v: [["1 bife", 26.90]] },
      { n: "Chuleta Tropical", d: "Chuleta com osso na chapa, com cebola e tomate.", v: [["1 bife", 32.90]] }
    ]},
    { id: "burgers", nome: "Burgers artesanais", nota: "Bovino ou frango. Salada simples grátis.", itens: [
      { n: "Tropical Burguer", d: "Hambúrguer e cheddar.", v: [["", 23.90]] },
      { n: "Tropical Bacon", d: "Hambúrguer, cheddar e bacon.", v: [["", 26.90]] },
      { n: "Tropical Duplo", d: "Dois hambúrgueres, cheddar e bacon.", v: [["", 29.90]] },
      { n: "Tropical Supremo", d: "Dois hambúrgueres, dois cheddars e dois bacons.", v: [["", 35.90]], tag: "O maior" },
      { n: "Adicional de queijo", v: [["", 8.00]], compacto: true },
      { n: "Adicional de bacon", v: [["", 8.00]], compacto: true },
      { n: "Batata frita 200 g", v: [["", 10.00]], compacto: true }
    ]},
    { id: "executivos", nome: "Pratos executivos", nota: "Todos com arroz, batata frita ou purê, feijão (tropeiro ou caldo) e salada simples ou vinagrete.", itens: [
      { n: "Picanha com queijo", v: [["", 36.90]] },
      { n: "Carne de sol com mandioca", v: [["", 34.90]] },
      { n: "Filé de tilápia empanado", v: [["", 34.90]] },
      { n: "Camarão alho e óleo", v: [["", 38.90]] },
      { n: "Bife do chefe", v: [["", 31.90]] },
      { n: "Costelinha suína", v: [["", 29.90]] },
      { n: "Filé de frango", v: [["", 29.90]] },
      { n: "Calabresa", v: [["", 29.90]] },
      { n: "Feijoada completa", v: [["", 28.90]] }
    ]},
    { id: "caldos", nome: "Caldos", nota: "Acompanham torradas e cheiro-verde.", itens: [
      { n: "Vaca Atolada", d: "Costela, mandioca e aquele tempero caseiro.", v: [["", 19.90]] },
      { n: "Frango com Milho", d: "Filé de frango, batata e milho verde.", v: [["", 19.90]] },
      { n: "Feijão", d: "Feijão carioca com calabresa e bacon.", v: [["", 19.90]] },
      { n: "Feijoada", d: "Feijão preto com tudo de uma feijoada.", v: [["", 21.90]] },
      { n: "Muncunzá", d: "Receita original da Paraíba, do amigo Juciel: feijão de corda, calabresa, canjica branca, carne seca e pé, rabo e joelho suíno.", v: [["", 22.90]], tag: "Receita da Paraíba" },
      { n: "Extra: arroz", v: [["", 7.00]], compacto: true },
      { n: "Extra: feijão tropeiro ou de caldo", v: [["", 7.00]], compacto: true },
      { n: "Extra: salada especial", v: [["", 9.00]], compacto: true },
      { n: "Extra: vinagrete", v: [["", 7.00]], compacto: true }
    ]},
    { id: "drinks", nome: "Drinks World Legend", nota: "Os coquetéis clássicos do mundo.", itens: [
      { n: "Tropical Sunset", d: "Aperol, suco de maracujá, água com gás e laranja.", v: [["", 36.90]], tag: "Da casa" },
      { n: "Aperol Citrus", d: "Aperol, limão-siciliano, Sprite e laranja.", v: [["", 32.90]] },
      { n: "Jack & Coke", d: "Jack Daniel's Old No. 7 e Coca-Cola.", v: [["", 29.90]] },
      { n: "Negroni", d: "Gin, Campari e vermute rosso.", v: [["", 32.90]] },
      { n: "Piña Colada", d: "Rum, suco de abacaxi, creme de leite e leite condensado.", v: [["", 32.90]] },
      { n: "Sex on the Beach", d: "Vodca, licor de pêssego, suco de laranja e grenadine.", v: [["", 32.90]] },
      { n: "Moscow Mule", d: "Vodca, limão, espuma de gengibre e hortelã.", v: [["", 32.90]] },
      { n: "Jack Lemonade", d: "Jack Daniel's, Cointreau, hortelã, limão-siciliano e Sprite.", v: [["", 39.90]] },
      { n: "Gin Tanqueray Tônica", d: "Gin Tanqueray, tônica e especiarias.", v: [["", 32.90]] },   // CONFIRMAR: no cardápio original a descrição repete a do Tropical
      { n: "Gin Tanqueray Tropical", d: "Gin Tanqueray, Red Bull Tropical e especiarias.", v: [["", 38.90]] },
      { n: "Mojito", d: "Rum, limão, hortelã, açúcar e água com gás.", v: [["", 32.90]] }
    ]},
    { id: "caipis", nome: "Caipis e coquetéis", itens: [
      { n: "Cozumel", d: "Cerveja, limão, gelo e sal na borda.", v: [["", 25.90]] },
      { n: "Caipirinha", d: "Cachaça 51, limão, açúcar e gelo.", v: [["", 22.90]] },
      { n: "Caipirosca", d: "Vodca, limão, gelo e açúcar.", v: [["", 24.90]] },
      { n: "Caipirosca Smirnoff", d: "Vodca Smirnoff, limão, gelo e açúcar.", v: [["", 29.90]] },
      { n: "Caipirosca Absolut", d: "Vodca Absolut, limão, gelo e açúcar.", v: [["", 32.90]] },
      { n: "Caipirosca Ciroc", d: "Vodca Ciroc, limão, gelo e açúcar.", v: [["", 39.90]] },
      { n: "Caipirríssima", d: "Rum Bacardi, limão, gelo e açúcar.", v: [["", 29.90]] },
      { n: "Caipifruta", d: "Morango, kiwi ou maracujá, vodca, gelo e açúcar.", v: [["", 32.90]] },
      { n: "French Mojito", d: "Vodca, morango, creme de cassis e água com gás.", v: [["", 32.90]] },
      { n: "Cosmopolitan", d: "Limão, xarope de frutas vermelhas, vodca e gelo.", v: [["", 32.90]] },
      { n: "Jack Honey Lemon", d: "Jack Daniel's Honey, suco de limão, soda e gelo.", v: [["", 35.90]] },
      { n: "Gin nacional na taça", d: "Gin nacional com energético Baly (sabores) ou tônica.", v: [["", 24.90]] }
    ]},
    { id: "cervejas", nome: "Cervejas e chopp", itens: [
      { n: "Chopp Brahma", d: "No happy hour, até as 21h, a caneca de 300 ml sai por R$ 7,90.", v: [["", 12.90]], tag: "Happy hour" },
      { n: "Heineken", v: [["600 ml", 18.90], ["Long neck", 12.00]], compacto: true },
      { n: "Stella Artois", v: [["600 ml", 16.90], ["Long neck", 12.00]], compacto: true },
      { n: "Stella Pure Gold", v: [["600 ml", 18.90], ["Long neck", 14.00]], compacto: true },
      { n: "Corona", v: [["600 ml", 18.90], ["Long neck", 12.00]], compacto: true },
      { n: "Original", v: [["600 ml", 15.90], ["Lata", 6.00]], compacto: true },
      { n: "Spaten", v: [["600 ml", 14.90]], compacto: true },
      { n: "Amstel", v: [["600 ml", 14.90], ["Lata", 6.00]], compacto: true },
      { n: "Brahma", v: [["600 ml", 14.90], ["Lata", 6.00]], compacto: true },
      { n: "Antarctica", v: [["600 ml", 14.90]], compacto: true },
      { n: "Brahma Zero", v: [["Long neck", 10.00], ["Lata", 10.00]], compacto: true }
    ]},
    { id: "combos", nome: "Combos de garrafa", prefixo: "Combo", nota: "Garrafa com 6 Red Bull, ou com 6 água de coco, Schweppes ou tônica.", itens: [
      { n: "Smirnoff", v: [["6 Red Bull", 189.90], ["6 coco/tônica", 159.90]], compacto: true },
      { n: "Absolut", v: [["6 Red Bull", 239.90], ["6 coco/tônica", 209.90]], compacto: true },
      { n: "Ciroc", v: [["6 Red Bull", 329.90], ["6 coco/tônica", 289.90]], compacto: true },
      { n: "Red Label", v: [["6 Red Bull", 269.90], ["6 coco/tônica", 229.90]], compacto: true },
      { n: "Black Label", v: [["6 Red Bull", 329.90], ["6 coco/tônica", 289.90]], compacto: true },
      { n: "Old Par", v: [["6 Red Bull", 309.90], ["6 coco/tônica", 269.90]], compacto: true },
      { n: "Jack Daniel's", v: [["6 Red Bull", 309.90], ["6 coco/tônica", 269.90]], compacto: true },
      { n: "Gin Tanqueray", v: [["6 Red Bull", 299.90], ["6 coco/tônica", 279.90]], compacto: true },
      { n: "White Horse", v: [["6 Red Bull", 189.90], ["6 coco/tônica", 169.90]], compacto: true }
    ]},
    { id: "doses", nome: "Garrafas e doses", itens: [
      { n: "Smirnoff", v: [["Garrafa", 129.90], ["Dose", 14.90]], compacto: true },
      { n: "Absolut", v: [["Garrafa", 189.90], ["Dose", 21.90]], compacto: true },
      { n: "Ciroc", v: [["Garrafa", 239.90], ["Dose", 29.90]], compacto: true },
      { n: "Red Label", v: [["Garrafa", 219.90], ["Dose", 22.90]], compacto: true },
      { n: "Black Label", v: [["Garrafa", 289.90], ["Dose", 27.90]], compacto: true },
      { n: "Old Par", v: [["Garrafa", 249.90], ["Dose", 24.90]], compacto: true },
      { n: "Jack Daniel's", v: [["Garrafa", 249.90], ["Dose", 24.90]], compacto: true },
      { n: "White Horse", v: [["Garrafa", 169.90], ["Dose", 18.90]], compacto: true },
      { n: "Tequila", v: [["Garrafa", 219.90], ["Dose", 22.90]], compacto: true },
      { n: "Tanqueray", v: [["Garrafa", 259.90], ["Dose", 24.90]], compacto: true },
      { n: "Licor 43", v: [["Garrafa", 289.90], ["Dose", 29.90]], compacto: true },
      { n: "Campari", v: [["Garrafa", 129.90], ["Dose", 14.90]], compacto: true },
      { n: "Amarula", v: [["Garrafa", 219.90], ["Dose", 28.90]], compacto: true },
      { n: "Martini", v: [["Dose", 18.90]], compacto: true },
      { n: "Domecq", v: [["Dose", 12.90]], compacto: true },
      { n: "Orloff", v: [["Dose", 12.90]], compacto: true },
      { n: "Montilla", v: [["Dose", 8.90]], compacto: true },
      { n: "Cortezano", v: [["Dose", 8.90]], compacto: true },
      { n: "Domus", v: [["Dose", 8.90]], compacto: true },
      { n: "Traçado", v: [["Dose", 8.90]], compacto: true },
      { n: "Paratudo", v: [["Dose", 6.90]], compacto: true }
    ]},
    { id: "cachacas", nome: "Cachaças", nota: "Preço da dose.", itens: [
      { n: "Cabaré (ouro ou prata)", v: [["Dose", 10.90]], compacto: true },
      { n: "Seleta", v: [["Dose", 8.90]], compacto: true },
      { n: "São Francisco", v: [["Dose", 8.90]], compacto: true },
      { n: "Ypióca", v: [["Dose", 8.90]], compacto: true },
      { n: "Bananinha", v: [["Dose", 8.90]], compacto: true },
      { n: "Xiboquinha", v: [["Dose", 8.90]], compacto: true },
      { n: "Jurupinga", v: [["Dose", 8.90]], compacto: true },
      { n: "Velha Januária", v: [["Dose", 8.90]], compacto: true },
      { n: "Traçado", v: [["Dose", 8.90]], compacto: true },
      { n: "São João da Barra", v: [["Dose", 7.90]], compacto: true },
      { n: "Velho Barreiro", v: [["Dose", 7.90]], compacto: true }
    ]},
    { id: "vinhos", nome: "Vinhos e ices", itens: [
      { n: "Concha y Toro", v: [["Garrafa", 69.90]], compacto: true },
      { n: "Pérgola suave ou seco", v: [["Garrafa", 59.90]], compacto: true },
      { n: "Cella Lambrusco", v: [["Garrafa", 89.90]], compacto: true },
      { n: "Periquita", v: [["Garrafa", 129.90]], compacto: true },
      { n: "Vinho nacional", v: [["Taça", 19.90]], compacto: true },
      { n: "Smirnoff Ice", v: [["", 15.90]], compacto: true },
      { n: "51 Ice (sabores)", v: [["", 11.90]], compacto: true },
      { n: "Skol Beats (sabores)", v: [["", 17.90]], compacto: true }
    ]},
    { id: "semalcool", nome: "Sucos, refri e água", nota: "Sucos naturais de laranja ou limão. Polpas: uva, abacaxi, graviola, açaí, pêssego, manga, goiaba, acerola, caju, abacaxi com hortelã, maracujá, morango e cupuaçu.", itens: [
      { n: "Suco", v: [["Copo", 9.00], ["Jarra", 29.90]], compacto: true },
      { n: "Creme de fruta", v: [["Copo", 10.00], ["Jarra", 34.90]], compacto: true },
      { n: "Refrigerante", v: [["Lata", 6.00], ["600 ml", 9.90], ["2 litros", 19.90]], compacto: true },
      { n: "Red Bull 250 ml", v: [["", 14.90]], compacto: true },
      { n: "Red Bull Tropical 250 ml", v: [["", 14.90]], compacto: true },
      { n: "Baly (sabores) 250 ml", v: [["", 10.90]], compacto: true },
      { n: "Água de coco 200 ml", v: [["", 6.00]], compacto: true },
      { n: "Água com gás 200 ml", v: [["", 6.00]], compacto: true },
      { n: "Água mineral 500 ml", v: [["", 5.00]], compacto: true }
    ]},
    { id: "bomboniere", nome: "Bomboniere", itens: [
      { n: "Trident (sabores)", v: [["", 5.00]], compacto: true },
      { n: "Halls (cereja ou extraforte)", v: [["", 5.00]], compacto: true },
      { n: "Chokito", v: [["", 6.00]], compacto: true },
      { n: "Prestígio", v: [["", 6.00]], compacto: true }
    ]}
  ]
};
