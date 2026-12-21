import '@fontsource/short-stack/latin-400.css';
import '@fontsource/kaushan-script/latin-400.css';
import '@fontsource/cinzel-decorative/latin-700.css';
import '@fontsource/damion/latin-400.css';
import '@fontsource/great-vibes/latin-400.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import './estilo.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import { BANDEIRAS, PERSONAGENS, TEMA_NEUTRO } from '../personagens.js';
import { criarCenario } from './cenario.js';
import { svgDoElemento } from './elementos.js';
import { estourar, gestoDe } from './gestos.js';
import { imagem } from './imagens.js';
import { recorte } from './recortes.js';
import { aplicarVariaveis, temaDe } from './tema.js';
import { criarVisor } from './visor.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const raiz = document.documentElement;
const metaCor = document.querySelector('meta[name="theme-color"]');

// ---------- montagem do HTML (texto sempre por textContent) ----------

function el(tag, atributos = {}, texto) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(atributos)) if (v != null && v !== false) e.setAttribute(k, v);
  if (texto != null) e.textContent = texto;
  return e;
}

const soLeitor = (texto) => el('span', { class: 'so-leitor' }, texto);

function svg(nome, classe) {
  const span = el('span', { class: classe, 'data-elemento': nome, 'aria-hidden': 'true' });
  span.innerHTML = svgDoElemento(nome); // SVG fixo do próprio site, não vem de dado editável
  return span;
}

function imagemResponsiva(nomeImagem, alt, tamanhos) {
  const info = imagem(nomeImagem);
  const img = el('img', { alt, loading: 'lazy', decoding: 'async', sizes: tamanhos });
  if (info) {
    img.srcset = info.srcset;
    img.src = info.src;
    img.width = info.largura;
    img.height = info.altura;
  }
  return img;
}

// Adesivo pelo nome: recorte do card original ou, se não houver, desenho do site.
function elemento(nome, classe) {
  const r = recorte(nome);
  if (!r) return svg(nome, classe);
  const span = el('span', { class: classe, 'data-elemento': nome, 'aria-hidden': 'true' });
  const img = el('img', { alt: '', loading: 'lazy', decoding: 'async', width: r.largura, height: r.altura, srcset: r.srcset, sizes: r.srcset && '140px' });
  img.src = r.src;
  span.append(img);
  return span;
}

// A personagem recortada do card: sombra e desenho, dentro das camadas que se
// mexem em separado (rolagem > entrada > toque > respiro).
function figura(p, t, tamanhos) {
  const r = recorte(p.figura);
  const palco = el('div', { class: `palco gesto-${t.gesto}${p.corte ? ` corte-${p.corte}` : ''}` });
  let dentro = palco;
  for (const classe of ['figura-rolagem', 'figura-entrada', 'figura-toque', 'figura-respiro']) {
    const camada = el('div', { class: classe });
    dentro.append(camada);
    dentro = camada;
  }
  for (const [classe, alt] of [['figura-sombra', ''], ['figura', `${p.nome}, desenho recortado do card original`]]) {
    const img = el('img', { class: classe, alt, loading: 'lazy', decoding: 'async', srcset: r.srcset, sizes: tamanhos, width: r.largura, height: r.altura });
    if (!alt) img.setAttribute('aria-hidden', 'true');
    img.src = r.src;
    dentro.append(img);
  }
  return palco;
}

const slides = []; // tudo o que abre na visão ampliada, na ordem da página
const botoesDosSlides = [];

function polaroid(p, t, nomeImagem, alt, legenda, classe) {
  const posicao = el('div', { class: `polaroid-pos ${classe}` });
  const botao = el('button', { class: 'polaroid', type: 'button' });
  const indice = slides.length;
  slides.push({ personagem: p, imagem: imagem(nomeImagem), alt, legenda });
  botoesDosSlides.push(botao);
  botao.dataset.slide = indice;
  if (classe === 'polaroid-principal' && t.prendedor !== 'fita') botao.append(svg(t.prendedor, 'prendedor'));
  else botao.append(el('span', { class: 'prendedor prendedor-fita', 'aria-hidden': 'true' }));
  const tamanhos = classe === 'polaroid-principal' ? '(min-width: 960px) 400px, 78vw' : '(min-width: 960px) 220px, 44vw';
  botao.append(imagemResponsiva(nomeImagem, alt, tamanhos), el('span', { class: 'polaroid-legenda' }, legenda));
  posicao.append(botao);
  return posicao;
}

