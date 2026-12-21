// Liga o nome usado em personagens.js ("imagem") às versões geradas no build.
const versoes = import.meta.glob('/imagens/*.{jpg,jpeg,png,webp}', {
  query: { w: '400;800;1200', format: 'webp', as: 'metadata:src;width;height' },
  import: 'default',
  eager: true,
});
const originais = import.meta.glob('/imagens/*.{jpg,jpeg,png,webp}', {
  query: '?url',
  import: 'default',
  eager: true,
});

const nomeDoArquivo = (caminho) => caminho.split('/').pop().replace(/\.[^.]+$/, '');

const IMAGENS = {};
for (const [caminho, lista] of Object.entries(versoes)) {
  const tamanhos = [].concat(lista).sort((a, b) => a.width - b.width);
  const maior = tamanhos.at(-1);
  IMAGENS[nomeDoArquivo(caminho)] = {
    srcset: tamanhos.map((t) => `${t.src} ${t.width}w`).join(', '),
    pequena: tamanhos[0].src,
    src: maior.src,
    largura: maior.width,
    altura: maior.height,
    original: originais[caminho],
  };
}

export function imagem(nome) {
  const img = IMAGENS[nome];
  if (!img) console.warn(`Imagem "${nome}" não encontrada em imagens/.`);
  return img;
}
