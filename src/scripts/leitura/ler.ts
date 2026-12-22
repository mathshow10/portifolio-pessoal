/**
 * Leitura de tela do Auxiliador refeita em JavaScript (no programa ela é feita em Python, com OpenCV e NumPy).
 * Estas funções recebem só os pixels: não sabem onde a maçã foi posta nem o valor das barras.
 */
export interface Imagem {
  width: number;
  height: number;
  data: Uint8ClampedArray<ArrayBuffer>;
}
export interface Area {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Compara `ref` com cada posição da área e guarda a semelhança, de -1 a 1.
 * É a conta do TM_CCOEFF_NORMED do OpenCV: desconta a cor média, então um lugar mais claro ou mais escuro não atrapalha.
 */
export function comparar(img: Imagem, ref: Imagem, area: Area) {
  const { width: w, height: h } = ref;
  const n = w * h;
  const media = [0, 0, 0];
  for (let p = 0; p < n; p++) for (let c = 0; c < 3; c++) media[c] += ref.data[p * 4 + c] / n;
  const t = new Float32Array(n * 3);
  let varRef = 0;
  for (let p = 0; p < n; p++)
    for (let c = 0; c < 3; c++) {
      const v = ref.data[p * 4 + c] - media[c];
      t[p * 3 + c] = v;
      varRef += v * v;
    }

  const x0 = Math.max(0, area.x);
  const y0 = Math.max(0, area.y);
  const colunas = Math.max(0, Math.min(img.width, area.x + area.w) - x0 - w + 1);
  const linhas = Math.max(0, Math.min(img.height, area.y + area.h) - y0 - h + 1);
  const mapa = new Float32Array(colunas * linhas);
  const melhor = { x: x0, y: y0, semelhanca: -1 };
  const d = img.data;
  for (let j = 0; j < linhas; j++)
    for (let i = 0; i < colunas; i++) {
      let soma = 0;
      let quadrados = 0;
      let r = 0;
      let g = 0;
      let b = 0;
      let k = 0;
      for (let v = 0; v < h; v++) {
        let p = ((y0 + j + v) * img.width + x0 + i) * 4;
        for (let u = 0; u < w; u++, p += 4, k += 3) {
          const pr = d[p];
          const pg = d[p + 1];
          const pb = d[p + 2];
          soma += pr * t[k] + pg * t[k + 1] + pb * t[k + 2];
          quadrados += pr * pr + pg * pg + pb * pb;
          r += pr;
          g += pg;
          b += pb;
        }
      }
      const varImg = quadrados - (r * r + g * g + b * b) / n;
      const s = varImg > 1 ? soma / Math.sqrt(varImg * varRef) : 0;
      mapa[j * colunas + i] = s;
      if (s > melhor.semelhanca) Object.assign(melhor, { x: x0 + i, y: y0 + j, semelhanca: s });
    }
  return { mapa, colunas, linhas, melhor };
}

/** Procura primeiro em volta da última posição e, se não achar, na tela toda. */
export class Localizador {
  ultima: { x: number; y: number } | null = null;
  private ref: Imagem;
  private limite: number;
  private margem: number;

  constructor(ref: Imagem, limite: number, margem: number) {
    this.ref = ref;
    this.limite = limite;
    this.margem = margem;
  }

  buscar(img: Imagem) {
    const { width: w, height: h } = this.ref;
    if (this.ultima) {
      const m = this.margem;
      const area = { x: this.ultima.x - m, y: this.ultima.y - m, w: w + 2 * m, h: h + 2 * m };
      const { melhor } = comparar(img, this.ref, area);
      if (melhor.semelhanca >= this.limite) return this.achou(melhor, area, false);
    }
    const tudo = { x: 0, y: 0, w: img.width, h: img.height };
    const { melhor } = comparar(img, this.ref, tudo);
    if (melhor.semelhanca >= this.limite) return this.achou(melhor, tudo, true);
    return { achou: false as const, semelhanca: melhor.semelhanca, area: tudo, telaToda: true };
  }

  private achou(melhor: { x: number; y: number; semelhanca: number }, area: Area, telaToda: boolean) {
    this.ultima = { x: melhor.x, y: melhor.y };
    return { achou: true as const, ...melhor, area, telaToda };
  }
}

/** Parte cheia da barra, de 0 a 1: a última coluna que ainda tem a cor dela, dividida pela largura. */
function fracao(img: Imagem, barra: Area, temCor: (r: number, g: number, b: number) => boolean) {
  for (let x = barra.w - 1; x >= 0; x--)
    for (let y = 0; y < barra.h; y++) {
      const p = ((barra.y + y) * img.width + barra.x + x) * 4;
      if (temCor(img.data[p], img.data[p + 1], img.data[p + 2])) return (x + 1) / barra.w;
    }
  return 0;
}
export const lerVida = (img: Imagem, barra: Area) => fracao(img, barra, (r, g, b) => r > 100 && r - g > 60 && r - b > 60);
export const lerMana = (img: Imagem, barra: Area) => fracao(img, barra, (r, g, b) => b > 100 && b - r > 50 && b - g > 80);
