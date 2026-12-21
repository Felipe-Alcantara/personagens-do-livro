// ============================================================================
//  PERSONAGENS DO LIVRO: o único arquivo para editar ao acrescentar alguém.
//
//  Para acrescentar uma personagem:
//   1. Ponha a imagem do card em imagens/ com um nome simples, sem espaço nem
//      acento (ex.: imagens/alicia.jpg). O site gera as versões leves sozinho.
//   2. Copie um bloco { ... } abaixo, cole no fim da lista e troque os dados.
//      "imagem" é o nome do arquivo sem a extensão.
//   3. O "tema" é opcional. Sem ele, a personagem usa o tema neutro do livro
//      (TEMA_NEUTRO, no fim do arquivo). Pode passar só parte do tema, por
//      exemplo { cor: "#3a7bd5" }; o resto vem do neutro.
//
//  Elementos disponíveis para "elementos" (adesivos na ficha) e "ambiente"
//  (o que se move no fundo): morcego, caveira, coracao-pixel, rosa, cruz,
//  teia, lua, estrela, brilho, planeta, alien, controle, sol, flor, girassol,
//  paz, coracao, laco, beijo, pirulito, coroa, gota, borboleta, olho, vinil,
//  rabisco. Bandeiras: as chaves de BANDEIRAS, no fim do arquivo.
// ============================================================================

export const PERSONAGENS = [
  {
    id: 'morgan-moonron',
    nome: 'Morgan Moonron',
    coracao: 'Stella', // nome escrito com corações na faixa lateral do card
    idade: '18',
    altura: '1,60 m',
    mbti: 'ISTP',
    pronomes: 'Ele/Ela',
    bandeiras: ['lesbica', 'agenero'],
    gostos: [
      'Stella',
      'Tocar guitarra',
      'Escrever música',
      'Fazer tatuagem',
      'Cigarro filtro vermelho',
      'Vodka pura',
      'Jogos de terror',
      'Café amargo',
    ],
    imagem: 'morgan-moonron',
    alt: 'Card da Morgan Moonron: colagem em preto, branco e cinza sobre papel pautado, com o nome em letra cursiva entre morcegos, teias e rosas, uma polaroid presa por alfinete, cruz prateada, guitarra, caveiras em pixel, rosa negra, um botton “I love emo” e o desenho de Morgan, de cabelo preto e jaqueta com gola de pelo.',
    retrato: { x: 77, y: 40, zoom: 2.6 }, // rosto na miniatura da capa (%, %, aproximação)
    tema: {
      cor: '#6c6c6c', // faixa lateral do card
      fundo: '#121212', // fundo da página quando a ficha está na tela
      papel: '#ffffff',
      pauta: '#d6d6d6',
      tinta: '#141414',
      destaque: '#6b3fa0', // detalhes e foco do teclado (o roxo da lua do nome)
      nome: '#141414', // cor do nome (o site troca por uma mais legível se faltar contraste)
      fonte: "'Kaushan Script', cursive",
      elementos: ['caveira', 'morcego', 'cruz', 'rosa', 'teia', 'lua'],
      ambiente: ['morcego'],
      prendedor: 'alfinete', // fita | alfinete | laco
      selo: 'I ♥ EMO',
    },
  },
  {
    id: 'venus-hathaway',
    nome: 'Venus Hathaway',
    coracao: 'Emilly',
    idade: '18',
    altura: '1,78 m',
    mbti: 'INTP',
    pronomes: 'Ele/Ela',
    bandeiras: ['nao-binaria', 'lesbica'],
    gostos: [
      'Astronomia',
      'Animes',
      'Mulher “burrinha”',
      'Lol',
      'Programação',
      'Ufologia',
      'Teorias da conspiração',
    ],
    imagem: 'venus-hathaway',
    alt: 'Card da Venus Hathaway: faixa roxa com o nome Emilly dentro de um coração, papel pautado com desenhos de planetas, o nome em letras roxas entre luas, estrelas e constelações, controle de videogame, Saturno, alienígenas, corações em pixel, a foto da galáxia de Andrômeda, o letreiro “Game Over” e o desenho de Venus, de cabelo castanho, óculos, fones de ouvido e camisa xadrez roxa.',
    retrato: { x: 73, y: 40, zoom: 2.6 },
    tema: {
      cor: '#940dfd',
      fundo: '#140a24',
      papel: '#ffffff',
      pauta: '#dcd5ea',
      tinta: '#1d1430',
      destaque: '#6a2c91',
      nome: '#6a2c91',
      nomeNoFundo: '#d9b8ff', // opcional: cor do nome grande sobre o fundo da página
      fonte: "'Cinzel Decorative', serif",
      elementos: ['planeta', 'alien', 'controle', 'estrela', 'coracao-pixel', 'lua'],
      ambiente: ['estrela', 'brilho'],
      prendedor: 'fita',
      selo: 'GAME OVER',
    },
  },
  {
    id: 'stella-soleil',
    nome: 'Stella Soleil',
    coracao: 'Morgan',
    idade: '16',
    altura: '1,66 m',
    mbti: 'ESFJ',
    pronomes: 'Ela/Dela',
    bandeiras: ['lesbica'],
    gostos: [
      'Ficar chapada',
      'Natureza e bichinhos',
      'Ajudar as pessoas',
      'Fazer gente feliz',
      'Música dos anos 70',
      'Botânica',
      'Tocar violão',
    ],
    imagem: 'stella-soleil',
    alt: 'Card da Stella Soleil: faixa amarela com o nome Morgan e corações, recortes de jornal, placas com “Flower Child”, sóis com rosto, girassol, kombi rosa, placa de Woodstock, símbolo da paz colorido, violão pintado, cristais, o nome em letras marrons entre flores e o desenho de Stella, de cabelo castanho comprido, sardas, top marrom e kimono de crochê, fazendo o sinal de paz.',
    retrato: { x: 70, y: 41, zoom: 2.6 },
    tema: {
      cor: '#fffd8c',
      fundo: '#f4c752',
      papel: '#fffef6',
      pauta: '#e8dfc2',
      tinta: '#3d2810',
      destaque: '#9a4a12',
      nome: '#6b3f1f',
      fonte: "'Damion', cursive",
      elementos: ['sol', 'girassol', 'paz', 'flor', 'coracao', 'sol'],
      ambiente: ['flor', 'girassol'],
      prendedor: 'fita',
      selo: 'WOODSTOCK',
    },
  },
  {
    id: 'emilly-goldberg',
    nome: 'Emilly Goldberg',
    frase: 'Eu sou feita pro amor da cabeça aos pés',
    idade: '16',
    altura: '1,60 m',
    mbti: 'ENFP',
    pronomes: 'Ela/Dela',
    bandeiras: ['lesbica'],
    gostos: [
      'Autocuidado',
      'Plásticas',
      'Drama',
      'Cigarros com sabor',
      'Unhas compridas',
      'Atenção',
      'Intrigas',
    ],
    imagem: 'emilly-goldberg',
    alt: 'Card da Emilly Goldberg: faixa rosa com recorte de jornal, polaroid com laços, a palavra “Sexxy” em glitter, blush da Dior, maço de dinheiro rosa, a frase “Eu sou feita pro amor da cabeça aos pés”, o nome em letra cursiva rosa entre maquiagem e perfume, os adesivos “Slay Queen” e “I am a Star!”, marca de beijo, pirulito, corações e o desenho de Emilly, loira, com óculos de coração na cabeça e casaco rosa.',
    extras: [
      {
        imagem: 'emilly-goldberg-sims',
        alt: 'Captura do The Sims 4 com o rosto da Emilly Goldberg: loira de olhos azuis, cabelo comprido e ondulado e um colar com pingente.',
        legenda: 'Emilly Goldberg no The Sims 4',
      },
    ],
    retrato: { x: 77, y: 44, zoom: 2.2 },
    tema: {
      cor: '#ff99c1',
      fundo: '#ffc8dd',
      papel: '#ffffff',
      pauta: '#f3d3df',
      tinta: '#4a1631',
      destaque: '#c2185b',
      nome: '#d0457f',
      fonte: "'Great Vibes', cursive",
      elementos: ['laco', 'coroa', 'beijo', 'pirulito', 'brilho', 'coracao'],
      ambiente: ['coracao', 'brilho'],
      prendedor: 'laco',
      selo: 'SLAY QUEEN',
    },
  },
  {
    id: 'diana-dangelo',
    nome: 'Diana D’Angelo',
    coracao: 'Alicia',
    frase: 'Please don’t use me, I am broken',
    fraseIdioma: 'en',
    idade: '17',
    altura: '1,78 m',
    mbti: 'INFP',
    pronomes: 'Ela/Dela',
    bandeiras: ['lesbica', 'trans'],
    gostos: [
      'Jogar no pc',
      'Ver anime',
      'Livros cheios de pq das difíceis',
      'Casos criminais',
      'Ser gada de mulher',
      'Música japonesa',
    ],
    imagem: 'diana-dangelo',
    alt: 'Card da Diana D’Angelo: faixa vermelha com o nome Alicia dentro de um coração, bilhete escrito “Please don’t use me, I am broken”, borboleta, coração com olho, morcego esqueleto, Kuromi, disco de vinil, sangue escorrendo do alto, olhos, caveira em chamas, rabisco, o nome em letras vermelhas com flores e o desenho de Diana, de cabelo ruivo, olhos verdes, batom preto, colete e gargantilha.',
    retrato: { x: 72, y: 31, zoom: 2.3 },
    tema: {
      cor: '#cf1d2d',
      fundo: '#170709',
      papel: '#ffffff',
      pauta: '#e3d8d8',
      tinta: '#1a0d0e',
      destaque: '#a3121f',
      nome: '#a3121f',
      nomeNoFundo: '#e8414e',
      fonte: "'Playfair Display', serif",
      elementos: ['borboleta', 'olho', 'vinil', 'morcego', 'rabisco', 'coracao'],
      ambiente: ['gota', 'borboleta'],
      prendedor: 'fita',
      selo: '',
    },
  },
];

