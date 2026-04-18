import { CELL_SIZE, CELL_GAP, BOARD_SIZE } from '@/constants/layout';

export type BoardOrigin = { x: number; y: number };

export function screenToBoardCell(
  screenX: number,
  screenY: number,
  boardOrigin: BoardOrigin
): { row: number; col: number } | null {
  const relX = screenX - boardOrigin.x;
  const relY = screenY - boardOrigin.y;
  const col = Math.floor(relX / (CELL_SIZE + CELL_GAP));
  const row = Math.floor(relY / (CELL_SIZE + CELL_GAP));
  if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) return null;
  return { row, col };
}

export function boardCellToScreen(
  row: number,
  col: number,
  boardOrigin: BoardOrigin
): { x: number; y: number } {
  return {
    x: boardOrigin.x + col * (CELL_SIZE + CELL_GAP),
    y: boardOrigin.y + row * (CELL_SIZE + CELL_GAP),
  };
}

export function getShapeBoundingBox(cells: [number, number][]): {
  rows: number;
  cols: number;
  centerRow: number;
  centerCol: number;
} {
  const rows = cells.map(([r]) => r);
  const cols = cells.map(([, c]) => c);
  const minR = Math.min(...rows);
  const maxR = Math.max(...rows);
  const minC = Math.min(...cols);
  const maxC = Math.max(...cols);
  return {
    rows: maxR - minR + 1,
    cols: maxC - minC + 1,
    centerRow: (minR + maxR) / 2,
    centerCol: (minC + maxC) / 2,
  };
}