function ficha(p, i, total) {
  const t = temaDe(p);
  const art = el('article', { class: 'ficha', id: p.id, 'aria-labelledby': `nome-${p.id}` });
  aplicarVariaveis(art, t);

  const temFigura = Boolean(recorte(p.figura));
  const topo = el('header', { class: 'ficha-topo' });
  const numero = String(i + 1).padStart(2, '0');
  topo.append(el('p', { class: 'ficha-num' }, `Ficha ${numero} de ${String(total).padStart(2, '0')}`));
  if (p.coracao) {
    const coracao = el('p', { class: 'coracao' });
    coracao.append(soLeitor('No coração: '), svg('coracao', 'coracao-icone'), document.createTextNode(p.coracao));
    topo.append(coracao);
  }

  // folha do nome: o logotipo desenhado no card ou o nome na letra do tema
  const folhaNome = el('div', { class: `folha-nome${p.logoNaBorda ? ' logo-na-borda' : ''}` });
  const nome = el('h2', { class: 'ficha-nome', id: `nome-${p.id}` });
  const logo = recorte(p.logo);
  if (logo) {
    const img = el('img', { class: 'logo', alt: p.nome, loading: 'lazy', decoding: 'async', srcset: logo.srcset, sizes: '(min-width: 960px) 420px, 82vw', width: logo.largura, height: logo.altura });
    img.src = logo.src;
    nome.append(img);
  } else nome.textContent = p.nome;
  folhaNome.append(nome);

  const faixa = el('div', { class: 'faixa' });
  if (temFigura) faixa.append(figura(p, t, '(min-width: 960px) 520px, 100vw'));
  else faixa.append(polaroid(p, t, p.imagem, p.alt, 'ver o card original', 'polaroid-principal'));

  const papel = el('div', { class: 'papel' });
  const seloImagem = recorte(t.selo);
  if (seloImagem) papel.append(elemento(t.selo, 'selo-recorte'));
  else if (t.selo) papel.append(el('span', { class: 'selo', 'aria-hidden': 'true' }, t.selo));
  if (p.frase) {
    const bilhete = el('p', { class: 'bilhete', lang: p.fraseIdioma || null });
    const foto = recorte(p.fraseImagem);
    if (foto) {
      bilhete.classList.add('bilhete-recorte');
      const img = el('img', { alt: p.frase, loading: 'lazy', decoding: 'async', srcset: foto.srcset, sizes: '190px', width: foto.largura, height: foto.altura });
      img.src = foto.src;
      bilhete.append(img);
    } else bilhete.textContent = `“${p.frase}”`;
    papel.append(bilhete);
  }
  const dados = el('dl', { class: 'dados' });
  for (const [rotulo, valor] of [['Idade', p.idade], ['Altura', p.altura], ['MBTI', p.mbti]]) {
    if (!valor) continue;
    const linha = el('div');
    linha.append(el('dt', {}, rotulo), el('dd', {}, valor));
    dados.append(linha);
  }
  if (temFigura) {
    // o card original continua a um toque, ao lado dos dados
    const linha = el('div', { class: 'papel-topo' });
    linha.append(dados, polaroid(p, t, p.imagem, p.alt, 'ver o card original', 'polaroid-card'));
    papel.append(linha);
  } else papel.append(dados);

  const identidade = el('div', { class: 'identidade' });
  const bandeiras = (p.bandeiras || []).filter((b) => BANDEIRAS[b]);
  if (bandeiras.length) {
    const lista = el('ul', { class: 'bandeiras', 'aria-label': 'Bandeiras' });
    for (const chave of bandeiras) {
      const { nome, listras } = BANDEIRAS[chave];
      const passo = 100 / listras.length;
      const faixas = listras.map((c, k) => `${c} ${k * passo}% ${(k + 1) * passo}%`).join(', ');
      const item = el('li');
      const pano = el('span', { class: 'bandeira', 'aria-hidden': 'true' });
      pano.style.background = `linear-gradient(${faixas})`;
      item.append(pano, el('span', { class: 'bandeira-nome' }, nome));
      lista.append(item);
    }
    identidade.append(lista);
  }
  if (p.pronomes) {
    const pronomes = el('p', { class: 'pronomes' });
    pronomes.append(soLeitor('Pronomes: '), document.createTextNode(p.pronomes));
    identidade.append(pronomes);
  }
  papel.append(identidade);

  // segunda parte da folha: no celular emenda na primeira; no computador ocupa
  // a largura toda, por cima do pé da figura
  const papelGostos = el('div', { class: 'papel papel-gostos' });
  if (p.gostos?.length) {
    papelGostos.append(el('h3', { class: 'gostos-titulo' }, 'Gostos'));
    const lista = el('ul', { class: 'gostos' });
    for (const g of p.gostos) lista.append(el('li', {}, g));
    papelGostos.append(lista);
  }

  // outras imagens da personagem: uma ao lado dos gostos, várias em galeria
  if (p.extras?.length) {
    const galeria = el('div', { class: `galeria${p.extras.length === 1 ? ' galeria-uma' : ''}` });
    for (const extra of p.extras) galeria.append(polaroid(p, t, extra.imagem, extra.alt, extra.legenda, 'polaroid-extra'));
    papelGostos.append(galeria);
  }

  // adesivos: com posição própria (em % da faixa) ou nos seis lugares de sempre
  (t.elementos || []).slice(0, 8).forEach((e, k) => {
    const { nome: qual, x, y, l, giro = 0, atras, anim } = typeof e === 'string' ? { nome: e } : e;
    const solto = x != null;
    const adesivo = el('span', { class: `adesivo ${solto ? 'adesivo-solto' : `adesivo-${(k % 6) + 1}`}${atras ? ' atras' : ''}`, 'data-elemento': qual, 'aria-hidden': 'true' });
    // quem se mexe é o corpo; a sombra fica no desenho, para não ser refeita a cada quadro
    adesivo.append(elemento(qual, 'adesivo-corpo'));
    adesivo.dataset.prof = (atras ? 0.15 + (k % 3) * 0.12 : 0.6 + (k % 3) * 0.2).toFixed(2);
    if (anim) adesivo.dataset.anim = anim;
    if (solto) Object.entries({ left: x, top: y, width: l }).forEach(([lado, v]) => (adesivo.style[lado] = `${v}%`));
    if (solto) adesivo.style.rotate = `${giro}deg`;
    (solto || k < 4 ? faixa : papel).append(adesivo);
  });

  const cartao = el('div', { class: 'cartao' });
  cartao.append(folhaNome, faixa, papel);
  if (papelGostos.children.length) cartao.append(papelGostos);
  art.append(topo, cartao);
  return art;
}

