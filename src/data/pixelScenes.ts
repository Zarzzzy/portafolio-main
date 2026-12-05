import type { TechSpriteId } from './capabilities';

interface GridCtx {
  ctx: CanvasRenderingContext2D;
  cw: number;
  ch: number;
  gw: number;
  gh: number;
}

function createGrid(canvas: HTMLCanvasElement, gw: number, gh: number, defaultScale = 8): GridCtx | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cssW = canvas.clientWidth || gw * defaultScale;
  const cssH = canvas.clientHeight || gh * defaultScale;
  const tw = Math.max(gw, Math.round(cssW * dpr));
  const th = Math.max(gh, Math.round(cssH * dpr));
  if (canvas.width !== tw || canvas.height !== th) {
    canvas.width = tw;
    canvas.height = th;
  }
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, tw, th);
  return { ctx, cw: tw, ch: th, gw, gh };
}

function px(g: GridCtx, x: number, y: number, color: string): void {
  if (x < 0 || y < 0 || x >= g.gw || y >= g.gh) return;
  const x0 = Math.floor((x * g.cw) / g.gw);
  const y0 = Math.floor((y * g.ch) / g.gh);
  const x1 = Math.floor(((x + 1) * g.cw) / g.gw);
  const y1 = Math.floor(((y + 1) * g.ch) / g.gh);
  g.ctx.fillStyle = color;
  g.ctx.fillRect(x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0));
}

function drawMatrix(
  g: GridCtx,
  rows: string[],
  colors: Record<string, string>,
  ox = 0,
  oy = 0,
): void {
  for (let y = 0; y < rows.length; y += 1) {
    const row = rows[y];
    if (!row) continue;
    for (let x = 0; x < row.length; x += 1) {
      const key = row[x];
      if (!key || key === '.') continue;
      const color = colors[key];
      if (color) px(g, ox + x, oy + y, color);
    }
  }
}

