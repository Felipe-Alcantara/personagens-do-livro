// Como a figura de cada personagem se mexe: o jeito de entrar em cena e a
// resposta ao toque. O respiro contínuo fica no CSS (classe gesto-<nome>), que
// o navegador anima sozinho, sem depender do JavaScript.
import { gsap } from 'gsap';

const GESTOS = {
  suave: {
    entrar: (tl, f, t) => tl.from(f, { yPercent: 14, opacity: 0, duration: 0.9 }, t),
    tocar: (f) => gsap.timeline().to(f, { scale: 1.03, duration: 0.14 }).to(f, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.4)' }),
  },
  // luz de palco falhando; no toque, balança a cabeça no ritmo
  show: {
    entrar: (tl, f, t) =>
      tl
        .from(f, { keyframes: { opacity: [0, 0.9, 0.1, 1, 0.25, 1], easeEach: 'steps(1)' }, duration: 0.75 }, t)
        .from(f, { yPercent: 9, scale: 1.05, duration: 0.9, ease: 'expo.out' }, t),
    tocar: (f) => gsap.timeline().to(f, { keyframes: { rotate: [0, -2.6, 2.2, -2, 1.4, 0], y: [0, 12, -2, 10, -1, 0] }, duration: 0.8, ease: 'none' }),
  },
  // sobe devagar, sem gravidade; no toque, é puxada pela nave
  orbita: {
    entrar: (tl, f, t) => tl.from(f, { yPercent: 22, rotate: 5, opacity: 0, duration: 1.4, ease: 'expo.out' }, t),
    tocar: (f) => gsap.timeline().to(f, { y: -34, rotate: -3, scaleX: 0.97, duration: 0.45, ease: 'power2.in' }).to(f, { y: 0, rotate: 0, scaleX: 1, duration: 1.3, ease: 'elastic.out(1, 0.45)' }),
  },
  // entra dançando de lado e balança no toque
  danca: {
    entrar: (tl, f, t) => tl.from(f, { xPercent: -26, rotate: -9, opacity: 0, duration: 1.15, ease: 'back.out(1.6)' }, t),
    tocar: (f) => gsap.timeline().to(f, { keyframes: { rotate: [0, 4, -4, 2.6, -1.4, 0], x: [0, 14, -14, 8, -4, 0] }, duration: 1.3, ease: 'none' }),
  },
  // salta de trás da folha; no toque, dá um pulinho
  salto: {
    entrar: (tl, f, t) =>
      tl
        .from(f, { opacity: 0, duration: 0.15 }, t)
        .fromTo(f, { yPercent: 46, scaleY: 1.06, scaleX: 0.95 }, { yPercent: 0, scaleY: 1, scaleX: 1, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, t),
    tocar: (f) =>
      gsap
        .timeline()
        .to(f, { scaleY: 0.96, scaleX: 1.03, duration: 0.12 })
        .to(f, { y: -30, scaleY: 1.03, scaleX: 0.98, duration: 0.22, ease: 'power2.out' })
        .to(f, { y: 0, scaleY: 1, scaleX: 1, duration: 0.8, ease: 'bounce.out' }),
  },
  // desce com o sangue que escorre; no toque, um arrepio curto
  sangue: {
    entrar: (tl, f, t) => tl.from(f, { yPercent: -20, opacity: 0, duration: 1.3, ease: 'power4.out' }, t),
    tocar: (f) => gsap.timeline().to(f, { keyframes: { x: [0, -7, 7, -5, 4, -2, 0] }, duration: 0.42, ease: 'none' }).to(f, { keyframes: { scale: [1, 1.025, 1] }, duration: 0.7 }, 0),
  },
};

export const gestoDe = (nome) => GESTOS[nome] || GESTOS.suave;

// Pedacinhos do tema que voam do ponto tocado.
export function estourar(area, x, y, criar, nomes) {
  for (let i = 0; i < 11; i++) {
    const p = criar(nomes[i % nomes.length]);
    p.className = 'estilhaco';
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    area.append(p);
    const ang = (i / 11) * Math.PI * 2 + gsap.utils.random(-0.3, 0.3);
    const longe = gsap.utils.random(90, 190);
    gsap
      .timeline({ onComplete: () => p.remove() })
      .fromTo(
        p,
        { xPercent: -50, yPercent: -50, scale: 0.2 },
        { x: Math.cos(ang) * longe, y: Math.sin(ang) * longe - 50, scale: gsap.utils.random(0.7, 1.3), rotate: gsap.utils.random(-160, 160), duration: 0.6, ease: 'power3.out' },
      )
      .to(p, { y: '+=120', opacity: 0, duration: 0.6, ease: 'power2.in' }, 0.45);
  }
}
