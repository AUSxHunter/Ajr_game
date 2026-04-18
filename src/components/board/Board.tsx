import React, { useRef, useCallback, createContext, useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { BoardCell } from './BoardCell';
import { BOARD_SIZE, CELL_SIZE, CELL_GAP, BOARD_PIXEL_SIZE } from '@/constants/layout';
import { Colors } from '@/constants/colors';
import { BoardOrigin } from '@/utils/coordinateUtils';

export type GhostCell = { row: number; col: number; colorIndex: number };

type Props = {
  board: number[][];
  ghostCells?: GhostCell[];
  clearingRows?: number[];
  clearingCols?: number[];
  onBoardOriginMeasured?: (origin: BoardOrigin) => void;
};

// Context so DraggableBlock can access board position
export const BoardOriginContext = createContext<BoardOrigin>({ x: 0, y: 0 });
export function useBoardOrigin() {
  return useContext(BoardOriginContext);
}

export function Board({
  board,
  ghostCells = [],
  clearingRows = [],
  clearingCols = [],
  onBoardOriginMeasured,
}: Props) {
  const boardRef = useRef<View>(null);

  const ghostSet = new Set(ghostCells.map(g => `${g.row},${g.col}`));
  const ghostColorMap: Record<string, number> = {};
  for (const g of ghostCells) {
    ghostColorMap[`${g.row},${g.col}`] = g.colorIndex;
  }

  const handleLayout = useCallback(() => {
    if (!boardRef.current || !onBoardOriginMeasured) return;
    boardRef.current.measureInWindow((x, y) => {
      onBoardOriginMeasured({ x, y });
    });
  }, [onBoardOriginMeasured]);

  return (
    <View
      ref={boardRef}
      style={styles.board}
      onLayout={handleLayout}
    >
      {Array.from({ length: BOARD_SIZE }, (_, row) => (
        <View key={row} style={styles.row}>
          {Array.from({ length: BOARD_SIZE }, (_, col) => {
            const key = `${row},${col}`;
            const isGhost = ghostSet.has(key) && board[row][col] === 0;
            const ghostColor = ghostColorMap[key];
            const colorIndex = isGhost ? ghostColor : board[row][col];
            const isClearing =
              clearingRows.includes(row) || clearingCols.includes(col);

            return (
              <View key={col} style={col < BOARD_SIZE - 1 ? styles.cellGap : undefined}>
                <BoardCell
                  colorIndex={colorIndex}
                  isGhost={isGhost}
                  isClearing={isClearing && colorIndex !== 0}
                />
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    width: BOARD_PIXEL_SIZE,
    backgroundColor: Colors.bg_elevated,
    borderRadius: 12,
    padding: 4,
    gap: CELL_GAP,
    borderWidth: 1,
    borderColor: Colors.border_subtle,
  },
  row: {
    flexDirection: 'row',
    gap: CELL_GAP,
  },
  cellGap: {
    // gap is handled by the parent row gap
  },
});
