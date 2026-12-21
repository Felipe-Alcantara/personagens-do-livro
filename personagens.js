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
//  Recortes do card (opcionais, em imagens/recortes/, PNG com fundo
//  transparente ou SVG): "figura" é o desenho da personagem, que vira a
//  protagonista da ficha; "logo" é o nome desenhado. Sem eles, a ficha mostra
//  o card na polaroid grande e o nome escrito na letra do tema.
//    corte: lado em que o card corta a figura ('topo' ou 'direita'); o site
//      encosta esse lado na borda da faixa para o corte não aparecer.
//    rosto: onde fica o rosto na figura, para a miniatura da capa
//      (x e y em % da figura; zoom = largura da figura / largura da miniatura).
//
//  "elementos" são os adesivos da ficha. Cada um é só o nome, ou
//  { nome, x, y, l, giro, atras, anim }: x, y e l (largura) em % da faixa,
//  giro em graus, atras: true põe atrás da figura e anim escolhe o movimento
//  (balancar, girar, flutuar, bater, bater-asas, acenar, sacolejar, pulsar).
//  O nome pode ser de um recorte ou de um desenho do site: morcego, caveira,
//  coracao-pixel, rosa, cruz, teia, lua, estrela, brilho, planeta, alien,
//  controle, sol, flor, girassol, paz, coracao, laco, beijo, pirulito, coroa,
//  gota, borboleta, olho, vinil, rabisco. "ambiente" (o que se move no fundo da
//  página) e "estouro" (o que voa ao tocar na figura) usam os mesmos nomes.
//  "selo" é um texto ou o nome de um recorte.
//  Movimento da figura ("gesto"): suave, show, orbita, danca, salto, sangue.
//  Troca de tema ("troca"): mancha, rasgo, portal, sol, coracao, sangue.
//  Bandeiras: as chaves de BANDEIRAS, no fim do arquivo.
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
    extras: [
      {
        imagem: 'morgan-stella',
        alt: 'Desenho de Morgan e Stella de mãos dadas numa alameda de outono; um emoji cobre o rosto da Stella.',
        legenda: 'Morgan e Stella',
      },
    ],
    figura: 'morgan-figura',
    logo: 'morgan-logo',
    rosto: { x: 54, y: 15, zoom: 2.6 },
    tema: {
      cor: '#6c6c6c', // faixa lateral do card
      fundo: '#121212', // fundo da página quando a ficha está na tela
      papel: '#ffffff',
      pauta: '#d6d6d6',
      tinta: '#141414',
      destaque: '#6b3fa0', // detalhes e foco do teclado (o roxo da lua do nome)
      nome: '#141414', // cor do nome (o site troca por uma mais legível se faltar contraste)
      fonte: "'Kaushan Script', cursive",
      elementos: [
        { nome: 'morgan-guitarra', x: -9, y: 6, l: 66, giro: -6, atras: true, anim: 'balancar' },
        { nome: 'morgan-anjo', x: 74, y: 1, l: 27, giro: 6, atras: true, anim: 'flutuar' },
        { nome: 'morgan-cruz', x: 80, y: 60, l: 22, giro: 10, anim: 'balancar' },
        { nome: 'morcego', x: 2, y: -4, l: 21, giro: -14, atras: true, anim: 'bater' },
        { nome: 'morcego', x: 86, y: 34, l: 13, giro: 12, atras: true, anim: 'bater' },
      ],
      ambiente: ['morcego'],
      estouro: ['morcego', 'rosa', 'caveira'],
      gesto: 'show',
      troca: 'rasgo',
      prendedor: 'alfinete', // fita | alfinete | laco
      selo: 'morgan-botton',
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
    extras: [
      {
        imagem: 'venus-desenho',
        alt: 'Desenho da Venus Hathaway de touca preta, óculos, fones no pescoço e moletom xadrez roxo, com um curativo no rosto.',
        legenda: 'Venus',
      },
      {
        imagem: 'venus-emilly-desenho',
        alt: 'Desenho da Emilly e da Venus lado a lado, com folhas de outono ao fundo.',
        legenda: 'Venus e Emilly',
      },
      {
        imagem: 'venus-emilly-danca',
        alt: 'Desenho da Venus segurando a Emilly num passo de dança, com vestido vermelho.',
        legenda: 'Venus e Emilly dançando',
      },
      {
        imagem: 'venus-emilly-beijo',
        alt: 'Desenho da Emilly segurando o rosto da Venus, coberto de marcas de beijo.',
        legenda: 'Marcas de beijo',
      },
      {
        imagem: 'venus-emilly-sims-1',
        alt: 'Captura do The Sims 4: Emilly e Venus abraçadas sob a aurora boreal, ao lado de um telescópio.',
        legenda: 'Venus e Emilly no The Sims 4',
      },
    ],
    figura: 'venus-figura',
    logo: 'venus-logo',
    corte: 'topo',
    rosto: { x: 43, y: 15, zoom: 2.2 },
    tema: {
      cor: '#940dfd',
      fundo: '#140a24',
      papel: '#ffffff',
      pauta: '#dcd5ea',
      tinta: '#1d1430',
      destaque: '#6a2c91',
      nome: '#6a2c91',
      fonte: "'Cinzel Decorative', serif",
      elementos: [
        { nome: 'venus-saturno', x: 58, y: 5, l: 50, giro: -4, atras: true, anim: 'flutuar' },
        { nome: 'venus-galaxia', x: -5, y: 24, l: 27, giro: -9, atras: true, anim: 'balancar' },
        { nome: 'venus-placa', x: 78, y: 30, l: 25, giro: 9, atras: true, anim: 'balancar' },
        { nome: 'venus-alien', x: -4, y: 64, l: 23, giro: -4, anim: 'acenar' },
        { nome: 'venus-controle', x: 72, y: 78, l: 30, giro: -14, anim: 'flutuar' },
        { nome: 'venus-vidas', x: 62, y: 63, l: 40, giro: -4, anim: 'pulsar' },
      ],
      ambiente: ['estrela', 'brilho'],
      estouro: ['estrela', 'coracao-pixel', 'planeta'],
      gesto: 'orbita',
      troca: 'portal',
      prendedor: 'fita',
      selo: 'venus-game-over',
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
    extras: [
      {
        imagem: 'morgan-stella',
        alt: 'Desenho de Morgan e Stella de mãos dadas numa alameda de outono; um emoji cobre o rosto da Stella.',
        legenda: 'Morgan e Stella',
      },
    ],
    figura: 'stella-figura',
    logo: 'stella-logo',
    rosto: { x: 42, y: 14, zoom: 2.6 },
    tema: {
      cor: '#fffd8c',
      fundo: '#f4c752',
      papel: '#fffef6',
      pauta: '#e8dfc2',
      tinta: '#3d2810',
      destaque: '#9a4a12',
      nome: '#6b3f1f',
      fonte: "'Damion', cursive",
      elementos: [
        { nome: 'stella-sol', x: 5, y: -9, l: 74, giro: 0, atras: true, anim: 'girar' },
        { nome: 'stella-paz', x: 78, y: -2, l: 23, giro: 10, atras: true, anim: 'balancar' },
        { nome: 'stella-violao', x: -13, y: 22, l: 46, giro: -68, atras: true, anim: 'balancar' },
        { nome: 'stella-girassol', x: -7, y: 72, l: 29, giro: 0, anim: 'balancar' },
        { nome: 'stella-kombi', x: 71, y: 74, l: 33, giro: 4, anim: 'sacolejar' },
        { nome: 'stella-flor', x: 88, y: 48, l: 11, giro: 12, atras: true, anim: 'girar' },
      ],
      ambiente: ['stella-flor', 'girassol'],
      estouro: ['stella-flor', 'girassol', 'coracao'],
      gesto: 'danca',
      troca: 'sol',
      prendedor: 'fita',
      selo: 'stella-placa',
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
    figura: 'emilly-figura',
    logo: 'emilly-logo',
    corte: 'direita',
    rosto: { x: 40, y: 24, zoom: 2.4 },
    tema: {
      cor: '#ff99c1',
      fundo: '#ffc8dd',
      papel: '#ffffff',
      pauta: '#f3d3df',
      tinta: '#4a1631',
      destaque: '#c2185b',
      nome: '#d0457f',
      fonte: "'Great Vibes', cursive",
      elementos: [
        { nome: 'emilly-beijo', x: 2, y: 5, l: 20, giro: -14, atras: true, anim: 'pulsar' },
        { nome: 'emilly-pirulito', x: 82, y: 43, l: 19, giro: 14, anim: 'balancar' },
        { nome: 'emilly-laco', x: -7, y: 72, l: 30, giro: -10, anim: 'balancar' },
        { nome: 'emilly-dinheiro', x: 68, y: 77, l: 36, giro: 6, anim: 'sacolejar' },
        { nome: 'emilly-estrela', x: -3, y: 40, l: 14, giro: 14, anim: 'girar' },
      ],
      ambiente: ['emilly-coracao', 'brilho'],
      estouro: ['emilly-coracao', 'emilly-beijo', 'emilly-estrela'],
      gesto: 'salto',
      troca: 'coracao',
      prendedor: 'laco',
      selo: 'emilly-coroa',
    },
  },
  {
    id: 'diana-dangelo',
    nome: 'Diana D’Angelo',
    coracao: 'Alicia',
    frase: 'Please don’t use me, I am broken',
    fraseIdioma: 'en',
    fraseImagem: 'diana-bilhete', // o bilhete do próprio card (opcional)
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
    extras: [
      {
        imagem: 'diana-card-antigo',
        alt: 'Primeiro card da Diana D’Angelo, em papel quadriculado bege, com a personagem de corpo inteiro e versões em miniatura dela e da Alicia.',
        legenda: 'Primeiro card da Diana',
      },
    ],
    figura: 'diana-figura',
    logo: 'diana-logo',
    logoNaBorda: true, // o sangue do logotipo escorre da borda da folha
    corte: 'topo',
    rosto: { x: 46, y: 26, zoom: 2.3 },
    tema: {
      cor: '#cf1d2d',
      fundo: '#170709',
      papel: '#ffffff',
      pauta: '#e3d8d8',
      tinta: '#1a0d0e',
      destaque: '#a3121f',
      nome: '#a3121f',
      fonte: "'Playfair Display', serif",
      elementos: [
        { nome: 'diana-olho', x: -4, y: 9, l: 32, giro: -8, atras: true, anim: 'pulsar' },
        { nome: 'diana-rabisco', x: -8, y: 42, l: 36, giro: 0, atras: true, anim: 'girar' },
        { nome: 'diana-borboleta', x: 76, y: 4, l: 26, giro: 0, anim: 'bater-asas' },
        { nome: 'diana-caveira', x: 79, y: 60, l: 23, giro: 8, atras: true, anim: 'flutuar' },
        { nome: 'diana-morcego', x: -8, y: 82, l: 40, giro: -6, anim: 'bater' },
      ],
      ambiente: ['gota', 'diana-borboleta'],
      estouro: ['diana-borboleta', 'coracao', 'olho'],
      gesto: 'sangue',
      troca: 'sangue',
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
  estouro: ['coracao-pixel', 'estrela'],
  prendedor: 'fita',
  selo: '',
  gesto: 'suave',
  troca: 'mancha',
};

// Bandeiras que aparecem nos cards (listras de cima para baixo).
export const BANDEIRAS = {
  lesbica: { nome: 'lésbica', listras: ['#d52d00', '#ef7627', '#ff9a56', '#ffffff', '#d162a4', '#b55690', '#a30262'] },
  agenero: { nome: 'agênero', listras: ['#000000', '#bcc4c7', '#ffffff', '#b7f684', '#ffffff', '#bcc4c7', '#000000'] },
  'nao-binaria': { nome: 'não binária', listras: ['#fcf434', '#ffffff', '#9c59d1', '#2c2c2c'] },
  trans: { nome: 'trans', listras: ['#5bcefa', '#f5a9b8', '#ffffff', '#f5a9b8', '#5bcefa'] },
};
