/* Vancobs Boutique — dados da loja.
   Tudo o que o dono muda fica aqui: produtos, preços, horário, contatos.
   real: true  = preço tirado do Instagram da loja (post de nov/2024)
   real: false = preço de exemplo, só para a apresentação */

window.LOJA = {
  nome: "Vancobs Boutique",
  frase: "Vista-se com propósito, vista-se de Vancobs.",
  whatsapp: "5561982147447",          // (61) 98214-7447 — bio, posts e Linktree
  telefoneLoja: "(61) 99594-7651",    // número que está no Google
  instagram: "https://www.instagram.com/vancobsboutique/",
  facebook: "https://www.facebook.com/share/19EX5LdAF3/",
  shopee: "https://shopee.com.br/vancobsboutique",
  grupoVip: "https://chat.whatsapp.com/GffIxMvHmdIClPznSpelsf",
  endereco: "Quadra 97, Lote 20 — Jardim Brasília II",
  cidade: "Águas Lindas de Goiás - GO, 72917-561",
  rotas: "https://share.google/G63TVT72KZpqCJumJ",
  mapa: "https://maps.google.com/maps?q=Vancobs%20Boutique%2C%20Quadra%2097%20lote%2020%20Jardim%20Bras%C3%ADlia%202%2C%20%C3%81guas%20Lindas%20de%20Goi%C3%A1s&z=16&output=embed",
  notaGoogle: "5,0",
  avaliacoes: 4,
  seguidores: "1,8 mil",
  // 0 = domingo … 6 = sábado  (Google: seg a sáb 10h–18h, domingo fechado)
  horario: { 0: null, 1: [10, 18], 2: [10, 18], 3: [10, 18], 4: [10, 18], 5: [10, 18], 6: [10, 18] },
  descontoPix: 0.05,        // exemplo: 5% no Pix
  parcelas: 3,              // exemplo: até 3x sem juros
  descontoLook: 0.10,       // exemplo: 10% levando o look completo
  avisoPrecos: true,        // mostra a linha "preços de exemplo"
  demo: true                // true = antes de abrir o WhatsApp mostra a mensagem pronta
};

window.CATEGORIAS = [
  { id: "todos", nome: "Tudo" },
  { id: "vestidos", nome: "Vestidos", capa: "vestido-3" },
  { id: "blusas", nome: "Blusas", capa: "blusa-3" },
  { id: "linho", nome: "Linho", capa: "short-1" },
  { id: "acessorios", nome: "Acessórios", capa: "ac-colar" },
  { id: "perfumes", nome: "Dubai's", capa: null },
  { id: "luxo", nome: "Linha Luxo", capa: null }
];

