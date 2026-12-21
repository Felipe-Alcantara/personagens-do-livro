import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  // O GitHub Pages serve o site em /<nome-do-repositório>/.
  base: '/personagens-do-livro/',
  // Gera as versões WebP (400, 800 e 1200 px) a partir de imagens/, sem metadados.
  plugins: [imagetools()],
});