// Tema do livro, usado na capa e por quem não tiver tema próprio.
export const TEMA_NEUTRO = {
  cor: '#4a4a4a',
  fundo: '#e9e6df',
  papel: '#fffefb',
  pauta: '#d5dbe3',
  tinta: '#1a1a1a',
  destaque: '#1a1a1a',
  nome: '#1a1a1a',
  fonte: "'Kaushan Script', cursive",
  elementos: ['coracao-pixel', 'estrela', 'rabisco', 'coracao'],
  ambiente: ['coracao-pixel', 'estrela'],
  prendedor: 'fita',
  selo: '',
};

// Bandeiras que aparecem nos cards (listras de cima para baixo).
export const BANDEIRAS = {
  lesbica: { nome: 'lésbica', listras: ['#d52d00', '#ef7627', '#ff9a56', '#ffffff', '#d162a4', '#b55690', '#a30262'] },
  agenero: { nome: 'agênero', listras: ['#000000', '#bcc4c7', '#ffffff', '#b7f684', '#ffffff', '#bcc4c7', '#000000'] },
  'nao-binaria': { nome: 'não binária', listras: ['#fcf434', '#ffffff', '#9c59d1', '#2c2c2c'] },
  trans: { nome: 'trans', listras: ['#5bcefa', '#f5a9b8', '#ffffff', '#f5a9b8', '#5bcefa'] },
};