const TECH_SPRITES: Record<TechSpriteId, { rows: string[]; colors: Record<string, string> }> = {
  python: {
    rows: [
      '....................',
      '......BBBBBBBB......',
      '.....BWWBBBBBBB.....',
      '.....BWWBBBBBBB.....',
      '.....BBBBBBBBBB.....',
      '..........BBBBB.....',
      '..BBBBBBBBBBBBB.....',
      '.BBBBBBBBBBBBBBYYYY.',
      '.BBBBBBBBBBBBBBYYYY.',
      '.BBBBBB......YYYYYY.',
      '.BBBBBB......YYYYYY.',
      '.BBBB..YYYYYYYYYYYY.',
      '.BBBB..YYYYYYYYYYYY.',
      '.......YYYYYY.......',
      '.......YYYYYY.......',
      '.......YYYYYYYYYY...',
      '.......YYYYYYWWYY...',
      '.......YYYYYYWWYY...',
      '........YYYYYYYY....',
      '....................',
    ],
    colors: { B: '#3776AB', Y: '#FFD43B', W: '#F6F1E5' },
  },
  sql: {
    rows: [
      '....................',
      '......DDDDDDDD......',
      '....DDTTTTTTTTDD....',
      '...DTTLTTTTTTTTTD...',
      '..DTTLTTTTTTTTTTTD..',
      '..DRDTTTTTTTTTTDRD..',
      '..DLBDDDDDDDDDDBRD..',
      '..DLBBBBBBBBBBBRRD..',
      '..DLBBBBBBBBBBBRRD..',
      '..DDLBBBBBBBBBRRDD..',
      '..DRDDRRRRRRRRDRRD..',
      '..DLBBDDDDDDDDBRRD..',
      '..DLBBBBBBBBBBBRRD..',
      '..DLBBBBBBBBBBBRRD..',
      '..DDLBBBBBBBBBRRDD..',
      '..DRDDRRRRRRRRDRRD..',
      '..DLBBDDDDDDDDBRRD..',
      '...DDBBBBBBBBBRDD...',
      '....DDDDDDDDDDDD....',
      '....................',
    ],
    colors: { D: '#263e43', T: '#8dc2bc', L: '#c1dfd3', B: '#4e8389', R: '#3c696f' },
  },
  nosql: {
    rows: [
      '....................',
      '.........GG.........',
      '........GLLG........',
      '.......GGLLGG.......',
      '......GGGLLGGG......',
      '.....GGGGLLGGGG.....',
      '....GGGGGLLGGGGG....',
      '....GGGGGLLGGGGG....',
      '....GGGGDLLDGGGG....',
      '....GGGGDLLDGGGG....',
      '.....GGGDLLDGGG.....',
      '.....GGGDLLDGGG.....',
      '......GGDLLDGG......',
      '.......GDLLDG.......',
      '........DDDD........',
      '.........DD.........',
      '.........DD.........',
      '.........DD.........',
      '....................',
      '....................',
    ],
    colors: { G: '#47A248', D: '#2B6E2C', L: '#B6E8A6' },
  },
  web: {
    rows: [
      '....................',
      '.OOOOOO.....BBBBBB..',
      '.OOWWOO.....BBWWBB..',
      '.OOWOOO.....BBWBBB..',
      '.OOWWOO.....BBWWBB..',
      '.OOOOOO.....BBBBBB..',
      '..OOOO.......BBBB...',
      '....................',
      '......YYYYYYYY......',
      '......YYYYYYYY......',
      '......YYYKKKYY......',
      '......YYYYKYKY......',
      '......YYKKKYKY......',
      '......YYYYYYKY......',
      '......YYKKKKYY......',
      '......YYYYYYYY......',
      '.......YYYYYY.......',
      '....................',
      '....................',
      '....................',
    ],
    colors: { O: '#E34F26', B: '#1572B6', Y: '#F7DF1E', W: '#FFFFFF', K: '#23272A' },
  },
  unity: {
    rows: [
      '....................',
      '........WWWW........',
      '......WWWWWWWW......',
      '....WWWWWWWWWWWW....',
      '...WW..WWWWWW..WW...',
      '..WW....WWWW....WW..',
      '..WW..GGWWWWGG..WW..',
      '..WWGGGGGGGGGGGGWW..',
      '..WWGGGGGGGGGGGGWW..',
      '..WWGGGGGGGGGGGGWW..',
      '..WWGGGGDDDDGGGGWW..',
      '..WWGGGGDDDDGGGGWW..',
      '...WWGGDDDDDDGGWW...',
      '....WWDDDDDDDDWW....',
      '.....WWDDDDDDWW.....',
      '......WWDDDDWW......',
      '........WWWW........',
      '....................',
      '....................',
      '....................',
    ],
    colors: { W: '#113221', G: '#495866', D: '#222C37' },
  },
  'ai-vps': {
    rows: [
      '....................',
      '.........TT.........',
      '........FFFF........',
      '......FFFFFFFF......',
      '.....FFSSSSSSFF.....',
      '.....FFSMPPMMSF.....',
      '.....FFSSSSSSFF.....',
      '......FFFFFFFF......',
      '....................',
      '...SSSSSSSSSSSSSS...',
      '..SSFFFFFFFFFFFFSS..',
      '..SSFFMMMFFFTTTFFSS.',
      '..SSFFFFFFFFFFFFSS..',
      '..SSFFMMMFFFMMMFFSS.',
      '..SSFFFFFFFFFFFFSS..',
      '...SSSSSSSSSSSSSS...',
      '.....SS......SS.....',
      '....................',
      '....................',
      '....................',
    ],
    colors: { F: '#113221', S: '#2A5942', M: '#7ED6A4', T: '#EE4129', P: '#F6F1E5' },
  },
};

/** Dibuja el sprite 16-bit (20x20) del stack técnico en sus colores originales. */
export function drawTechSprite(canvas: HTMLCanvasElement, techId: TechSpriteId): void {
  const spec = TECH_SPRITES[techId];
  const g = createGrid(canvas, 20, 20, 2);
  if (!g || !spec) return;
  drawMatrix(g, spec.rows, spec.colors, 0, 0);
}
