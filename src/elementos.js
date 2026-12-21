// Biblioteca de elementos decorativos (SVG). O tema de cada personagem, em
// personagens.js, escolhe por nome quais aparecem como adesivo na ficha
// ("elementos") e quais se movem no fundo da página ("ambiente").
// "currentColor" vira a cor do tema; as outras cores são do próprio desenho
// (a rosa é sempre negra, como no card da Morgan).

export const ELEMENTOS = {
  // vetorizado do logotipo do card da Morgan
  morcego: {
    caixa: '0 0 456 276',
    svg: '<path fill="currentColor" d="M416,27c4,0,8,0,12,3c0,1,0,2,0,3c-1,0-2,1-3,1c-9,4-16,9-23,15c-1,1-1,1-2,2c-5,4-8,9-11,15c0,1-1,2-1,3c-7,11-8,25-5,38c1,3,2,5,4,7c2,3,2,3,2,7c-1,3-1,3-4,5c-2,0-3,1-5,1c-19,5-33,16-43,31c-4,7-5,12-5,19c-1,4-1,6-3,9c-4,2-7,3-12,4c-10,1-17,6-24,13c-1,1-2,2-3,3c-8,8-11,19-13,30c0,2,0,2-2,5c-2,0-2,0-5,0c-2-1-2-1-3-3c-10-9-21-11-34-11c0,0,0,0-3,0c-10,1-18,3-26,10c-2,1-4,2-7,2c-2-1-2-1-3-3c-4-4-8-6-13-8c-1,0-2,0-3-1c-16-6-33-5-49,1c-3,2-6,4-9,6s-4,3-8,3c-3-2-4-5-4-8c-5-14-15-24-27-31c-17-8-36-8-54-3c-3,1-3,1-7,1c0-1-1-2-1-3c14-26,54-35,80-43c31-10,31-10,38-24c2-2,3-3,6-4c3,3,5,5,7,9c2,5,5,9,9,13c1,1,1,1,2,2c10,10,26,18,40,20c1,0,2,0,3,0c6,1,9,2,14-2c1-2,1-2,1-5c-1-4-3-7-5-10s-4-6-3-10c2-1,2-1,4-2c3,1,3,1,5,2c5,2,8,3,13,1c5-3,8-7,11-13c1-2,2-3,5-4c5,4,6,9,8,15c1,2,1,4,2,6c3,2,6,1,9,1c13-8,20-27,23-41c2-10,2-22-3-31c-1-3-1-3,0-6c1-2,1-2,2-3c2,0,3,0,5,0c12,1,22,0,34-6c1,0,1-1,2-1c4-2,7-4,11-6c13-7,26-14,41-18c1,0,3-1,4-1c10-3,19-5,29-5Z"/>',
  },
  caveira: {
    caixa: '0 0 9 9',
    svg: '<path fill="currentColor" shape-rendering="crispEdges" d="M2 0h5v1H2zM1 1h7v1H1zM0 2h9v1H0zM0 3h2v2H0zM4 3h1v2H4zM7 3h2v2H7zM0 5h9v1H0zM1 6h3v1H1zM5 6h3v1H5zM2 7h1v1H2zM4 7h1v1H4zM6 7h1v1H6zM2 8h5v1H2z"/>',
  },
  'coracao-pixel': {
    caixa: '0 0 7 6',
    svg: '<path fill="#e3263b" shape-rendering="crispEdges" d="M1 0h2v1H1zM4 0h2v1H4zM0 1h7v2H0zM1 3h5v1H1zM2 4h3v1H2zM3 5h1v1H3z"/><path fill="#ff8d9b" shape-rendering="crispEdges" d="M1 1h1v1H1z"/>',
  },
  rosa: {
    caixa: '0 0 64 64',
    svg: '<path fill="#1b1b1d" d="M32 4c9 0 15 6 15 13s-6 14-15 14-15-7-15-14S23 4 32 4Z"/><path fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.6" stroke-linecap="round" d="M32 10c5 0 8 3 7 7s-6 5-9 3-1-7 3-6M24 12c-3 4-2 10 3 13M40 12c3 4 2 10-3 13M22 20c3 7 14 9 20 2"/><path fill="none" stroke="#1b1b1d" stroke-width="2.6" stroke-linecap="round" d="M32 31c-1 9 1 18 0 29"/><path fill="#1b1b1d" d="M32 44c-7-6-13-4-15-1 5 4 11 4 15 1Zm0 7c6-5 12-4 14-1-4 4-10 4-14 1Z"/>',
  },
  cruz: {
    caixa: '0 0 64 64',
    svg: '<g fill="#c9ccd2" stroke="#6d7078" stroke-width="1.5"><path d="M28 6h8v14h16v8H36v30h-8V28H12v-8h16Z"/><circle cx="32" cy="5" r="4.5"/><circle cx="11" cy="24" r="4.5"/><circle cx="53" cy="24" r="4.5"/><circle cx="32" cy="59" r="4.5"/></g>',
  },
  teia: {
    caixa: '0 0 64 64',
    svg: '<path fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" d="M2 2 62 2M2 2l55.4 23M2 2l42.4 42.4M2 2l23 55.4M2 2v60M18 2q-3.4 2.5-1.2 6.1-4.1 1-3.5 5.2-4.2-.6-5.2 3.5Q4.5 14.6 2 18M32 2q-6.3 4.7-2.3 11.5-7.6 1.9-6.5 9.7-7.8-1.1-9.7 6.5Q6.7 25.7 2 32M46 2q-9.3 6.9-3.3 16.8-11.3 2.9-9.6 14.3-11.4-1.7-14.3 9.6Q8.9 36.7 2 46M60 2q-12.3 9.1-4.4 22.2-14.8 3.7-12.6 18.8-15.1-2.2-18.8 12.6Q11.1 47.7 2 60"/>',
  },
  lua: {
    caixa: '0 0 64 64',
    svg: '<path fill="currentColor" d="M44 6A27 27 0 1 0 58 50 22 22 0 0 1 44 6Z"/>',
  },
  estrela: {
    caixa: '0 0 64 64',
    svg: '<path fill="#f7c948" stroke="#c98d0c" stroke-width="1.5" stroke-linejoin="round" d="M32 5 39.1 24.3 59.6 25 43.4 37.7 49 57.5 32 46 15 57.5 20.6 37.7 4.4 25 24.9 24.3Z"/>',
  },
  brilho: {
    caixa: '0 0 64 64',
    svg: '<path fill="currentColor" d="M32 2C34 22 42 30 62 32 42 34 34 42 32 62 30 42 22 34 2 32 22 30 30 22 32 2Z"/>',
  },
  planeta: {
    caixa: '0 0 64 64',
    svg: '<ellipse cx="32" cy="32" rx="29" ry="8" fill="none" stroke="#a87b3c" stroke-width="3" transform="rotate(-18 32 32)"/><circle cx="32" cy="32" r="15" fill="#e6c785"/><path fill="#c9a160" d="M18 30c6 2 22 2 28-2v4c-6 3-22 4-28 1Z"/><path fill="none" stroke="#a87b3c" stroke-width="3" d="M3 32a29 8 0 0 0 58 0" transform="rotate(-18 32 32)"/>',
  },
  alien: {
    caixa: '0 0 64 64',
    svg: '<path fill="#8fd16a" stroke="#4f8a35" stroke-width="1.5" d="M32 4C17 4 9 15 9 27c0 15 13 28 23 31 10-3 23-16 23-31C55 15 47 4 32 4Z"/><ellipse cx="22" cy="31" rx="8.5" ry="4.6" fill="#111" transform="rotate(32 22 31)"/><ellipse cx="42" cy="31" rx="8.5" ry="4.6" fill="#111" transform="rotate(-32 42 31)"/>',
  },
  controle: {
    caixa: '0 0 64 64',
    svg: '<path fill="#2b2b2e" d="M18 18h28c9 0 13 9 14 20 1 9-3 13-8 13-6 0-8-7-12-9H24c-4 2-6 9-12 9-5 0-9-4-8-13 1-11 5-20 14-20Z"/><path fill="#8a8a92" d="M13 28h10v4H13zM16 25h4v10h-4z"/><circle cx="45" cy="26" r="2.6" fill="#3fa7ff"/><circle cx="50" cy="30" r="2.6" fill="#e84a5f"/><circle cx="45" cy="34" r="2.6" fill="#4cd964"/><circle cx="40" cy="30" r="2.6" fill="#ffcc33"/>',
  },
  sol: {
    caixa: '0 0 64 64',
    svg: '<path fill="#f39c1f" d="M32 2 36.4 15.6 47 6 44 20 58 17 48.4 27.6 62 32 48.4 36.4 58 47 44 44 47 58 36.4 48.4 32 62 27.6 48.4 17 58 20 44 6 47 15.6 36.4 2 32 15.6 27.6 6 17 20 20 17 6 27.6 15.6Z"/><circle cx="32" cy="32" r="14" fill="#ffd23f"/><circle cx="27" cy="30" r="1.8" fill="#7a4a12"/><circle cx="37" cy="30" r="1.8" fill="#7a4a12"/><path fill="none" stroke="#7a4a12" stroke-width="2" stroke-linecap="round" d="M26 35q6 6 12 0"/>',
  },
  flor: {
    caixa: '0 0 64 64',
    svg: '<g fill="#7cc4f0"><circle cx="32" cy="20" r="10"/><circle cx="43.4" cy="28.3" r="10"/><circle cx="39" cy="41.7" r="10"/><circle cx="25" cy="41.7" r="10"/><circle cx="20.6" cy="28.3" r="10"/></g><circle cx="32" cy="32" r="7.5" fill="#ffcd3c"/>',
  },
  girassol: {
    caixa: '0 0 64 64',
    svg: '<g fill="#f6b40e"><ellipse cx="32" cy="13" rx="5.5" ry="11"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(30 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(60 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(90 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(120 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(150 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(180 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(210 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(240 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(270 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(300 32 32)"/><ellipse cx="32" cy="13" rx="5.5" ry="11" transform="rotate(330 32 32)"/></g><circle cx="32" cy="32" r="11" fill="#5a3410"/><circle cx="32" cy="32" r="7" fill="#7a4a1c"/>',
  },
  paz: {
    caixa: '0 0 64 64',
    svg: '<g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"><circle cx="32" cy="32" r="25"/><path d="M32 8v48M32 33 15 50M32 33l17 17"/></g>',
  },
  coracao: {
    caixa: '0 0 64 64',
    svg: '<path fill="currentColor" d="M32 56S6 40 6 22c0-8 6-14 13-14 6 0 10 4 13 8 3-4 7-8 13-8 7 0 13 6 13 14 0 18-26 34-26 34Z"/>',
  },
  laco: {
    caixa: '0 0 64 64',
    svg: '<path fill="#f29db8" d="M29 32l-9 22 7-3 4 6 3-25Zm6 0 9 22-7-3-4 6-3-25Z"/><path fill="#f7b6c8" stroke="#e48aa6" stroke-width="1.5" d="M32 30C26 20 12 14 8 20c-4 6 0 16 8 16 6 0 12-3 16-6Zm0 0c6-10 20-16 24-10 4 6 0 16-8 16-6 0-12-3-16-6Z"/><circle cx="32" cy="31" r="5" fill="#e57fa0"/>',
  },
  beijo: {
    caixa: '0 0 64 64',
    svg: '<path fill="#e83f86" d="M4 30c7-9 15-14 21-12 3 1 5 3 7 3s4-2 7-3c6-2 14 3 21 12-7 9-16 15-28 15S11 39 4 30Z"/><path fill="none" stroke="#a3155a" stroke-width="2" stroke-linecap="round" d="M7 30c9 3 17 4 25 4s16-1 25-4"/>',
  },
  pirulito: {
    caixa: '0 0 64 64',
    svg: '<path stroke="#efe2d3" stroke-width="4" stroke-linecap="round" d="M32 36v26"/><circle cx="32" cy="22" r="17" fill="#ff6fa8"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M32 22a2.5 2.5 0 1 1 3 2.5 6 6 0 1 1-8-6 10 10 0 1 1-8 12"/>',
  },
  coroa: {
    caixa: '0 0 64 64',
    svg: '<path fill="#f4a6c6" stroke="#d9668f" stroke-width="2" stroke-linejoin="round" d="M8 48l3-30 12 12 9-20 9 20 12-12 3 30Z"/><path fill="#d9668f" d="M8 48h48v6H8z"/><circle cx="32" cy="38" r="3.5" fill="#fff"/><circle cx="19" cy="40" r="2.5" fill="#fff"/><circle cx="45" cy="40" r="2.5" fill="#fff"/>',
  },
  gota: {
    caixa: '0 0 20 64',
    svg: '<path fill="#a3121f" d="M3 0h14v40c0 8-3 14-7 14S3 48 3 40Z"/><path fill="#d8303f" d="M6 0h3v36H6z" opacity=".55"/>',
  },
  borboleta: {
    caixa: '0 0 64 64',
    svg: '<g fill="#b7864a" stroke="#4a2e14" stroke-width="1.5"><path d="M32 30C26 14 10 8 6 14c-4 7 4 18 26 18Zm0 0c6-16 22-22 26-16 4 7-4 18-26 18Z"/><path d="M32 32c-10 0-20 6-18 14 2 6 12 4 18-10Zm0 0c10 0 20 6 18 14-2 6-12 4-18-10Z"/></g><g fill="#4a2e14"><circle cx="16" cy="18" r="3"/><circle cx="48" cy="18" r="3"/><circle cx="21" cy="42" r="2"/><circle cx="43" cy="42" r="2"/></g><ellipse cx="32" cy="32" rx="2.2" ry="11" fill="#2a1a0c"/>',
  },
  olho: {
    caixa: '0 0 64 64',
    svg: '<path fill="#fff" stroke="#111" stroke-width="2.5" d="M4 34C14 20 50 20 60 34 50 48 14 48 4 34Z"/><circle cx="32" cy="34" r="9.5" fill="#3a3a3a"/><circle cx="32" cy="34" r="4.5" fill="#000"/><circle cx="35" cy="31" r="1.8" fill="#fff"/><path fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round" d="M12 26l-4-6M20 22l-2-7M32 20v-8M44 22l2-7M52 26l4-6"/>',
  },
  vinil: {
    caixa: '0 0 64 64',
    svg: '<circle cx="32" cy="32" r="30" fill="#111"/><g fill="none" stroke="#2e2e2e" stroke-width="1"><circle cx="32" cy="32" r="25"/><circle cx="32" cy="32" r="21"/><circle cx="32" cy="32" r="17"/></g><path fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2" stroke-linecap="round" d="M14 20a22 22 0 0 1 12-8"/><circle cx="32" cy="32" r="10" fill="#e7b7b0"/><circle cx="32" cy="32" r="1.8" fill="#111"/>',
  },
  rabisco: {
    caixa: '0 0 64 64',
    svg: '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M14 34c2-14 30-18 36-6S30 50 20 40s4-24 22-20 18 16 4 24-26 0-24-12 16-14 24-6-4 18-14 14"/>',
  },
  alfinete: {
    caixa: '0 0 64 64',
    svg: '<g fill="none" stroke="#c2c6cc" stroke-width="3" stroke-linecap="round"><path d="M17 51 50 18M13 47 46 14"/><circle cx="11" cy="53" r="6"/></g><path fill="#8f959d" d="M43 9l11 11-5 5-11-11Z"/>',
  },
};

