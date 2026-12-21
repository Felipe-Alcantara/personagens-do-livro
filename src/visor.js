// Visão ampliada: os cards originais em tela cheia, um ao lado do outro.
// No celular, desliza-se o dedo para trocar de card (rolagem nativa com
// "scroll snap"); no computador, setas na tela e no teclado. A polaroid
// tocada "voa" até o tamanho grande e volta ao fechar.
import { gsap } from 'gsap';

export function criarVisor({ dialog, slides, reduzido, aoMudar, aoFechar }) {
  const trilho = dialog.querySelector('.visor-trilho');
  const titulo = dialog.querySelector('.visor-titulo');
  const conta = dialog.querySelector('.visor-conta');
  const [anterior, proxima] = dialog.querySelectorAll('.visor-seta');
  let atual = 0;
  let fechando = false;

  slides.forEach((s, i) => {
    const li = document.createElement('li');
    li.className = 'visor-slide';
    li.setAttribute('aria-label', `${i + 1} de ${slides.length}: ${s.personagem.nome}`);
    const figura = document.createElement('figure');
    const img = document.createElement('img');
    img.alt = s.alt;
    img.decoding = 'async';
    img.loading = 'lazy';
    if (s.imagem) {
      img.sizes = '(min-width: 960px) 80vw, 100vw';
      img.srcset = s.imagem.srcset;
      img.src = s.imagem.src;
      img.width = s.imagem.largura;
      img.height = s.imagem.altura;
      // a versão pequena já está no cache: aparece na hora enquanto a grande carrega
      img.style.backgroundImage = `url("${s.imagem.pequena}")`;
    }
    const legenda = document.createElement('figcaption');
    legenda.append(document.createTextNode(`${s.personagem.nome}${s.legenda === 'ver o card original' ? '' : ` · ${s.legenda}`} · `));
    if (s.imagem?.original) {
      const link = document.createElement('a');
      link.href = s.imagem.original;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'abrir em tamanho real';
      legenda.append(link);
    }
    figura.append(img, legenda);
    li.append(figura);
    trilho.append(li);
  });

  function mostrar(i) {
    atual = i;
    titulo.textContent = slides[i].personagem.nome;
    conta.textContent = `${i + 1} / ${slides.length}`;
    anterior.disabled = i === 0;
    proxima.disabled = i === slides.length - 1;
    aoMudar(i);
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting && dialog.open && !fechando) mostrar([...trilho.children].indexOf(e.target));
      }
    },
    { root: trilho, threshold: 0.6 },
  );
  [...trilho.children].forEach((li) => observador.observe(li));

  function irPara(i) {
    const alvo = Math.max(0, Math.min(slides.length - 1, i));
    trilho.scrollTo({ left: alvo * trilho.clientWidth, behavior: reduzido ? 'auto' : 'smooth' });
  }

  // anima uma imagem do retângulo "de" até onde ela está agora
  function voar(img, de, duracao) {
    const b = img.getBoundingClientRect();
    if (!de || !b.width) return gsap.to({}, { duration: 0 });
    return gsap.from(img, {
      x: de.left - b.left,
      y: de.top - b.top,
      scaleX: de.width / b.width,
      scaleY: de.height / b.height,
      transformOrigin: '0 0',
      duration: duracao,
      ease: 'expo.out',
      clearProps: 'transform',
    });
  }

  function abrir(i, botao) {
    fechando = false;
    raizBloqueada(true);
    dialog.showModal();
    trilho.style.scrollBehavior = 'auto';
    trilho.scrollLeft = i * trilho.clientWidth;
    trilho.style.scrollBehavior = '';
    mostrar(i);
    const imgGrande = trilho.children[i].querySelector('img');
    const origem = botao?.querySelector('img')?.getBoundingClientRect();
    gsap.fromTo(dialog, { '--veu': 0 }, { '--veu': 1, duration: reduzido ? 0.15 : 0.45, ease: 'power2.out' });
    gsap.fromTo(dialog.querySelectorAll('.visor-topo, .visor-base, figcaption'), { opacity: 0 }, { opacity: 1, duration: 0.3, delay: reduzido ? 0 : 0.35 });
    if (!reduzido) voar(imgGrande, origem, 0.75);
  }

  function fechar() {
    if (fechando || !dialog.open) return;
    fechando = true;
    const imgGrande = trilho.children[atual].querySelector('img');
    const deGrande = imgGrande.getBoundingClientRect();
    const botao = aoFechar(atual);
    raizBloqueada(false);
    // se trocou de card lá dentro, a página vai até a ficha certa por baixo
    const caixa = botao?.getBoundingClientRect();
    if (botao && caixa && (caixa.bottom < 0 || caixa.top > innerHeight)) {
      botao.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    const terminar = () => {
      dialog.close();
      gsap.set(imgGrande, { clearProps: 'transform,opacity' });
      botao?.focus({ preventScroll: true });
    };
    gsap.to(dialog.querySelectorAll('.visor-topo, .visor-base, figcaption'), { opacity: 0, duration: 0.15 });
    gsap.to(dialog, { '--veu': 0, duration: reduzido ? 0.15 : 0.4, ease: 'power2.in' });
    const destino = botao?.querySelector('img')?.getBoundingClientRect();
    if (reduzido || !destino) {
      gsap.to(imgGrande, { opacity: 0, duration: 0.15, onComplete: terminar });
      return;
    }
    gsap.to(imgGrande, {
      x: destino.left - deGrande.left,
      y: destino.top - deGrande.top,
      scaleX: destino.width / deGrande.width,
      scaleY: destino.height / deGrande.height,
      transformOrigin: '0 0',
      duration: 0.5,
      ease: 'expo.inOut',
      onComplete: terminar,
    });
  }

  function raizBloqueada(sim) {
    document.documentElement.classList.toggle('visor-aberto', sim);
  }

  dialog.querySelector('.visor-fechar').addEventListener('click', fechar);
  anterior.addEventListener('click', () => irPara(atual - 1));
  proxima.addEventListener('click', () => irPara(atual + 1));
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault(); // Esc: fecha com a animação
    fechar();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') irPara(atual + 1);
    if (e.key === 'ArrowLeft') irPara(atual - 1);
  });
  // tocar fora da imagem fecha
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.classList.contains('visor-slide') || e.target.tagName === 'FIGURE') fechar();
  });

  return { abrir };
}
