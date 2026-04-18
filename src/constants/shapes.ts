export type ShapeDefinition = {
  id: string;
  name: string;
  cells: [number, number][]; // [row, col] offsets from top-left anchor
  colorIndex: number; // 1–8 maps to BLOCK_COLORS
  size: number; // cell count
  minDifficulty: 1 | 2 | 3;
};

export const SHAPES: ShapeDefinition[] = [
  // ── Size 1 ──────────────────────────────────────────────
  {
    id: 'dot',
    name: 'Dot',
    cells: [[0, 0]],
    colorIndex: 8,
    size: 1,
    minDifficulty: 1,
  },

  // ── Size 2 (dominoes) ────────────────────────────────────
  {
    id: 'h2',
    name: 'H2',
    cells: [[0, 0], [0, 1]],
    colorIndex: 5,
    size: 2,
    minDifficulty: 1,
  },
  {
    id: 'v2',
    name: 'V2',
    cells: [[0, 0], [1, 0]],
    colorIndex: 5,
    size: 2,
    minDifficulty: 1,
  },

  // ── Size 3 (trominoes) ───────────────────────────────────
  {
    id: 'h3',
    name: 'H3',
    cells: [[0, 0], [0, 1], [0, 2]],
    colorIndex: 2,
    size: 3,
    minDifficulty: 1,
  },
  {
    id: 'v3',
    name: 'V3',
    cells: [[0, 0], [1, 0], [2, 0]],
    colorIndex: 2,
    size: 3,
    minDifficulty: 1,
  },
  {
    id: 'l3_br',
    name: 'L-BR',
    cells: [[0, 0], [1, 0], [1, 1]],
    colorIndex: 7,
    size: 3,
    minDifficulty: 1,
  },
  {
    id: 'l3_bl',
    name: 'L-BL',
    cells: [[0, 1], [1, 0], [1, 1]],
    colorIndex: 7,
    size: 3,
    minDifficulty: 1,
  },

  // ── Size 4 (tetrominoes) ─────────────────────────────────
  {
    id: 'sq2',
    name: '2×2 Square',
    cells: [[0, 0], [0, 1], [1, 0], [1, 1]],
    colorIndex: 4,
    size: 4,
    minDifficulty: 1,
  },
  {
    id: 'h4',
    name: 'H4',
    cells: [[0, 0], [0, 1], [0, 2], [0, 3]],
    colorIndex: 1,
    size: 4,
    minDifficulty: 2,
  },
  {
    id: 'v4',
    name: 'V4',
    cells: [[0, 0], [1, 0], [2, 0], [3, 0]],
    colorIndex: 1,
    size: 4,
    minDifficulty: 2,
  },
  {
    id: 'l4_r',
    name: 'L-right',
    cells: [[0, 0], [1, 0], [2, 0], [2, 1]],
    colorIndex: 3,
    size: 4,
    minDifficulty: 1,
  },
  {
    id: 'l4_l',
    name: 'L-left',
    cells: [[0, 1], [1, 1], [2, 0], [2, 1]],
    colorIndex: 3,
    size: 4,
    minDifficulty: 1,
  },
  {
    id: 't4',
    name: 'T-shape',
    cells: [[0, 0], [0, 1], [0, 2], [1, 1]],
    colorIndex: 8,
    size: 4,
    minDifficulty: 2,
  },
  {
    id: 's4',
    name: 'S-shape',
    cells: [[0, 1], [0, 2], [1, 0], [1, 1]],
    colorIndex: 6,
    size: 4,
    minDifficulty: 2,
  },

  // ── Size 5+ ──────────────────────────────────────────────
  {
    id: 'plus',
    name: 'Plus',
    cells: [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1]],
    colorIndex: 5,
    size: 5,
    minDifficulty: 2,
  },
  {
    id: 'corner3',
    name: 'Big Corner',
    cells: [[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]],
    colorIndex: 7,
    size: 5,
    minDifficulty: 2,
  },
  {
    id: 'h5',
    name: 'H5',
    cells: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]],
    colorIndex: 1,
    size: 5,
    minDifficulty: 3,
  },
  {
    id: 'v5',
    name: 'V5',
    cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]],
    colorIndex: 1,
    size: 5,
    minDifficulty: 3,
  },
  {
    id: 'sq3',
    name: '3×3 Square',
    cells: [
      [0, 0], [0, 1], [0, 2],
      [1, 0], [1, 1], [1, 2],
      [2, 0], [2, 1], [2, 2],
    ],
    colorIndex: 4,
    size: 9,
    minDifficulty: 3,
  },
];
