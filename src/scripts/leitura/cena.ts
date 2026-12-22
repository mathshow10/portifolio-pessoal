/** A cena da demonstração: um jogo inventado, desenhado pixel a pixel aqui mesmo (nenhuma imagem de jogo real). */
import type { Area, Imagem } from './ler';

export const LARGURA = 240;
export const ALTURA = 135;
export const PAINEL: Area = { x: 4, y: 4, w: 122, h: 27 };
export const BARRA_VIDA: Area = { x: 20, y: 9, w: 100, h: 6 };
export const BARRA_MANA: Area = { x: 20, y: 20, w: 100, h: 6 };
export const HEROI = { x: 112, y: 66 };

export interface Cena {
  vida: number;
  mana: number;
  maca: { x: number; y: number };
}

type Cor = [number, number, number];
const cor = (hex: string): Cor => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Cor;
const paleta = (cores: Record<string, string>) => Object.fromEntries(Object.entries(cores).map(([k, v]) => [k, cor(v)]));

interface Desenho {
  linhas: string[];
  cores: Record<string, Cor>;
}

// Em cada desenho, uma letra é um pixel e o ponto é transparente.
const MACA: Desenho = {
  linhas: [
    '......m..v....',
    '......m.vvV...',
    '..eeee.meeee..',
    '.errrrrerrrre.',
    'erRRrrrrrrrrde',
    'erRWRrrrrrrrde',
    'errRrrrrrrrrde',
    'errrrrrrrrrdde',
    'errrrrrrrrrdde',
    '.errrrrrrrrde.',
    '.errrrrrrrdde.',
    '..errrrrrdde..',
    '..eerddrddee..',
    '....ee..ee....',
  ],
  cores: paleta({ e: '#3b1218', r: '#d8403f', R: '#f07a6c', W: '#ffd9cf', d: '#a92c35', m: '#6b4a2f', v: '#5fbf6a', V: '#3c8f4c' }),
};
// Mesma cor viva, outro contorno: a comparação desconta a cor média, então quem diferencia é a forma.
const LARANJA: Desenho = {
  linhas: [
    '...eeeeee...',
    '.eerrrrrree.',
    '.errrrrRRre.',
    'errrrrrRWRre',
    'errrrrrrRrre',
    'errrdrrrrrre',
    'errrrrrrrrre',
    'edrrrrrrdrre',
    'eddrrrrrrrde',
    '.eddrrrrdde.',
    '.eeddddddee.',
    '...eeeeee...',
  ],
  cores: paleta({ e: '#4a2a10', r: '#e8953b', R: '#f7bd72', W: '#fff0cf', d: '#c06f22' }),
};
const COGUMELO: Desenho = {
  linhas: [
    '....eeeeee....',
    '..eerrrrrree..',
    '.erWWrrrrrrde.',
    '.erWWrrrWWrde.',
    'errrrrrrWWrrde',
    'errrrWWrrrrrde',
    'edrrrWWrrrrdde',
    '.eeddddddddee.',
    '...ebbbbbbe...',
    '...ebBbbbbe...',
    '...ebbbbbbe...',
    '....eeeeee....',
  ],
  cores: paleta({ e: '#3b1218', r: '#cf4a43', W: '#f6e6d8', d: '#9d2f35', b: '#dcc9a8', B: '#fff4dc' }),
};
const POCAO: Desenho = {
  linhas: [
    '...eeee...',
    '...ekke...',
    '..eeeeee..',
    '...egge...',
    '...egge...',
    '..egllge..',
    '.egllllge.',
    'eglLllllge',
    'eglLllllge',
    'egllllllge',
    'egllllllge',
    '.eggggage.',
    '..eeeeee..',
  ],
  cores: paleta({ e: '#2a2333', k: '#a77b4d', g: '#b9c7dc', a: '#dfe8f5', l: '#c23f4b', L: '#ec8a86' }),
};
const GOSMA: string[] = [
  '.....eeeeee.....',
  '...eessssssee...',
  '..esSSssssssse..',
  '.esSSssssssssse.',
  '.esssesssesssse.',
  'esssseesseessste',
  'essssssssssssste',
  'essssseeesssstte',
  'esssssssssssttte',
  'esssssssssttttte',
  '.etttttttttttte.',
  '..eeeeeeeeeeee..',
];
const GOSMAS: Desenho[] = [
  { linhas: GOSMA, cores: paleta({ e: '#17362b', s: '#55b98c', S: '#b4eccf', t: '#3b8f6c' }) },
  { linhas: GOSMA, cores: paleta({ e: '#2b2140', s: '#9079cf', S: '#d5c8f5', t: '#6a55a6' }) },
];
const PESSOA: Desenho = {
  linhas: [
    '....eeee....',
    '...ehhhhe...',
    '..ehHhhhhe..',
    '..ehffffhe..',
    '..ehfofohe..',
    '..ehffffhe..',
    '...ehhhhe...',
    '..ecccccce..',
    '.ecCcccccde.',
    '.ecCcbbccde.',
    '.ecccbbccde.',
    '.eccccccdde.',
    '..eccccdde..',
    '..eccccdde..',
    '...eppppe...',
    '...ep..pe...',
    '...ee..ee...',
  ],
  cores: paleta({
    e: '#161b33', h: '#4a60d6', H: '#8ea5ff', c: '#5470ee', C: '#8ea5ff', d: '#3b4fb8', f: '#f0c9a4', o: '#2a1f1a', b: '#e2bd6b', p: '#5a4636',
  }),
};
const CORACAO: Desenho = { linhas: ['.rr.rr.', 'rRrrrrr', 'rrrrrrr', '.rrrrr.', '..rrr..', '...r...'], cores: paleta({ r: '#d8403f', R: '#ffc7bd' }) };
const GOTA: Desenho = { linhas: ['...a...', '..aaa..', '..aAa..', '.aAaaa.', '.aaaaa.', '..aaa..'], cores: paleta({ a: '#6f66e8', A: '#cfcbff' }) };