window.PRODUTOS = [
  {
    id: "vestido-noir",
    nome: "Vestido Tomara que Caia Noir",
    cat: "vestidos",
    preco: 189.9,
    real: false,
    fotos: ["vestido-3", "vestido-1", "vestido-2", "blusa-5"],
    tamanhos: ["P", "M", "G", "GG"],
    cor: "Preto",
    selos: ["Novo", "Linha Luxo"],
    luxo: true,
    desc: "Tomara que caia de caimento impecável, com drapeado no decote que valoriza o corpo sem perder a elegância. O curinga para jantar, festa, evento especial ou aquela noite em que você quer se sentir linda e confiante."
  },
  {
    id: "blusa-gola-alta",
    nome: "Blusa Gola Alta Manga Ampla",
    cat: "blusas",
    preco: 119.9,
    real: false,
    fotos: ["blusa-3", "blusa-1", "blusa-2", "blusa-4"],
    tamanhos: ["P", "M", "G", "GG"],
    cor: "Preto",
    selos: ["Novo"],
    desc: "Conforto e elegância no mesmo look: gola alta, manga ampla, caimento soltinho e amarração na cintura que marca sem apertar. Vai com calça de alfaiataria, jeans, saia ou short."
  },
  {
    id: "short-linho",
    nome: "Short em Linho Cintura Alta",
    cat: "linho",
    preco: 34.99,
    real: true,
    fotos: ["short-4", "short-5", "short-2"],
    tamanhos: ["M", "G", "GG"],
    cor: "Linho cru",
    selos: ["Achadinho"],
    desc: "Linho cru com cintura alta, botões aparentes e bolsos. Fresquinho para o calor e lindo com o colete da mesma cor. Disponível nos tamanhos M, G e GG."
  },
  {
    id: "colete-linho",
    nome: "Colete em Linho com Botões",
    cat: "linho",
    preco: 69.9,
    real: false,
    fotos: ["short-1", "short-3"],
    tamanhos: ["P", "M", "G", "GG"],
    cor: "Linho cru",
    selos: [],
    desc: "Colete de linho com botões forrados e decote em V. Sozinho vira blusa; com o short, vira conjunto."
  },
  {
    id: "colar-menino",
    nome: "Colar Laminado Pingente Menino",
    cat: "acessorios",
    preco: 79.9,
    real: false,
    fotos: ["ac-colar", "ac-choker"],
    tamanhos: ["Único"],
    cor: "Dourado",
    selos: ["Linha Luxo"],
    luxo: true,
    desc: "Colar fita laminado dourado com pingente de menino cravejado. Para levar quem você ama pertinho do coração, do dia a dia à festa."
  },
  {
    id: "bracelete",
    nome: "Bracelete Orgânico Dourado",
    cat: "acessorios",
    preco: 89.9,
    real: false,
    fotos: ["ac-bracelete"],
    tamanhos: ["Único"],
    cor: "Dourado",
    selos: ["Linha Luxo"],
    luxo: true,
    desc: "Bracelete largo de formas orgânicas, brilho de ouro. Uma peça só já fecha o look."
  },
  {
    id: "anel-aros",
    nome: "Anel Largo Multiaros",
    cat: "acessorios",
    preco: 39.9,
    real: false,
    fotos: ["ac-anel"],
    tamanhos: ["Ajustável"],
    cor: "Dourado",
    selos: [],
    desc: "Anel largo de aros dourados, ajustável. Combina com tudo e fica lindo em mãos com unha vermelha."
  },
  {
    id: "perfume-oud",
    nome: "Perfume Árabe Oud Noir 100 ml",
    cat: "perfumes",
    preco: 159.9,
    real: false,
    frasco: { vidro: "#2a2420", liquido: "#4a3527", tampa: "#c8a35e", rotulo: "OUD NOIR" },
    tamanhos: ["100 ml"],
    cor: "Amadeirado",
    selos: ["Dubai's"],
    desc: "Amadeirado intenso, com oud, âmbar e baunilha. Fixação de horas, para a noite."
  },
  {
    id: "perfume-rose",
    nome: "Perfume Árabe Rose Dubai 100 ml",
    cat: "perfumes",
    preco: 149.9,
    real: false,
    frasco: { vidro: "#e9c9c1", liquido: "#d79a8d", tampa: "#c8a35e", rotulo: "ROSE DUBAI" },
    tamanhos: ["100 ml"],
    cor: "Floral",
    selos: ["Dubai's"],
    desc: "Floral de rosa com almíscar e um fundo doce. Delicado de dia, marcante à noite."
  },
  {
    id: "perfume-vanilla",
    nome: "Perfume Árabe Vanilla Gold 100 ml",
    cat: "perfumes",
    preco: 139.9,
    real: false,
    frasco: { vidro: "#efe1c6", liquido: "#d6b26f", tampa: "#2a2420", rotulo: "VANILLA GOLD" },
    tamanhos: ["100 ml"],
    cor: "Gourmand",
    selos: ["Dubai's", "Mais pedido"],
    desc: "Baunilha cremosa com caramelo e sândalo. O cheirinho que todo mundo pergunta qual é."
  }
];

/* Looks prontos: levam o desconto de look completo */
window.LOOKS = [
  {
    id: "look-noite",
    nome: "Look Noite",
    frase: "Preto nunca é básico.",
    foto: "vestido-1",
    itens: ["vestido-noir", "colar-menino", "bracelete"]
  },
  {
    id: "look-linho",
    nome: "Look Linho",
    frase: "Fresquinho do jeito certo.",
    foto: "short-3",
    itens: ["colete-linho", "short-linho", "anel-aros"]
  }
];
