/** Local seasonal detail for the Huancayo workshop, from 1 December through 6 January. */
export function isSnowSeason(date: Date): boolean {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

export function createWorkshop(canvas: HTMLCanvasElement) {
  const w = 288,
    h = 184;
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  const output = canvas.getContext('2d');
  if (!output) return;
  const ink = '#112921';
  const warm = '#ecc080',
    cream = '#fff0c6',
    coral = '#ff8067',
    sage = '#a8c2ac';
  let g: CanvasRenderingContext2D = output;
  const box = (
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
  ) => {
    g.fillStyle = color;
    g.fillRect(
      Math.round(x),
      Math.round(y),
      Math.round(width),
      Math.round(height),
    );
  };
  const dot = (x: number, y: number, c: string) => box(x, y, 1, 1, c);
  function line(x0: number, y0: number, x1: number, y1: number, c: string) {
    let dx = Math.abs(x1 - x0),
      dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1,
      sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      dot(x0, y0, c);
      if (x0 === x1 && y0 === y1) return;
      const twice = 2 * err;
      if (twice >= dy) {
        err += dy;
        x0 += sx;
      }
      if (twice <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  }
  function poly(points: number[][], color: string) {
    const ys = points.map((p) => p[1]);
    for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
      const edges = [];
      for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
        const [a, b] = points[i],
          [c, d] = points[j];
        if (b > y + 0.5 !== d > y + 0.5)
          edges.push(a + ((c - a) * (y + 0.5 - b)) / (d - b));
      }
      edges.sort((a, b) => a - b);
      for (let i = 0; i + 1 < edges.length; i += 2) {
        const start = Math.round(edges[i]);
        box(start, y, Math.round(edges[i + 1]) - start, 1, color);
      }
    }
  }
  // Paint the valley and the interior once. Snow moves between the two layers.
  const landscape = canvas.ownerDocument.createElement('canvas');
  const interior = canvas.ownerDocument.createElement('canvas');
  for (const layer of [landscape, interior]) {
    layer.width = w;
    layer.height = h;
  }
  const landscapeContext = landscape.getContext('2d');
  const interiorContext = interior.getContext('2d');
  if (!landscapeContext || !interiorContext) return;
  g = landscapeContext;
  let seed = 81471;
  const rand = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  const integer = (lo: number, hi: number) =>
    lo + Math.floor(rand() * (hi - lo + 1));
  const sky = [
    '#193b3a',
    '#214642',
    '#2f534d',
    '#44625a',
    '#637568',
    '#8a8b73',
    '#ad9e7d',
    '#ceae84',
    '#ecc08d',
  ];
  box(0, 0, w, h, ink);
  const stops = [0, 8, 17, 24, 31, 38, 44, 50, 56, 90];
  sky.forEach((color, i) => {
    box(0, stops[i], w, stops[i + 1] - stops[i], color);
    if (i)
      for (let x = 0; x < w; x += 2) {
        if ((x >> 1) % 2 === 0) dot(x, stops[i] - 1, color);
        if (rand() < 0.12) box(x, stops[i] - 2, 2, 1, color);
      }
  });
  for (let k = 0; k < 55; k++) {
    const x = integer(1, 286),
      y = integer(1, 37);
    dot(x, y, rand() > 0.82 ? '#efdbaf' : '#91a99a');
  }
  [
    [41, 13],
    [155, 21],
    [262, 9],
  ].forEach(([x, y]) => {
    box(x - 1, y, 3, 1, sage);
    box(x, y - 1, 1, 3, sage);
    dot(x, y, cream);
  });
  // A stepped crescent with a lit inner edge.
  for (let y = -9; y <= 9; y++)
    for (let x = -9; x <= 9; x++) {
      const outer = x * x + y * y,
        inner = (x - 4) * (x - 4) + (y + 4) * (y + 4);
      if (outer < 80 && inner > 58)
        dot(207 + x, 20 + y, outer > 64 ? '#d4b681' : '#ffe2ac');
    }
  function clouds(
    x: number,
    y: number,
    width: number,
    color: string,
    light: string,
  ) {
    box(x, y, width, 2, color);
    box(x + 4, y - 2, width - 11, 2, color);
    box(x + 12, y - 3, width - 23, 1, color);
    box(x + 9, y + 2, width - 4, 1, light);
    box(x + width - 3, y + 1, 12, 1, color);
  }
  clouds(18, 37, 47, '#a69b80', '#c5ab85');
  clouds(108, 46, 43, '#bdab88', '#dcb98e');
  clouds(221, 31, 31, '#6f7e70', '#8d917a');
  box(62, 47, 20, 1, '#c1ac84');
  // Individual Andean peaks, weathered gullies and three overlapping ridgelines.
  const back = [
    [0, 67],
    [17, 58],
    [31, 61],
    [46, 54],
    [56, 57],
    [71, 48],
    [77, 46],
    [87, 51],
    [98, 41],
    [103, 43],
    [110, 36],
    [116, 40],
    [119, 40],
    [134, 52],
    [149, 56],
    [165, 47],
    [176, 49],
    [184, 45],
    [197, 51],
    [213, 44],
    [224, 46],
    [242, 39],
    [252, 45],
    [274, 42],
    [288, 46],
  ];
  poly([[0, 96], ...back, [288, 96]], '#8b8e7f');
  poly(
    [
      [71, 48],
      [77, 46],
      [87, 51],
      [81, 52],
      [77, 50],
      [72, 53],
      [64, 56],
    ],
    '#b9ab8c',
  );
  poly(
    [
      [87, 53],
      [98, 41],
      [102, 43],
      [110, 36],
      [116, 40],
      [119, 40],
      [125, 45],
      [117, 43],
      [113, 42],
      [111, 39],
      [106, 43],
      [102, 46],
      [98, 44],
      [94, 49],
    ],
    '#e3c8a1',
  );
  poly(
    [
      [110, 40],
      [108, 49],
      [100, 54],
      [105, 47],
    ],
    '#a2a390',
  );
  poly(
    [
      [184, 45],
      [197, 51],
      [188, 48],
      [182, 48],
      [173, 52],
    ],
    '#c0b397',
  );
  poly(
    [
      [230, 46],
      [242, 39],
      [254, 47],
      [245, 43],
      [241, 42],
    ],
    '#cabb9a',
  );
  const mid = [
    [0, 53],
    [9, 51],
    [21, 56],
    [31, 54],
    [40, 59],
    [50, 55],
    [61, 62],
    [74, 65],
    [88, 63],
    [98, 68],
    [109, 63],
    [122, 66],
    [136, 61],
    [143, 64],
    [152, 61],
    [164, 65],
    [175, 57],
    [182, 54],
    [192, 57],
    [204, 53],
    [217, 58],
    [232, 50],
    [249, 54],
    [264, 48],
    [278, 53],
    [288, 52],
  ];
  poly([[0, 99], ...mid, [288, 99]], '#546f64');
  for (let i = 1; i < mid.length; i += 2) {
    const [x, y] = mid[i];
    poly(
      [
        [x, y + 1],
        [x + 7, y + 3],
        [x + 2, y + 4],
        [x - 7, y + 9],
      ],
      '#748574',
    );
  }
  const foothills = [
    [0, 70],
    [14, 68],
    [29, 70],
    [41, 67],
    [59, 73],
    [75, 71],
    [92, 77],
    [110, 74],
    [122, 78],
    [141, 71],
    [153, 73],
    [172, 67],
    [191, 69],
    [213, 62],
    [226, 65],
    [237, 58],
    [250, 61],
    [262, 57],
    [278, 61],
    [288, 57],
  ];
  poly([[0, 111], ...foothills, [288, 111]], '#36594e');
  for (let i = 0; i < 42; i++) {
    const x = integer(0, 284),
      y = integer(78, 87);
    box(x, y, integer(2, 9), 1, '#4b6a59');
  }
  // Two rows of brick rooftops, narrow warm windows and a bell tower.
  for (let row = 0; row < 2; row++) {
    const base = row ? 105 : 92;
    for (let x = -4; x < 288;) {
      const bw = integer(4, 11),
        bh = integer(3, 13),
        top = base - bh;
      const wall = row
        ? ['#284c3f', '#345346', '#3d5a49'][integer(0, 2)]
        : '#4c6857';
      box(x, top, bw, bh, wall);
      box(x - 1, top - 1, bw + 2, 1, row ? '#75907a' : '#81937a');
      if (rand() > 0.45) box(x + 1, top - 3, 2, 3, wall);
      for (let wx = x + 1; wx < x + bw - 1; wx += 3)
        if (rand() > 0.36) {
          box(
            wx,
            top + 2,
            1,
            integer(1, 2),
            rand() > 0.5 ? '#f1c487' : '#a9a482',
          );
        }
      x += bw + 1;
    }
  }
  box(48, 76, 6, 15, '#38584a');
  box(47, 76, 8, 1, '#a59d7d');
  poly(
    [
      [47, 76],
      [50, 70],
      [52, 70],
      [55, 76],
    ],
    '#687d65',
  );
  box(50, 68, 1, 4, '#8a8e70');
  box(50, 79, 2, 3, warm);
  g = interiorContext;
  // Wooden transom and deep windowsill.
  box(0, 102, w, 3, '#a69d76');
  box(0, 105, w, 3, '#586c55');
  box(0, 108, w, 21, '#234433');
  box(0, 108, w, 2, '#172f28');
  for (const [x, sw] of [
    [6, 4],
    [274, 5],
  ]) {
    box(x, 0, sw, 104, '#17392e');
    box(x + sw, 0, 1, 104, '#72836b');
    box(x - 1, 5, 1, 95, '#365442');
  }
  box(0, 0, w, 2, '#173a30');
  // Hanging pothos, drawn leaf by leaf.
  for (const [x, y, dx, dy] of [
    [1, 1, 4, 17],
    [4, 8, 14, 32],
    [5, 3, 25, 16],
    [2, 12, 5, 42],
  ]) {
    line(x, y, dx, dy, '#213f30');
    for (let p = 0; p < 5; p++) {
      const a = p / 5,
        bx = Math.round(x + (dx - x) * a),
        by = Math.round(y + (dy - y) * a);
      const d = p % 2 ? 1 : -1;
      poly(
        [
          [bx, by],
          [bx + 3 * d, by - 2],
          [bx + 6 * d, by],
          [bx + 3 * d, by + 4],
          [bx, by + 5],
        ],
        '#355640',
      );
      line(bx, by + 2, bx + 3 * d, by, '#6c835d');
    }
  }
  // Table's top, stained front and hardware. Shadows give the objects contact.
  box(0, 126, w, 32, '#977955');
  box(0, 126, w, 2, '#b09669');
  box(0, 134, w, 24, '#ad8b62');
  for (let k = 0; k < 90; k++) {
    const x = integer(0, 287),
      y = integer(128, 157);
    box(x, y, integer(1, 14), 1, rand() > 0.4 ? '#c09b70' : '#96774f');
  }
  box(0, 158, w, 2, '#e1b082');
  box(0, 160, w, 5, '#6d5940');
  box(0, 165, w, 19, '#19382b');
  box(0, 166, 288, 3, '#112b22');
  box(14, 170, 3, 14, '#42523a');
  box(21, 170, 57, 10, '#314a37');
  box(22, 171, 54, 1, '#54634a');
  box(42, 172, 15, 3, '#20372c');
  box(44, 173, 11, 1, '#839073');
  box(236, 170, 3, 14, '#4c5b41');
  box(256, 170, 14, 14, '#304934');
  // Stack of engineering notebooks and a cactus at the edge of the bench.
  box(7, 143, 32, 4, '#3e5b50');
  box(9, 144, 28, 2, '#d3bc95');
  box(7, 147, 33, 1, '#25453b');
  box(9, 139, 31, 3, '#ac684d');
  box(11, 140, 27, 1, '#edd1a2');
  box(21, 124, 12, 11, '#a76549');
  box(19, 123, 16, 3, '#d38c61');
  box(22, 135, 10, 1, '#704e36');
  box(25, 111, 4, 12, '#4a7153');
  box(26, 109, 2, 3, '#73916c');
  box(26, 111, 1, 12, '#82986f');
  box(21, 114, 2, 6, '#567c56');
  box(23, 118, 3, 2, '#567c56');
  box(29, 116, 3, 2, '#729060');
  box(31, 112, 2, 5, '#729060');
  // Tinted light from the articulated drafting lamp.
  g.globalAlpha = 0.12;
  poly(
    [
      [218, 81],
      [234, 83],
      [252, 139],
      [183, 139],
    ],
    '#ffe3a2',
  );
  g.globalAlpha = 0.08;
  poly(
    [
      [221, 82],
      [230, 83],
      [243, 137],
      [204, 137],
    ],
    '#ffedb2',
  );
  g.globalAlpha = 1;
  box(244, 139, 27, 3, '#574f35');
  box(246, 137, 23, 3, '#4c5840');
  box(250, 135, 15, 2, '#a8a480');
  box(256, 134, 3, 2, warm);
  poly(
    [
      [253, 136],
      [264, 102],
      [267, 103],
      [256, 136],
    ],
    '#2a4331',
  );
  line(257, 131, 265, 104, '#a4a381');
  poly(
    [
      [264, 105],
      [240, 70],
      [242, 68],
      [268, 102],
    ],
    '#2a4331',
  );
  line(265, 101, 242, 71, '#afaa83');
  box(263, 100, 5, 5, '#485b40');
  dot(265, 102, warm);
  line(241, 71, 231, 76, '#93a087');
  box(239, 68, 5, 5, '#53684d');
  dot(241, 70, cream);
  poly(
    [
      [214, 79],
      [221, 71],
      [230, 70],
      [235, 73],
      [239, 79],
      [238, 83],
      [213, 83],
    ],
    '#b36449',
  );
  poly(
    [
      [215, 79],
      [222, 72],
      [230, 71],
      [233, 73],
      [223, 74],
      [219, 79],
    ],
    '#ff9670',
  );
  box(213, 81, 25, 2, '#fcbd83');
  box(216, 83, 19, 2, '#ffe3a1');
  // CRT: layered chassis bevels, stepped corners and a separate glass surface.
  box(105, 140, 84, 4, '#796444');
  box(120, 138, 53, 5, '#4a5140');
  box(128, 131, 35, 8, '#637360');
  box(132, 132, 25, 5, '#89937b');
  box(121, 138, 50, 2, '#b6b394');
  box(118, 140, 56, 2, '#687761');
  const shell = [
    [105, 72],
    [109, 68],
    [175, 68],
    [182, 72],
    [185, 75],
    [185, 127],
    [181, 133],
    [109, 133],
    [104, 128],
  ];
  poly(shell, '#364c3e');
  poly(
    [
      [106, 73],
      [110, 70],
      [174, 70],
      [179, 74],
      [179, 125],
      [176, 130],
      [109, 130],
      [106, 126],
    ],
    '#b5b89a',
  );
  box(111, 70, 63, 2, '#e3d4ac');
  box(106, 75, 2, 49, '#cdd0af');
  box(109, 127, 67, 2, '#8d9b7f');
  box(180, 77, 3, 46, '#778770');
  for (let v = 79; v < 118; v += 5) box(181, v, 2, 2, '#304a3b');
  poly(
    [
      [110, 77],
      [113, 74],
      [170, 74],
      [174, 77],
      [174, 118],
      [170, 122],
      [113, 122],
      [110, 119],
    ],
    '#687f68',
  );
  poly(
    [
      [112, 78],
      [115, 76],
      [168, 76],
      [172, 79],
      [172, 116],
      [169, 120],
      [115, 120],
      [112, 117],
    ],
    '#15382f',
  );
  box(114, 80, 56, 36, '#183e34');
  box(112, 124, 12, 1, '#738a72');
  box(112, 126, 12, 1, '#738a72');
  box(164, 124, 7, 3, '#566e57');
  box(165, 124, 5, 1, '#82967a');
  dot(160, 125, coral);
  // Small server tower, with inset drive bays and cabling behind the terminal.
  box(187, 110, 16, 27, '#334d3c');
  box(189, 108, 15, 26, '#788873');
  box(190, 110, 12, 23, '#263e32');
  for (let q = 0; q < 3; q++) {
    box(191, 112 + q * 6, 10, 4, '#51674f');
    box(192, 113 + q * 6, 5, 1, '#a1a387');
  }
  line(203, 133, 208, 136, '#5f6244');
  box(208, 136, 5, 1, '#5f6244');
  // Keyboard, screen-side papers, enamel mug.
  poly(
    [
      [118, 145],
      [160, 145],
      [167, 152],
      [115, 152],
    ],
    '#57634f',
  );
  poly(
    [
      [119, 144],
      [159, 144],
      [165, 150],
      [116, 150],
    ],
    '#c7bb98',
  );
  for (let row = 0; row < 2; row++)
    for (let col = 0; col < 10; col++) {
      box(119 + col * 4, 145 + row * 2, 3, 1, '#687b65');
    }
  box(131, 149, 15, 1, '#89947a');
  box(173, 148, 5, 3, '#6b785e');
  box(173, 147, 4, 2, '#ccc2a0');
  poly(
    [
      [224, 148],
      [244, 145],
      [257, 151],
      [235, 154],
    ],
    '#e5c79a',
  );
  line(232, 148, 242, 147, '#b69975');
  line(236, 150, 247, 149, '#b69975');
  line(241, 152, 253, 150, coral);
  box(205, 143, 16, 2, '#7b6b48');
  box(205, 132, 11, 10, '#d9ca9e');
  box(204, 131, 13, 2, '#f1dab0');
  box(206, 131, 9, 1, '#7e6549');
  box(205, 136, 11, 3, '#dc7960');
  box(216, 133, 4, 2, '#d9ca9e');
  box(219, 134, 2, 5, '#d9ca9e');
  box(216, 138, 4, 2, '#d9ca9e');
  box(206, 142, 9, 1, '#a49671');
  g = output;
  g.imageSmoothingEnabled = false;
  return (modo: number, t: number, snow: boolean) => {
    g.drawImage(landscape, 0, 0);
    if (snow) {
      for (let flake = 0; flake < 38; flake++) {
        const near = flake % 3 === 0;
        const y = (flake * 37 + t * (near ? 8 : 4)) % 103;
        const x =
          (flake * 83 +
            t * (near ? 2.4 : 1.4) +
            4 * Math.sin(t * 0.4 + flake) +
            w) %
          w;
        box(x, y, near ? 2 : 1, 1, near ? '#e7e6ce' : '#b8c8b5');
      }
    }
    g.drawImage(interior, 0, 0);
    // Different work actually appears on the monitor when the visitor changes mode.
    const tick = Math.floor(t * 2);
    box(115, 80, 54, 4, '#36594a');
    box(117, 81, 2, 1, coral);
    box(121, 81, 2, 1, warm);
    box(125, 81, 2, 1, sage);
    const accent = ['#e9b977', '#ff9779', '#b3dab1'][modo] || warm;
    if (modo === 1) {
      box(117, 86, 7, 28, '#244a3c');
      for (let i = 0; i < 6; i++) {
        dot(120, 87 + i * 4, '#78997f');
        const inset = i % 3 === 1 ? 3 : 0,
          y = 87 + i * 4;
        box(127 + inset, y, 5, 1, coral);
        box(134 + inset, y, 9 + (i % 3) * 3, 1, i % 2 ? sage : cream);
        if (i < 5)
          box(
            145 + inset + (i % 3) * 3,
            y,
            3 + ((i * 5) % 8),
            1,
            i % 2 ? warm : '#83ada0',
          );
      }
      if (tick % 3 !== 2) box(143, 108, 2, 3, cream);
    } else if (modo === 2) {
      [
        [120, 92],
        [129, 92],
        [138, 92],
      ].forEach(([x, y]) => {
        box(x, y, 7, 13, '#64856d');
        box(x + 1, y + 2, 5, 2, '#233f32');
        box(x + 1, y + 6, 5, 2, '#233f32');
        dot(x + 5, y + 10, '#d5db9e');
      });
      line(149, 98, 153, 102, '#badbad');
      line(153, 102, 162, 90, '#badbad');
      box(119, 109, 44, 3, '#345b48');
      box(119, 109, 31 + (tick % 13), 2, '#99bf93');
    } else {
      const nodes = [
        [124, 99],
        [139, 90],
        [154, 97],
        [140, 108],
        [160, 109],
      ];
      [
        [0, 1],
        [0, 3],
        [1, 2],
        [2, 3],
        [2, 4],
        [3, 4],
      ].forEach(([a, b]) =>
        line(nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], '#60886e'),
      );
      nodes.forEach(([x, y], i) => {
        box(x - 2, y - 2, 5, 5, i === Math.floor(t / 2) % 5 ? warm : '#a1b99b');
        dot(x, y, '#41624e');
      });
    }
    for (let y = 84; y < 117; y += 4) {
      g.globalAlpha = 0.12;
      box(115, y, 54, 1, ink);
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 3; i++)
      dot(
        199,
        114 + i * 6,
        modo === 2 && (tick + i) % 3 !== 0 ? warm : '#92ab89',
      );
    // Hand-built little field engineer with a warm enamel shell and articulated limbs.
    box(56, 149, 41, 2, '#7a6749');
    box(61, 150, 29, 2, '#8d7653');
    const bob = Math.sin(t * 2.1) > 0.66 ? -1 : 0,
      rx = 64,
      ry = 104 + bob;
    box(67, 141, 7, 7, '#536a55');
    box(79, 141, 7, 7, '#536a55');
    box(64, 147, 11, 3, '#334d3a');
    box(79, 147, 11, 3, '#334d3a');
    box(65, 146, 9, 2, '#b7ba95');
    box(80, 146, 9, 2, '#b7ba95');
    poly(
      [
        [66, 128],
        [83, 128],
        [88, 132],
        [86, 141],
        [81, 144],
        [68, 143],
        [64, 138],
      ],
      '#4e715b',
    );
    box(68, 128, 15, 3, '#a6b497');
    box(69, 132, 12, 8, '#c8c9a4');
    box(72, 134, 6, 4, '#687f67');
    box(73, 134, 4, 2, coral);
    dot(74, 134, cream);
    box(61, 131, 5, 7, '#7f977b');
    box(59, 136, 5, 5, '#b5b699');
    box(60, 139, 2, 2, '#718570');
    box(86, 132, 5, 5, '#b4b595');
    box(90, 128, 3, 7, '#829881');
    box(91, 126, 4, 4, '#e8d8b0');
    poly(
      [
        [rx - 3, ry + 4],
        [rx + 1, ry],
        [rx + 20, ry],
        [rx + 25, ry + 4],
        [rx + 25, ry + 21],
        [rx + 21, ry + 25],
        [rx + 1, ry + 25],
        [rx - 4, ry + 20],
      ],
      '#385542',
    );
    poly(
      [
        [rx - 1, ry + 4],
        [rx + 2, ry + 1],
        [rx + 19, ry + 1],
        [rx + 23, ry + 4],
        [rx + 23, ry + 19],
        [rx + 20, ry + 22],
        [rx + 2, ry + 22],
        [rx - 1, ry + 19],
      ],
      '#e1d8b5',
    );
    box(rx + 2, ry + 2, 17, 2, '#fff0ce');
    box(rx + 1, ry + 20, 19, 2, '#abb398');
    box(rx - 5, ry + 8, 4, 9, '#81947c');
    box(rx - 5, ry + 10, 2, 4, '#dc9572');
    box(rx + 23, ry + 9, 3, 7, '#a2ac8c');
    poly(
      [
        [rx + 2, ry + 7],
        [rx + 4, ry + 5],
        [rx + 18, ry + 5],
        [rx + 21, ry + 8],
        [rx + 21, ry + 16],
        [rx + 18, ry + 18],
        [rx + 4, ry + 18],
        [rx + 2, ry + 16],
      ],
      '#29483b',
    );
    box(rx + 4, ry + 7, 15, 9, '#14392f');
    box(rx + 5, ry + 7, 10, 1, '#456454');
    const blink = t % 5.1 > 4.91;
    const gaze = modo === 0 ? 0 : 1;
    if (blink) {
      box(rx + 6, ry + 12, 4, 1, sage);
      box(rx + 14, ry + 12, 4, 1, sage);
    } else {
      for (const ex of [rx + 6 + gaze, rx + 14 + gaze]) {
        box(ex, ry + 10, 3, 4, '#b3e4c2');
        box(ex, ry + 10, 2, 1, cream);
      }
    }
    dot(rx + 12, ry + 15, '#97b79e');
    box(rx + 7, ry + 19, 5, 1, '#bfab89');
    box(rx + 9, ry - 4, 2, 5, '#9aab91');
    box(rx + 7, ry - 7, 6, 4, '#ed8566');
    box(rx + 8, ry - 8, 4, 1, '#ffb483');
    dot(rx + 8, ry - 6, cream);
    // Quiet independent rhythms: steam, city lights and the lamp's brass pin.
    const phase = Math.floor(t * 2.5) % 4;
    for (let i = 0; i < 3; i++) {
      const sx = 208 + Math.round(Math.sin((i + phase) * 1.7)),
        sy = 127 - i * 3;
      g.globalAlpha = 0.65 - i * 0.13;
      box(sx, sy, 2, 1, '#ebdcbc');
      dot(sx + 1, sy - 1, '#ebdcbc');
    }
    g.globalAlpha = 1;
    for (const [x, y, shift] of [
      [35, 91, 0],
      [96, 84, 4],
      [210, 86, 2],
      [256, 88, 5],
    ]) {
      if (Math.floor(t / 1.8 + shift) % 7 < 2) dot(x, y, '#f4c583');
    }
    dot(168, 125, accent);
  };
}