/** Sorteio que sempre dá a mesma sequência, para o chão sair igual em toda visita. */
function sorteio(semente: number) {
  let s = semente;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const vazia = (): Imagem => ({ width: LARGURA, height: ALTURA, data: new Uint8ClampedArray(LARGURA * ALTURA * 4).fill(255) });

function ponto(img: Imagem, x: number, y: number, [r, g, b]: Cor, forca = 1) {
  if (x < 0 || y < 0 || x >= LARGURA || y >= ALTURA) return;
  const p = (y * LARGURA + x) * 4;
  img.data[p] += (r - img.data[p]) * forca;
  img.data[p + 1] += (g - img.data[p + 1]) * forca;
  img.data[p + 2] += (b - img.data[p + 2]) * forca;
}

function caixa(img: Imagem, a: Area, c: Cor) {
  for (let y = a.y; y < a.y + a.h; y++) for (let x = a.x; x < a.x + a.w; x++) ponto(img, x, y, c);
}

function carimbar(img: Imagem, { linhas, cores }: Desenho, x: number, y: number, sombra = true) {
  const w = linhas[0].length;
  if (sombra) for (let u = 1; u < w - 1; u++) for (let v = -1; v < 2; v++) ponto(img, x + u, y + linhas.length + v, [10, 14, 16], 0.28);
  linhas.forEach((linha, v) => [...linha].forEach((letra, u) => letra !== '.' && ponto(img, x + u, y + v, cores[letra])));
}

function arvore(img: Imagem, cx: number, cy: number, r: number, acaso: () => number) {
  for (let y = -r; y <= r + 4; y++)
    for (let x = -r; x <= r; x++) if (x * x + (y - 4) * (y - 4) <= r * r) ponto(img, cx + x, cy + y, [8, 12, 12], 0.35);
  for (let y = -r; y <= r; y++)
    for (let x = -r; x <= r; x++) {
      const dist = Math.hypot(x, y) + acaso() * 1.6;
      if (dist > r) continue;
      const luz = (-x - y) / r + acaso() * 0.9;
      ponto(img, cx + x, cy + y, cor(dist > r - 1.6 ? '#16261f' : luz > 1.1 ? '#4f8a63' : luz > 0.2 ? '#3a6d4e' : luz > -0.7 ? '#2c553e' : '#22432f'));
    }
}

/** Chão, árvores, bichos e as coisas parecidas com a maçã. Só é desenhado uma vez. */
function montarFundo(): Imagem {
  const img = vazia();
  const acaso = sorteio(7);
  const grama = ['#2c4136', '#2f463a', '#293d33', '#314a3d'].map(cor);
  const pedra = ['#5a6170', '#626a7a', '#535a68', '#697182'].map(cor);
  const canteiros = Array.from({ length: 32 * 18 }, () => grama[Math.floor(acaso() * grama.length)]);
  const lajes = Array.from({ length: 30 * 30 }, () => pedra[Math.floor(acaso() * pedra.length)]);
  for (let y = 0; y < ALTURA; y++)
    for (let x = 0; x < LARGURA; x++) {
      const meio = 92 + Math.sin(x / 34) * 9;
      const longe = Math.abs(y - meio) - 17 + acaso() * 2.5;
      if (longe < 0) {
        const fila = Math.floor(y / 9);
        const dx = x + (fila % 2) * 7;
        const junta = y % 9 === 0 || dx % 14 === 0;
        ponto(img, x, y, junta ? cor('#3f4653') : lajes[(fila * 30 + Math.floor(dx / 14)) % lajes.length]);
        if (!junta && acaso() < 0.08) ponto(img, x, y, cor('#767f91'), 0.5);
      } else {
        ponto(img, x, y, canteiros[Math.floor(y / 8) * 32 + Math.floor(x / 8)]);
        if (acaso() < 0.07) ponto(img, x, y, cor('#3f5f4c'));
        if (longe < 1.5) ponto(img, x, y, cor('#1f2e27'), 0.6);
      }
    }
  for (let i = 0; i < 46; i++) {
    const x = Math.floor(acaso() * LARGURA);
    const y = Math.floor(acaso() * ALTURA);
    if (Math.abs(y - (92 + Math.sin(x / 34) * 9)) < 21) continue;
    const c = cor(i % 9 === 0 ? '#d9c86a' : '#4f7a5f');
    for (const [u, v] of [[0, 0], [1, -1], [-1, -1], [0, -2]]) ponto(img, x + u, y + v, c);
  }
  for (const [x, y, r] of [[232, 8, 17], [206, 2, 12], [6, 60, 12], [14, 128, 14], [150, 6, 11], [234, 131, 13]]) arvore(img, x, y, r, acaso);
  carimbar(img, COGUMELO, 40, 48);
  carimbar(img, LARANJA, 178, 34);
  carimbar(img, POCAO, 84, 112);
  carimbar(img, COGUMELO, 204, 112);
  return img;
}

function vidaDoBicho(img: Imagem, x: number, y: number, cheia: number) {
  caixa(img, { x, y, w: 16, h: 3 }, cor('#10141a'));
  caixa(img, { x: x + 1, y: y + 1, w: cheia, h: 1 }, cor('#6fd08a'));
}

function barra(img: Imagem, a: Area, pct: number, clara: Cor, escura: Cor) {
  caixa(img, { x: a.x - 1, y: a.y - 1, w: a.w + 2, h: a.h + 2 }, cor('#737b8a'));
  caixa(img, a, cor('#1b1f28'));
  const cheio = Math.round((a.w * pct) / 100);
  caixa(img, { ...a, w: cheio }, clara);
  caixa(img, { x: a.x, y: a.y + a.h - 2, w: cheio, h: 2 }, escura);
}

let fundo: Imagem | null = null;

export function desenhar({ vida, mana, maca }: Cena): Imagem {
  fundo ??= montarFundo();
  const img: Imagem = { width: LARGURA, height: ALTURA, data: new Uint8ClampedArray(fundo.data) };
  carimbar(img, MACA, maca.x, maca.y);
  vidaDoBicho(img, 66, 78, 14);
  carimbar(img, GOSMAS[0], 66, 83);
  vidaDoBicho(img, 176, 84, 8);
  carimbar(img, GOSMAS[1], 176, 89);
  carimbar(img, PESSOA, HEROI.x, HEROI.y);
  caixa(img, PAINEL, cor('#12151c'));
  carimbar(img, CORACAO, 9, 9, false);
  carimbar(img, GOTA, 9, 20, false);
  barra(img, BARRA_VIDA, vida, cor('#dd4a45'), cor('#b03038'));
  barra(img, BARRA_MANA, mana, cor('#6a62e4'), cor('#4a43b4'));
  return img;
}

/** A imagem de referência: um recorte da maçã sozinha na grama, como se faz com o jogo de verdade. */
export function referencia(): Imagem {
  const img = vazia();
  caixa(img, { x: 0, y: 0, w: LARGURA, h: ALTURA }, cor('#2c4136'));
  carimbar(img, MACA, 40, 40);
  const [w, h] = [MACA.linhas[0].length, MACA.linhas.length];
  const ref: Imagem = { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
  for (let y = 0; y < h; y++) ref.data.set(img.data.subarray(((40 + y) * LARGURA + 40) * 4, ((40 + y) * LARGURA + 40 + w) * 4), y * w * 4);
  return ref;
}