// Como cada elemento se move quando está no fundo (ambiente).
export const MOVIMENTO = {
  morcego: 'voar',
  borboleta: 'voar',
  estrela: 'piscar',
  brilho: 'piscar',
  'coracao-pixel': 'piscar',
  caveira: 'piscar',
  flor: 'cair',
  girassol: 'cair',
  rosa: 'cair',
  coracao: 'subir',
  gota: 'escorrer',
  'stella-flor': 'cair',
  'emilly-coracao': 'subir',
  'diana-borboleta': 'voar',
};

export function svgDoElemento(nome, classe = '') {
  const el = ELEMENTOS[nome];
  if (!el) return '';
  return `<svg class="${classe}" viewBox="${el.caixa}" aria-hidden="true" focusable="false">${el.svg}</svg>`;
}

// Versão solta do SVG (com a cor já aplicada e tamanho fixo) para virar
// imagem e ser desenhada no canvas do fundo.
export function svgAvulso(nome, cor, maiorLado = 128) {
  const el = ELEMENTOS[nome];
  const [, , w, h] = el.caixa.split(' ').map(Number);
  const k = maiorLado / Math.max(w, h);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${el.caixa}" width="${Math.round(w * k)}" height="${Math.round(h * k)}" style="color:${cor}">${el.svg}</svg>`;
}
