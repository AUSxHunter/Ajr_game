import { BOARD_SIZE } from '@/constants/layout';

export type BoardState = number[][];

export function createEmptyBoard(): BoardState {
  return Array.from({ length: BOARD_SIZE }, () => new Array(BOARD_SIZE).fill(0));
}

export function cloneBoard(board: BoardState): BoardState {
  return board.map(row => [...row]);
}

export function canPlace(
  board: BoardState,
  cells: [number, number][],
  anchorRow: number,
  anchorCol: number
): boolean {
  for (const [dr, dc] of cells) {
    const r = anchorRow + dr;
    const c = anchorCol + dc;
    if (r < 0 || r >= BOARD_SIZE || c < 0 || c >= BOARD_SIZE) return false;
    if (board[r][c] !== 0) return false;
  }
  return true;
}

export function placeShape(
  board: BoardState,
  cells: [number, number][],
  anchorRow: number,
  anchorCol: number,
  colorIndex: number
): BoardState {
  const next = cloneBoard(board);
  for (const [dr, dc] of cells) {
    next[anchorRow + dr][anchorCol + dc] = colorIndex;
  }
  return next;
}

export function findClears(board: BoardState): { rows: number[]; cols: number[] } {
  const rows: number[] = [];
  const cols: number[] = [];

  for (let r = 0; r < BOARD_SIZE; r++) {
    if (board[r].every(cell => cell !== 0)) rows.push(r);
  }

  for (let c = 0; c < BOARD_SIZE; c++) {
    if (board.every(row => row[c] !== 0)) cols.push(c);
  }

  return { rows, cols };
}

export function applyClears(
  board: BoardState,
  rows: number[],
  cols: number[]
): BoardState {
  const next = cloneBoard(board);
  for (const r of rows) {
    for (let c = 0; c < BOARD_SIZE; c++) next[r][c] = 0;
  }
  for (const c of cols) {
    for (let r = 0; r < BOARD_SIZE; r++) next[r][c] = 0;
  }
  return next;
}

export function hasAnyValidPlacement(
  board: BoardState,
  shapeCellSets: [number, number][][]
): boolean {
  for (const cells of shapeCellSets) {
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (canPlace(board, cells, r, c)) return true;
      }
    }
  }
  return false;
}
