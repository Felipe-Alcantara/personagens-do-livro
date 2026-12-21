// Conferência antes do build (roda sozinha em "npm run build"):
//  - toda imagem e todo recorte citado em personagens.js existe em imagens/;
//  - nenhuma imagem de imagens/ (nem de imagens/recortes/) carrega metadados (EXIF, XMP, IPTC), que podem
//    trazer localização e dados do aparelho. O repositório é público.
// Para limpar os metadados: node ferramentas/conferir-imagens.mjs --limpar
// (regrava a imagem com qualidade alta e sem metadados).
import { readdir, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { PERSONAGENS } from '../personagens.js';
import { ELEMENTOS } from '../src/elementos.js';

const pasta = fileURLToPath(new URL('../imagens/', import.meta.url));
const limpar = process.argv.includes('--limpar');
const arquivos = (await readdir(pasta, { recursive: true })).filter((f) => /\.(jpe?g|png|webp|svg)$/i.test(f)).map((f) => f.replaceAll('\\', '/'));
const semExtensao = (f) => f.replace(/\.[^.]+$/, '');
const nomes = new Set(arquivos.filter((f) => !f.includes('/')).map(semExtensao));
const recortes = new Set(arquivos.filter((f) => f.startsWith('recortes/')).map((f) => semExtensao(f.slice(9))));
const problemas = [];

const ids = new Set();
for (const p of PERSONAGENS) {
  if (ids.has(p.id)) problemas.push(`id repetido em personagens.js: ${p.id}`);
  ids.add(p.id);
  for (const nome of [p.imagem, ...(p.extras || []).map((e) => e.imagem)]) {
    if (!nomes.has(nome)) problemas.push(`${p.nome}: imagem "${nome}" não está em imagens/`);
  }
  for (const nome of [p.figura, p.logo, p.fraseImagem]) {
    if (nome && !recortes.has(nome)) problemas.push(`${p.nome}: recorte "${nome}" não está em imagens/recortes/`);
  }
  for (const e of [...(p.tema?.elementos || []), ...(p.tema?.ambiente || []), ...(p.tema?.estouro || [])]) {
    const nome = e.nome || e;
    if (!ELEMENTOS[nome] && !recortes.has(nome)) problemas.push(`${p.nome}: elemento "${nome}" não existe nem em src/elementos.js nem em imagens/recortes/`);
  }
}

for (const arquivo of arquivos.filter((f) => !f.endsWith('.svg'))) {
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
console.log(`✓ ${arquivos.length} imagens conferidas e sem metadados; ${PERSONAGENS.length} personagens com imagem.`);