function montar() {
  const main = document.querySelector('#personagens');
  const elenco = document.querySelector('.elenco');
  const abas = document.querySelector('.abas ul');
  const total = PERSONAGENS.length;

  PERSONAGENS.forEach((p, i) => {
    const t = temaDe(p);
    main.append(ficha(p, i, total));

    // capa: polaroids em leque
    const f = total > 1 ? i / (total - 1) : 0.5;
    const item = el('li', { class: 'mini-pos' });
    item.style.setProperty('--x', `${13 + f * 74}%`);
    item.style.setProperty('--giro', `${(f - 0.5) * 26}deg`);
    item.style.setProperty('--arco', `${Math.abs(f - 0.5) * 2}`);
    item.style.setProperty('--camada', String(total - Math.round(Math.abs(f - 0.5) * total)));
    aplicarVariaveis(item, t);
    const link = el('a', { class: 'mini', href: `#${p.id}` });
    const janela = el('span', { class: `mini-foto${p.corte === 'topo' ? ' corte-topo' : ''}` });
    const fig = recorte(p.figura);
    if (fig) {
      // a figura sai da moldura: o rosto fica no meio da foto e o cabelo passa da borda
      const r = p.rosto || { x: 50, y: 20, zoom: 2 };
      const foto = el('img', { class: 'mini-figura', alt: '', decoding: 'async', srcset: fig.srcset, sizes: '(min-width: 960px) 400px, 56vw', width: fig.largura, height: fig.altura });
      foto.src = fig.src;
      foto.style.width = `${r.zoom * 100}%`;
      foto.style.left = `${50 - r.x * r.zoom}%`;
      foto.style.top = `${43 - (r.y * r.zoom * fig.altura) / fig.largura / 1.25}%`; // 1.25 = altura/largura da moldura
      janela.append(foto);
    } else {
      const foto = imagemResponsiva(p.imagem, '', '(min-width: 960px) 180px, 30vw');
      foto.loading = 'eager';
      const r = p.retrato || { x: 50, y: 50, zoom: 1 };
      foto.style.setProperty('--rx', `${r.x}%`);
      foto.style.setProperty('--ry', `${r.y}%`);
      foto.style.setProperty('--zoom', r.zoom);
      janela.append(foto);
    }
    // o GSAP anima o link na entrada; o cartão dentro dele cuida do toque/hover
    const cartao = el('span', { class: 'mini-cartao' });
    cartao.append(janela, el('span', { class: 'mini-nome' }, p.nome.split(' ')[0]));
    link.append(cartao);
    item.append(link);
    elenco.append(item);

    // abas fixas no topo
    const aba = el('li');
    aplicarVariaveis(aba, t);
    aba.append(el('a', { href: `#${p.id}` }, p.nome.split(' ')[0]));
    abas.append(aba);
  });
}

