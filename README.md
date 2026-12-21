# Personagens do livro

Site que apresenta as personagens de um livro a partir dos cards que a autora
montou para cada uma. Cada ficha traz as informações do card em texto (idade,
altura, MBTI, pronomes, bandeiras e gostos), a personagem recortada do card em
tamanho grande e a arte original, que abre em tela cheia. Ao rolar, a página
inteira veste o tema da personagem que está na tela: cores, logotipo do nome,
adesivos tirados do próprio card e o que se mexe no fundo (morcegos, estrelas,
flores, corações, sangue escorrendo...). Tocar na figura faz ela reagir.

**Ver o site:** https://felipe-alcantara.github.io/personagens-do-livro/

Personagens e arte: autora do livro.

## Acrescentar uma personagem

Tudo fica em um arquivo só, [`personagens.js`](personagens.js):

1. Ponha a imagem do card em [`imagens/`](imagens/) com um nome simples, sem
   espaço nem acento (ex.: `imagens/alicia.jpg`).
2. Em `personagens.js`, copie um bloco `{ ... }` da lista `PERSONAGENS`, cole
   no fim e troque os dados. O campo `imagem` é o nome do arquivo sem a
   extensão (`'alicia'`).
3. O `tema` é opcional. Sem ele, a personagem usa o tema neutro do livro
   (`TEMA_NEUTRO`). Dá para passar só uma parte, por exemplo
   `tema: { cor: '#3a7bd5', ambiente: ['estrela'] }`.
4. Os recortes também são opcionais: ponha em
   [`imagens/recortes/`](imagens/recortes/) a figura (`alicia-figura.png`), o
   nome desenhado (`alicia-logo.png`) e os adesivos, em PNG com fundo
   transparente ou SVG, e cite os nomes em `figura`, `logo` e
   `tema.elementos`. Sem recortes, a ficha mostra o card numa polaroid grande e
   o nome na letra do tema.
5. Faça o commit e o push na `main`. O GitHub Actions gera as versões leves das
   imagens e publica o site sozinho em um ou dois minutos.

O topo de `personagens.js` explica cada campo: posição dos adesivos, movimento
da figura (`gesto`), forma da troca de tema (`troca`) e os desenhos prontos que
não precisam de recorte ([`src/elementos.js`](src/elementos.js)).

Os recortes foram feitos a partir dos cards, sem redesenhar nada: só o fundo
foi removido, e a resolução foi dobrada para telas de celular. Onde o card
corta a figura, `corte` encosta esse lado na borda da folha.

## Trocar o crédito

O crédito fica em um lugar só: no rodapé do [`index.html`](index.html), na
linha marcada com `✎ CRÉDITO`. Troque o texto e faça o push. (Este README repete
o crédito no topo; se quiser, troque aqui também.)

## Ver no computador

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev       # abre em http://localhost:5173/personagens-do-livro/
npm run build     # gera a versão final em dist/
npm run preview   # serve o dist/ para conferir
```

`npm run build` roda antes uma conferência
([`ferramentas/conferir-imagens.mjs`](ferramentas/conferir-imagens.mjs)): ela
para o build se alguma personagem citar uma imagem ou um recorte que não existe ou se alguma
imagem trouxer metadados (EXIF, que pode ter localização e dados do celular).
Para limpar os metadados: `node ferramentas/conferir-imagens.mjs --limpar`.

## Como é feito

| Peça | Para quê |
| --- | --- |
| [Vite](https://vite.dev) 8.4.5 | junta o site e serve para desenvolvimento |
| [vite-imagetools](https://github.com/JonasKruckenberg/imagetools) 12.0.2 (com sharp 0.35.6) | gera as versões WebP leves de cada card e recorte, sem metadados |
| [GSAP](https://gsap.com) 3.15.1 (ScrollTrigger e SplitText) | entrada das figuras e fichas, profundidade na rolagem, resposta ao toque e troca de tema |
| Fontsource 5.3.1 | fontes servidas pelo próprio site: Short Stack (a letra redonda dos cards), Kaushan Script, Cinzel Decorative, Damion, Great Vibes e Playfair Display |
| Canvas 2D | o fundo animado e a forma da troca de cada tema, com teto de partículas e de resolução no celular |

Sem framework: a página é montada em JavaScript a partir de `personagens.js`.
Com "reduzir movimento" ligado no aparelho, o fundo fica parado e as entradas
viram um fade curto.

```
index.html            esqueleto da página e crédito
personagens.js        dados e temas das personagens (o arquivo para editar)
imagens/              cards originais
imagens/recortes/     figuras, logotipos e adesivos recortados dos cards
src/main.js           monta as fichas, a capa, as abas e as animações
src/gestos.js         entrada e reação ao toque de cada figura
src/recortes.js       liga os nomes dos recortes às versões leves
src/cenario.js        fundo animado e troca de tema (canvas)
src/visor.js          visão ampliada dos cards, com deslizar entre eles
src/elementos.js      desenhos (SVG) dos adesivos e do fundo
src/tema.js           cores do tema e contraste do texto
src/estilo.css        visual, do celular para o computador
```

## Direitos

As personagens e os cards são da autora do livro e não estão sob nenhuma
licença livre.
