// Figuras, logotipos e elementos recortados dos cards originais
// (imagens/recortes/), nas versões leves que o build gera.
const grandes = import.meta.glob('/imagens/recortes/*-{figura,logo}.png', {
  query: { w: '400;800;1200', format: 'webp', quality: '84', as: 'metadata:src;width;height' },
  import: 'default',
  eager: true,
});
const pequenos = import.meta.glob(['/imagens/recortes/*.png', '!/imagens/recortes/*-{figura,logo}.png'], {
  query: { w: '180;360;520', format: 'webp', quality: '82', as: 'metadata:src;width;height' },
  import: 'default',
  eager: true,
});
const vetores = import.meta.glob('/imagens/recortes/*.svg', { query: '?url', import: 'default', eager: true });

const nomeDoArquivo = (caminho) => caminho.split('/').pop().replace(/\.[^.]+$/, '');
const RECORTES = {};
for (const [caminho, lista] of Object.entries({ ...grandes, ...pequenos })) {
  // imagem menor que o tamanho pedido sai no tamanho original: tira as repetidas
  const tamanhos = [...new Map([].concat(lista).map((t) => [t.width, t])).values()].sort((a, b) => a.width - b.width);
  const maior = tamanhos.at(-1);
  RECORTES[nomeDoArquivo(caminho)] = {
    srcset: tamanhos.map((t) => `${t.src} ${t.width}w`).join(', '),
    pequena: tamanhos[0].src,
    src: maior.src,
    largura: maior.width,
    altura: maior.height,
  };
}
for (const [caminho, src] of Object.entries(vetores)) RECORTES[nomeDoArquivo(caminho)] = { src, pequena: src };

export const recorte = (nome) => RECORTES[nome];
