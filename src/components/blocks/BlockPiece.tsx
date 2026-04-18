import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ShapeDefinition } from '@/constants/shapes';
import { TRAY_CELL_SIZE, CELL_GAP } from '@/constants/layout';
import { BLOCK_COLORS } from '@/constants/colors';

type Props = {
  shape: ShapeDefinition;
  cellSize?: number;
  opacity?: number;
};

export function BlockPiece({ shape, cellSize = TRAY_CELL_SIZE, opacity = 1 }: Props) {
  const rows = shape.cells.map(([r]) => r);
  const cols = shape.cells.map(([, c]) => c);
  const maxRow = Math.max(...rows);
  const maxCol = Math.max(...cols);

  const cellSet = new Set(shape.cells.map(([r, c]) => `${r},${c}`));
  const color = BLOCK_COLORS[shape.colorIndex] ?? '#888';

  return (
    <View style={[styles.container, { opacity }]}>
      {Array.from({ length: maxRow + 1 }, (_, r) => (
        <View key={r} style={[styles.row, { gap: CELL_GAP }]}>
          {Array.from({ length: maxCol + 1 }, (_, c) => {
            const filled = cellSet.has(`${r},${c}`);
            return (
              <View
                key={c}
                style={[
                  styles.cell,
                  {
                    width: cellSize,
                    height: cellSize,
                    backgroundColor: filled ? color : 'transparent',
                    shadowColor: filled ? color : 'transparent',
                    shadowOpacity: filled ? 0.5 : 0,
                  },
                ]}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: CELL_GAP,
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    borderRadius: 3,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 4,
    elevation: 2,
  },
});
