import { TEMA_NEUTRO } from '../personagens.js';

// Tema completo de uma personagem: o que ela não definir vem do tema neutro.
export const temaDe = (p) => ({ ...TEMA_NEUTRO, ...(p?.tema || {}) });

function luminancia(hex) {
  const n = parseInt(hex.slice(1), 16);
  const canal = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * canal(n >> 16) + 0.7152 * canal((n >> 8) & 255) + 0.0722 * canal(n & 255);
}

// Contraste WCAG entre duas cores #rrggbb.
export function contraste(a, b) {
  const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

// Texto legível sobre uma cor: branco ou a tinta escura do tema, o que contrastar mais.
const textoSobre = (fundo, tinta) => (contraste(fundo, '#ffffff') >= contraste(fundo, tinta) ? '#ffffff' : tinta);

// Primeira cor da lista que tenha contraste suficiente sobre o fundo.
const primeiraLegivel = (fundo, minimo, ...cores) => cores.find((c) => c && contraste(c, fundo) >= minimo);

export function variaveisDoTema(t) {
  const fundoTinta = textoSobre(t.fundo, t.tinta);
  return {
    '--cor': t.cor,
    '--cor-tinta': textoSobre(t.cor, t.tinta),
    '--fundo': t.fundo,
    '--fundo-tinta': fundoTinta,
    '--papel': t.papel,
    '--pauta': t.pauta,
    '--tinta': t.tinta,
    '--destaque': t.destaque,
    '--nome': t.nome || t.destaque,
    // nome grande sobre o fundo da página: texto grande pede contraste 3:1
    '--nome-fundo': primeiraLegivel(t.fundo, 3, t.nomeNoFundo, t.nome, t.destaque) || fundoTinta,
    // anel de foco do teclado sobre o fundo da página (3:1)
    '--foco-fundo': primeiraLegivel(t.fundo, 3, t.destaque, t.cor) || fundoTinta,
    '--fonte': t.fonte,
  };
}

export function aplicarVariaveis(el, t) {
  for (const [k, v] of Object.entries(variaveisDoTema(t))) el.style.setProperty(k, v);
}