// ---------- tema da página ----------

let temaAtivo = null;
let cenario;

function ativar(indice, origem) {
  if (indice === temaAtivo) return;
  temaAtivo = indice;
  const t = indice < 0 ? TEMA_NEUTRO : temaDe(PERSONAGENS[indice]);
  aplicarVariaveis(raiz, t);
  metaCor.setAttribute('content', t.fundo);
  cenario?.mudarTema(t, origem);
  document.querySelectorAll('.abas a').forEach((a, k) => {
    if (k === indice) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  // só a ficha na tela mantém o respiro e os adesivos em movimento
  document.querySelectorAll('.ficha').forEach((f, k) => f.classList.toggle('ativa', k === indice));
  const aba = document.querySelectorAll('.abas li')[indice];
  const trilho = document.querySelector('.abas ul');
  if (aba) trilho.scrollTo({ left: aba.offsetLeft - (trilho.clientWidth - aba.clientWidth) / 2, behavior: reduzido ? 'auto' : 'smooth' });
}

// ---------- animações ----------

function animar() {
  const fichas = gsap.utils.toArray('.ficha');

  // troca de tema: a ficha que cruza o meio da tela veste a página
  const meio = '62%';
  ScrollTrigger.create({
    trigger: '.capa',
    start: `top ${meio}`,
    end: `bottom ${meio}`,
    onToggle: (s) => s.isActive && ativar(-1, { x: innerWidth / 2, y: 0 }),
  });
  fichas.forEach((art, i) => {
    ScrollTrigger.create({
      trigger: art,
      start: `top ${meio}`,
      end: `bottom ${meio}`,
      onToggle: (s) => s.isActive && ativar(i, { x: innerWidth / 2, y: s.direction > 0 ? innerHeight : 0 }),
    });
  });

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const titulo = SplitText.create('.capa-titulo', { type: 'words,chars' });
    gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .from(titulo.chars, { yPercent: 110, opacity: 0, rotate: () => gsap.utils.random(-25, 25), stagger: 0.035, duration: 0.7, ease: 'back.out(2)' })
      .from('.capa-sobre, .capa-texto', { y: 14, opacity: 0, stagger: 0.1, duration: 0.5 }, '-=0.5')
      .from('.mini', { y: 160, opacity: 0, rotate: () => gsap.utils.random(-30, 30), stagger: 0.08, duration: 0.8, ease: 'back.out(1.3)' }, '-=0.6')
      .from('.abas li', { y: -24, opacity: 0, stagger: 0.05, duration: 0.5 }, '-=0.6')
      .from('.capa-rolar', { opacity: 0, duration: 0.6 }, '-=0.2');

    fichas.forEach((art, i) => {
      const tema = temaDe(PERSONAGENS[i]);
      const q = gsap.utils.selector(art);
      const tl = gsap.timeline({ scrollTrigger: { trigger: art, start: 'top 72%', once: true }, defaults: { ease: 'power3.out' } });
      // nem toda ficha tem selo, bilhete ou coração: só anima o que existe
      const entrar = (alvos, vars, posicao) => alvos.length && tl.from(alvos, vars, posicao);
      entrar(q('.ficha-num'), { x: -24, opacity: 0, duration: 0.5 }, 0);
      entrar(q('.coracao'), { scale: 0, rotate: -25, duration: 0.55, ease: 'back.out(3)' }, 0.15);
      entrar(q('.folha-nome'), { y: 30, opacity: 0, duration: 0.5 }, 0.1);
      if (q('.logo').length) {
        // o logotipo é carimbado na folha
        entrar(q('.logo'), { scale: 1.35, rotate: -7, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' }, 0.3);
      } else {
        const nome = SplitText.create(art.querySelector('.ficha-nome'), { type: 'words,chars' });
        entrar(nome.chars, { yPercent: 90, opacity: 0, rotate: () => gsap.utils.random(-14, 14), stagger: 0.025, duration: 0.65, ease: 'back.out(2.2)' }, 0.25);
      }
      entrar(q('.faixa'), { opacity: 0, duration: 0.4 }, 0.15);
      entrar(q('.adesivo.atras'), { scale: 0, rotate: () => gsap.utils.random(-60, 60), stagger: 0.07, duration: 0.8, ease: 'back.out(1.9)' }, 0.4);
      const dentro = q('.figura-entrada');
      if (dentro.length) gestoDe(tema.gesto).entrar(tl, dentro, 0.45);
      entrar(q('.polaroid-principal'), { y: -110, rotate: -16, opacity: 0, duration: 0.9, ease: 'back.out(1.5)' }, 0.45);
      entrar(q('.adesivo:not(.atras)'), { scale: 0, rotate: () => gsap.utils.random(-120, 120), stagger: 0.09, duration: 0.6, ease: 'back.out(3)' }, 0.95);

      // a folha de dados tem o próprio gatilho: entra quando chega na tela
      const tlPapel = gsap.timeline({ scrollTrigger: { trigger: q('.papel')[0], start: 'top 88%', once: true }, defaults: { ease: 'power3.out' } });
      const escrever = (alvos, vars, posicao) => alvos.length && tlPapel.from(alvos, vars, posicao);
      escrever(q('.selo, .selo-recorte'), { scale: 1.8, rotate: 18, opacity: 0, duration: 0.45, ease: 'back.out(2)' }, 0.1);
      escrever(q('.bilhete, .dados > div, .bandeiras li, .pronomes'), { x: -18, opacity: 0, stagger: 0.05, duration: 0.4 }, 0.1);
      escrever(q('.polaroid-card'), { y: -70, rotate: 14, opacity: 0, duration: 0.8, ease: 'back.out(1.6)' }, 0.25);

      const gostos = q('.gostos-titulo, .gostos li');
      if (gostos.length) gsap.from(gostos, { x: -22, opacity: 0, stagger: 0.05, duration: 0.4, ease: 'power3.out', scrollTrigger: { trigger: gostos[0], start: 'top 92%', once: true } });
      const extras = q('.polaroid-extra');
      if (extras.length) gsap.from(extras, { y: 50, rotate: -10, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'back.out(1.6)', scrollTrigger: { trigger: extras[0], start: 'top 95%', once: true } });

      // profundidade na rolagem: fundo, figura e frente em velocidades diferentes
      const rolagem = { trigger: art, start: 'top bottom', end: 'bottom top', scrub: true };
      gsap.to(q('.adesivo'), { y: (_, alvo) => -90 * Number(alvo.dataset.prof), ease: 'none', scrollTrigger: { ...rolagem } });
      if (dentro.length) gsap.fromTo(q('.figura-rolagem'), { y: 16 }, { y: -16, ease: 'none', scrollTrigger: { ...rolagem } });

      // toque na figura: gesto do tema e pedacinhos voando
      const toque = q('.figura-toque')[0];
      const faixa = q('.faixa')[0];
      let gesto;
      toque?.addEventListener('click', (e) => {
        gesto?.progress(1);
        gesto = gestoDe(tema.gesto).tocar(toque);
        const r = faixa.getBoundingClientRect();
        estourar(faixa, e.clientX - r.left, e.clientY - r.top, (n) => elemento(n), tema.estouro);
      });
    });

    // no computador, as camadas acompanham o mouse
    const comMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (comMouse) {
      fichas.forEach((art) => {
        const faixa = art.querySelector('.faixa');
        const camadas = [...art.querySelectorAll('.figura-rolagem, .adesivo')].map((c) => [gsap.quickTo(c, 'x', { duration: 0.6, ease: 'power3.out' }), c.dataset.prof ? 26 * Number(c.dataset.prof) : 7]);
        const mover = (v) => camadas.forEach(([para, forca]) => para(v * forca));
        faixa.addEventListener('pointermove', (e) => {
          const r = faixa.getBoundingClientRect();
          mover((e.clientX - r.left) / r.width - 0.5);
        });
        faixa.addEventListener('pointerleave', () => mover(0));
      });
    }
  });

  mm.add('(prefers-reduced-motion: reduce)', () => {
    fichas.forEach((art) => {
      gsap.from(art.querySelector('.cartao'), { opacity: 0, duration: 0.2, scrollTrigger: { trigger: art, start: 'top 90%', once: true } });
    });
  });
}

// ---------- início ----------

montar();
cenario = criarCenario(document.querySelector('.cenario'), { reduzido });
ativar(-1);

const visor = criarVisor({
  dialog: document.querySelector('.visor'),
  slides,
  reduzido,
  aoMudar: (slide) => ativar(PERSONAGENS.indexOf(slides[slide].personagem)),
  aoFechar: (slide) => botoesDosSlides[slide],
});
document.querySelector('#personagens').addEventListener('click', (e) => {
  const botao = e.target.closest('.polaroid');
  if (botao) visor.abrir(Number(botao.dataset.slide), botao);
});

animar();
// as fontes e as imagens mudam a altura das fichas: recalcula os gatilhos
document.fonts.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());
