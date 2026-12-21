// Fundo animado da página: um canvas 2D atrás de tudo que pinta a cor do tema
// (na troca, a cor nova entra com a forma própria de cada tema) e os elementos do
// ambiente de cada personagem: morcegos voando, flores caindo, estrelas
// piscando, corações subindo, sangue escorrendo...
import { ELEMENTOS, MOVIMENTO, svgAvulso } from './elementos.js';
import { recorte } from './recortes.js';

const TETO_DPR = 2; // acima disso o celular gasta bateria sem ganho visível
const DURACAO_TROCA = 900;

const aleatorio = (a, b) => a + Math.random() * (b - a);
const suave = (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);

function luminancia(hex) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}

// Forma com que a cor nova toma a tela. p vai de 0 a 1; em 1, a tela está coberta.
const irregular = Array.from({ length: 24 }, () => Math.random());
const FORMAS = {
  mancha(ctx, p, { x, y, R }) {
    ctx.arc(x, y, p * R, 0, Math.PI * 2);
  },
  // papel rasgado que sobe ou desce com a rolagem
  rasgo(ctx, p, { y, W, H }) {
    const n = irregular.length - 1;
    const borda = p * (H + 160);
    const de = y > H / 2 ? H : 0;
    const lado = de ? -1 : 1;
    ctx.moveTo(0, de);
    irregular.forEach((v, i) => ctx.lineTo((i / n) * W, de + lado * Math.max(0, borda - v * 60 - (i % 2) * 36)));
    ctx.lineTo(W, de);
  },
  // portal: a abertura gira enquanto cresce
  portal(ctx, p, { x, y, R }) {
    ctx.ellipse(x, y, p * R * 1.5, p * R * (0.35 + 1.15 * p), p * 1.6, 0, Math.PI * 2);
  },
  // sol: raios girando
  sol(ctx, p, { x, y, R }) {
    for (let i = 0; i <= 36; i++) {
      const a = (i / 36) * Math.PI * 2 + p * 0.9;
      const r = p * R * (i % 2 ? 1.06 : 1.4);
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
  },
  coracao(ctx, p, { x, y, R }) {
    const s = p * R * 3.4;
    ctx.moveTo(x, y + s * 0.62);
    ctx.bezierCurveTo(x - s * 0.95, y + s * 0.05, x - s * 0.62, y - s * 0.72, x, y - s * 0.32);
    ctx.bezierCurveTo(x + s * 0.62, y - s * 0.72, x + s * 0.95, y + s * 0.05, x, y + s * 0.62);
  },
  // sangue: cada fio desce no seu tempo
  sangue(ctx, p, { W, H }) {
    const l = W / irregular.length;
    irregular.forEach((v, i) => {
      const fim = Math.min(1, Math.max(0, p * 1.55 - v * 0.55)) * (H + l * 2);
      ctx.rect(i * l - 0.5, 0, l + 1, Math.max(0, fim - l / 2));
      ctx.moveTo((i + 1) * l, Math.max(0, fim - l / 2));
      ctx.arc((i + 0.5) * l, Math.max(0, fim - l / 2), l / 2 + 0.5, 0, Math.PI);
    });
  },
};

export function criarCenario(canvas, { reduzido }) {
  const ctx = canvas.getContext('2d');
  const sprites = new Map();
  let W = 0;
  let H = 0;
  let corFundo = '#e9e6df';
  let troca = null; // { cor, x, y, inicio }
  let camadas = []; // { itens, alpha, alvo }
  let ultimoScroll = window.scrollY;
  let anterior = 0;
  let quadro = 0;

  function medir() {
    const dpr = Math.min(window.devicePixelRatio || 1, TETO_DPR);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function sprite(nome, cor) {
    const chave = `${nome}|${cor}`;
    if (sprites.has(chave)) return sprites.get(chave);
    const reg = { img: null, proporcao: 1 };
    const foto = recorte(nome);
    const img = new Image();
    img.onload = () => {
      // rasteriza uma vez: desenhar bitmap é bem mais leve que SVG a cada quadro
      const c = document.createElement('canvas');
      const k = Math.min(1, 128 / Math.max(img.width, img.height));
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      reg.proporcao = c.height / c.width;
      reg.img = c;
      if (reduzido) desenhar(performance.now());
    };
    img.src = foto ? foto.pequena : `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgAvulso(nome, cor))}`;
    sprites.set(chave, reg);
    return reg;
  }

  function criarItem(nome, cor) {
    const mov = MOVIMENTO[nome] || 'flutuar';
    const it = { mov, nome, sprite: sprite(nome, cor), fase: aleatorio(0, Math.PI * 2), prof: aleatorio(0.35, 1) };
    it.x = aleatorio(0, W);
    it.y = aleatorio(0, H);
    it.rot = 0;
    if (mov === 'voar') {
      it.tam = aleatorio(30, 58) * (nome.endsWith('borboleta') ? 0.75 : 1);
      it.y = aleatorio(H * 0.06, H * 0.72);
      it.vx = aleatorio(38, 85) * (Math.random() < 0.5 ? -1 : 1);
      it.amp = aleatorio(10, 26);
      it.freq = aleatorio(0.5, 1.1);
      it.bater = aleatorio(6, 9);
    } else if (mov === 'piscar') {
      it.tam = aleatorio(9, 24);
      it.vel = aleatorio(0.8, 2.2);
    } else if (mov === 'cair' || mov === 'subir') {
      it.tam = aleatorio(15, 30);
      it.vy = aleatorio(22, 55) * (mov === 'subir' ? -1 : 1);
      it.amp = aleatorio(12, 34);
      it.freq = aleatorio(0.4, 1.1);
      it.vrot = aleatorio(-1.1, 1.1);
    } else if (mov === 'escorrer') {
      it.tam = aleatorio(9, 15);
      it.comp = aleatorio(50, 170);
      it.dur = aleatorio(5, 9);
      it.t0 = aleatorio(0, it.dur);
      it.y = 0;
    } else {
      it.tam = aleatorio(16, 30);
    }
    return it;
  }

  function camada(tema) {
    const nomes = (tema.ambiente || []).filter((n) => ELEMENTOS[n] || recorte(n));
    // elementos em "currentColor" ganham um tom claro no fundo escuro e vice-versa
    const cor = luminancia(tema.fundo) < 0.45 ? 'rgba(255,255,255,.34)' : 'rgba(0,0,0,.2)';
    const total = nomes.length ? (W < 700 ? 14 : 24) : 0;
    const itens = Array.from({ length: total }, (_, i) => criarItem(nomes[i % nomes.length], cor));
    return { itens, alpha: reduzido ? 1 : 0, alvo: 1 };
  }

  function mover(it, t, dt) {
    if (it.mov === 'voar') {
      it.x += it.vx * dt;
      const margem = it.tam * 1.5;
      if (it.vx > 0 && it.x > W + margem) it.x = -margem;
      if (it.vx < 0 && it.x < -margem) it.x = W + margem;
    } else if (it.mov === 'cair' || it.mov === 'subir') {
      it.y += it.vy * dt;
      it.rot += it.vrot * dt;
      if (it.vy > 0 && it.y > H + 40) it.y = -40;
      if (it.vy < 0 && it.y < -40) it.y = H + 40;
    } else if (it.mov === 'flutuar') {
      it.rot = Math.sin(t * 0.6 + it.fase) * 0.25;
    }
  }

  function desenharItem(it, t, alpha) {
    const { img, proporcao } = it.sprite;
    if (!img) return;
    let x = it.x;
    let y = it.y;
    let sx = 1;
    let sy = 1;
    let a = alpha;
    if (it.mov === 'voar') {
      y += Math.sin(t * it.freq + it.fase) * it.amp;
      const batida = 0.45 + 0.55 * Math.abs(Math.sin(t * it.bater + it.fase));
      if (it.nome.endsWith('borboleta')) sx = batida;
      else sy = batida;
      if (it.vx < 0) sx *= -1;
    } else if (it.mov === 'piscar') {
      const brilho = 0.5 + 0.5 * Math.sin(t * it.vel + it.fase);
      a *= 0.25 + 0.75 * brilho;
      sx = sy = 0.7 + 0.3 * brilho;
    } else if (it.mov === 'cair' || it.mov === 'subir') {
      x += Math.sin(t * it.freq + it.fase) * it.amp;
      if (it.mov === 'subir') a *= Math.min(1, it.y / (H * 0.35));
    } else if (it.mov === 'escorrer') {
      const p = ((t + it.t0) % it.dur) / it.dur;
      const desce = Math.min(1, p / 0.7);
      const comp = it.comp * suave(desce);
      a *= p < 0.85 ? 1 : 1 - (p - 0.85) / 0.15;
      ctx.globalAlpha = a;
      ctx.drawImage(img, x, 0, it.tam, Math.max(1, comp));
      if (p > 0.7) {
        const queda = (p - 0.7) / 0.3;
        const gy = comp + queda * queda * H * 0.9;
        ctx.drawImage(img, x + it.tam * 0.2, gy, it.tam * 0.6, it.tam * 1.1);
      }
      return;
    }
    const w = it.tam;
    const h = it.tam * proporcao;
    ctx.globalAlpha = Math.max(0, Math.min(1, a));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const dpr = canvas.width / W;
    ctx.setTransform(dpr * sx * Math.cos(it.rot), dpr * sx * Math.sin(it.rot), -dpr * sy * Math.sin(it.rot), dpr * sy * Math.cos(it.rot), dpr * x, dpr * y);
    ctx.drawImage(img, -w / 2, -h / 2, w, h);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function desenhar(agora) {
    const t = agora / 1000;
    const dt = anterior ? Math.min(0.05, t - anterior) : 0;
    anterior = t;
    ctx.globalAlpha = 1;
    ctx.fillStyle = corFundo;
    ctx.fillRect(0, 0, W, H);
    if (troca) {
      const p = Math.min(1, Math.max(0, (agora - troca.inicio) / DURACAO_TROCA));
      const caixa = { x: troca.x, y: troca.y, W, H, R: Math.hypot(W, H) };
      // a cor da faixa vai um passo à frente da cor do fundo
      for (const [cor, q] of [[troca.realce, Math.min(1, p * 1.15)], [troca.cor, Math.max(0, (p - 0.12) / 0.88)]]) {
        ctx.beginPath();
        troca.forma(ctx, suave(q), caixa);
        ctx.fillStyle = cor;
        ctx.fill();
      }
      if (p >= 1) {
        corFundo = troca.cor;
        troca = null;
      }
    }
    for (const c of camadas) {
      if (!reduzido) c.alpha += Math.sign(c.alvo - c.alpha) * Math.min(Math.abs(c.alvo - c.alpha), dt * 1.4);
      for (const it of c.itens) {
        if (!reduzido) mover(it, t, dt);
        desenharItem(it, t, c.alpha * (0.55 + 0.45 * it.prof));
      }
    }
    camadas = camadas.filter((c) => c.alvo > 0 || c.alpha > 0.01);
    ctx.globalAlpha = 1;
  }

  function laco(agora) {
    desenhar(agora);
    quadro = requestAnimationFrame(laco);
  }

  function iniciar() {
    if (reduzido || quadro) return;
    anterior = 0;
    quadro = requestAnimationFrame(laco);
  }

  function parar() {
    cancelAnimationFrame(quadro);
    quadro = 0;
  }

  medir();
  let larguraAnterior = W;
  let alturaAnterior = H;
  window.addEventListener('resize', () => {
    // canvas mede 100lvh: a barra do Safari aparecer ou sumir não muda nada aqui
    if (canvas.clientWidth === larguraAnterior && canvas.clientHeight === alturaAnterior) return;
    medir();
    larguraAnterior = W;
    alturaAnterior = H;
    if (reduzido) desenhar(performance.now());
  });
  window.addEventListener(
    'scroll',
    () => {
      const dy = window.scrollY - ultimoScroll;
      ultimoScroll = window.scrollY;
      if (reduzido) return;
      for (const c of camadas) {
        for (const it of c.itens) {
          if (it.mov === 'escorrer') continue;
          it.y -= dy * it.prof * 0.22; // parallax leve
          if (it.y < -60) it.y += H + 120;
          if (it.y > H + 60) it.y -= H + 120;
        }
      }
    },
    { passive: true },
  );
  document.addEventListener('visibilitychange', () => (document.hidden ? parar() : iniciar()));

  return {
    mudarTema(tema, origem) {
      if (reduzido || !camadas.length) {
        // primeira pintura (ou menos movimento): sem a forma da troca
        corFundo = tema.fundo;
        camadas = [camada(tema)];
        if (!reduzido) return iniciar();
        desenhar(performance.now());
        return;
      }
      if (troca) corFundo = troca.cor;
      troca = { cor: tema.fundo, realce: tema.cor, forma: FORMAS[tema.troca] || FORMAS.mancha, x: origem?.x ?? W / 2, y: origem?.y ?? H / 2, inicio: performance.now() };
      for (const c of camadas) c.alvo = 0;
      camadas = camadas.slice(-2).concat(camada(tema));
      iniciar();
    },
    iniciar,
  };
}
