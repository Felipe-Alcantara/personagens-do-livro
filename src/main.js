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
import { imagem } from './imagens.js';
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
  const tamanhos = classe === 'polaroid-principal' ? '(min-width: 960px) 400px, 78vw' : '(min-width: 960px) 180px, 40vw';
  botao.append(imagemResponsiva(nomeImagem, alt, tamanhos), el('span', { class: 'polaroid-legenda' }, legenda));
  posicao.append(botao);
  return posicao;
}

function ficha(p, i, total) {
  const t = temaDe(p);
  const art = el('article', { class: 'ficha', id: p.id, 'aria-labelledby': `nome-${p.id}` });
  aplicarVariaveis(art, t);

  const topo = el('header', { class: 'ficha-topo' });
  const numero = String(i + 1).padStart(2, '0');
  topo.append(el('p', { class: 'ficha-num' }, `Ficha ${numero} de ${String(total).padStart(2, '0')}`));
  topo.append(el('h2', { class: 'ficha-nome', id: `nome-${p.id}` }, p.nome));
  if (p.coracao) {
    const coracao = el('p', { class: 'coracao' });
    coracao.append(soLeitor('No coração: '), svg('coracao', 'coracao-icone'), document.createTextNode(p.coracao));
    topo.append(coracao);
  }

  const faixa = el('div', { class: 'faixa' });
  faixa.append(polaroid(p, t, p.imagem, p.alt, 'ver o card original', 'polaroid-principal'));
  for (const extra of p.extras || []) faixa.append(polaroid(p, t, extra.imagem, extra.alt, extra.legenda, 'polaroid-extra'));

  const papel = el('div', { class: 'papel' });
  if (t.selo) papel.append(el('span', { class: 'selo', 'aria-hidden': 'true' }, t.selo));
  if (p.frase) {
    const bilhete = el('p', { class: 'bilhete', lang: p.fraseIdioma || null });
    bilhete.textContent = `“${p.frase}”`;
    papel.append(bilhete);
  }
  const dados = el('dl', { class: 'dados' });
  for (const [rotulo, valor] of [['Idade', p.idade], ['Altura', p.altura], ['MBTI', p.mbti]]) {
    if (!valor) continue;
    const linha = el('div');
    linha.append(el('dt', {}, rotulo), el('dd', {}, valor));
    dados.append(linha);
  }
  papel.append(dados);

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

  if (p.gostos?.length) {
    papel.append(el('h3', { class: 'gostos-titulo' }, 'Gostos'));
    const lista = el('ul', { class: 'gostos' });
    for (const g of p.gostos) lista.append(el('li', {}, g));
    papel.append(lista);
  }

  // adesivos: os quatro primeiros na faixa, o resto na folha
  (t.elementos || []).slice(0, 6).forEach((nome, k) => {
    const adesivo = svg(nome, `adesivo adesivo-${k + 1}`);
    adesivo.dataset.prof = (0.4 + ((k * 37) % 60) / 100).toFixed(2);
    (k < 4 ? faixa : papel).append(adesivo);
  });

  const cartao = el('div', { class: 'cartao' });
  cartao.append(faixa, papel);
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
    const janela = el('span', { class: 'mini-foto' });
    const foto = imagemResponsiva(p.imagem, '', '(min-width: 960px) 180px, 30vw');
    foto.loading = 'eager';
    const r = p.retrato || { x: 50, y: 50, zoom: 1 };
    foto.style.setProperty('--rx', `${r.x}%`);
    foto.style.setProperty('--ry', `${r.y}%`);
    foto.style.setProperty('--zoom', r.zoom);
    janela.append(foto);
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

    fichas.forEach((art) => {
      const nome = SplitText.create(art.querySelector('.ficha-nome'), { type: 'words,chars' });
      const q = gsap.utils.selector(art);
      const tl = gsap.timeline({ scrollTrigger: { trigger: art, start: 'top 80%', once: true }, defaults: { ease: 'power3.out' } });
      // nem toda ficha tem selo, bilhete ou coração: só anima o que existe
      const entrar = (alvos, vars, posicao) => alvos.length && tl.from(alvos, vars, posicao);
      entrar(q('.ficha-num'), { x: -24, opacity: 0, duration: 0.5 }, 0);
      entrar(nome.chars, { yPercent: 90, opacity: 0, rotate: () => gsap.utils.random(-14, 14), stagger: 0.025, duration: 0.65, ease: 'back.out(2.2)' }, 0.05);
      entrar(q('.faixa'), { clipPath: 'inset(0% 100% 0% 0% round 22px)', duration: 0.7, ease: 'power3.inOut' }, 0.2);
      entrar(q('.papel'), { y: 40, opacity: 0, duration: 0.6 }, 0.35);
      entrar(q('.coracao'), { scale: 0, rotate: -25, duration: 0.55, ease: 'back.out(3)' }, 0.45);
      entrar(q('.polaroid-pos'), { y: -110, rotate: -16, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'back.out(1.5)' }, 0.45);
      entrar(q('.selo, .bilhete, .dados > div, .bandeiras li, .pronomes, .gostos-titulo'), { x: -18, opacity: 0, stagger: 0.04, duration: 0.4 }, 0.6);
      entrar(q('.adesivo'), { scale: 0, rotate: () => gsap.utils.random(-120, 120), stagger: 0.05, duration: 0.6, ease: 'back.out(3)' }, 0.7);
      entrar(q('.gostos li'), { x: -22, opacity: 0, stagger: 0.04, duration: 0.4 }, 0.85);

      // parallax leve: adesivos e polaroid andam em velocidades diferentes
      gsap.to(q('.adesivo'), {
        y: (_, alvo) => -70 * Number(alvo.dataset.prof),
        ease: 'none',
        scrollTrigger: { trigger: art, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.fromTo(
        q('.polaroid-principal'),
        { yPercent: 4 },
        { yPercent: -4, ease: 'none', scrollTrigger: { trigger: art, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    });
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
