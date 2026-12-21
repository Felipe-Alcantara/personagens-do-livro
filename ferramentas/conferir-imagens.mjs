// Conferência antes do build (roda sozinha em "npm run build"):
//  - toda imagem citada em personagens.js existe em imagens/;
//  - nenhuma imagem de imagens/ carrega metadados (EXIF, XMP, IPTC), que podem
//    trazer localização e dados do aparelho. O repositório é público.
// Para limpar os metadados: node ferramentas/conferir-imagens.mjs --limpar
// (regrava a imagem com qualidade alta e sem metadados).
import { readdir, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { PERSONAGENS } from '../personagens.js';

const pasta = fileURLToPath(new URL('../imagens/', import.meta.url));
const limpar = process.argv.includes('--limpar');
const arquivos = (await readdir(pasta)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
const nomes = new Set(arquivos.map((f) => f.replace(/\.[^.]+$/, '')));
const problemas = [];

const ids = new Set();
for (const p of PERSONAGENS) {
  if (ids.has(p.id)) problemas.push(`id repetido em personagens.js: ${p.id}`);
  ids.add(p.id);
  for (const nome of [p.imagem, ...(p.extras || []).map((e) => e.imagem)]) {
    if (!nomes.has(nome)) problemas.push(`${p.nome}: imagem "${nome}" não está em imagens/`);
  }
}

for (const arquivo of arquivos) {
  const caminho = pasta + arquivo;
  const meta = await sharp(caminho).metadata();
  const sobras = ['exif', 'xmp', 'iptc'].filter((k) => meta[k]);
  if (!sobras.length) continue;
  if (limpar) {
    const temporario = `${caminho}.tmp`;
    await sharp(caminho).toFormat(meta.format, { quality: 95 }).toFile(temporario);
    await rename(temporario, caminho);
    console.log(`limpo: ${arquivo} (${sobras.join(', ')})`);
  } else {
    problemas.push(`${arquivo} tem metadados (${sobras.join(', ')}): rode com --limpar`);
  }
}

if (problemas.length) {
  console.error(problemas.map((p) => `✗ ${p}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${arquivos.length} imagens sem metadados; ${PERSONAGENS.length} personagens com imagem.`);
