import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ShapeDefinition } from '@/constants/shapes';
import { DraggableBlock } from './DraggableBlock';
import { GhostCell } from '@/components/board/Board';
import { Colors } from '@/constants/colors';
import { BoardOrigin } from '@/utils/coordinateUtils';

type Props = {
  tray: (ShapeDefinition | null)[];
  trayPlaced?: boolean[];
  boardOrigin: BoardOrigin;
  board: number[][];
  onGhostUpdate: (cells: GhostCell[] | null) => void;
  onPlace: (trayIndex: number, anchorRow: number, anchorCol: number) => void;
  disabled?: boolean;
};

export function BlockTray({
  tray,
  trayPlaced,
  boardOrigin,
  board,
  onGhostUpdate,
  onPlace,
  disabled,
}: Props) {
  return (
    <View style={[styles.tray, disabled && styles.disabled]}>
      {tray.map((shape, i) => {
        if (!shape) {
          return <View key={i} style={styles.emptySlot} />;
        }
        return (
          <DraggableBlock
            key={`${shape.id}-${i}`}
            shape={shape}
            trayIndex={i}
            placed={trayPlaced?.[i] ?? false}
            boardOrigin={boardOrigin}
            board={board}
            onGhostUpdate={disabled ? () => {} : onGhostUpdate}
            onPlace={disabled ? () => {} : onPlace}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tray: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: Colors.bg_panel,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: Colors.border_subtle,
    minHeight: 110,
  },
  emptySlot: {
    width: 70,
    height: 70,
  },
  disabled: {
    opacity: 0.5,
  },
});
