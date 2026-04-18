import React, { useCallback, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Gesture,
  GestureDetector,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { ShapeDefinition } from '@/constants/shapes';
import { BlockPiece } from './BlockPiece';
import { TRAY_CELL_SIZE, CELL_SIZE, CELL_GAP } from '@/constants/layout';
import { boardCellToScreen, screenToBoardCell, BoardOrigin } from '@/utils/coordinateUtils';
import { canPlace } from '@/engine/boardEngine';
import { GhostCell } from '@/components/board/Board';

type Props = {
  shape: ShapeDefinition;
  trayIndex: number;
  placed: boolean;
  boardOrigin: BoardOrigin;
  board: number[][];
  onGhostUpdate: (cells: GhostCell[] | null) => void;
  onPlace: (trayIndex: number, anchorRow: number, anchorCol: number) => void;
};

export function DraggableBlock({
  shape,
  trayIndex,
  placed,
  boardOrigin,
  board,
  onGhostUpdate,
  onPlace,
}: Props) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const isDragging = useSharedValue(false);

  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const trayOriginX = useRef(0);
  const trayOriginY = useRef(0);

  const shapeRows = shape.cells.map(([r]) => r);
  const shapeCols = shape.cells.map(([, c]) => c);
  const shapeHeight = Math.max(...shapeRows) + 1;
  const shapeWidth = Math.max(...shapeCols) + 1;
  const shapeCenterRowOffset = shapeHeight / 2;
  const shapeCenterColOffset = shapeWidth / 2;

  const computeAnchor = useCallback(
    (fingerX: number, fingerY: number): { row: number; col: number } | null => {
      'worklet';
      // Offset so the center of the shape is under the finger
      const adjustedX =
        fingerX - shapeCenterColOffset * (CELL_SIZE + CELL_GAP) + (CELL_SIZE + CELL_GAP) / 2;
      const adjustedY =
        fingerY - shapeCenterRowOffset * (CELL_SIZE + CELL_GAP) + (CELL_SIZE + CELL_GAP) / 2;
      return screenToBoardCell(adjustedX, adjustedY, boardOrigin);
    },
    [boardOrigin, shapeCenterRowOffset, shapeCenterColOffset]
  );

  const updateGhost = useCallback(
    (fingerX: number, fingerY: number) => {
      'worklet';
      const anchor = computeAnchor(fingerX, fingerY);
      if (!anchor) {
        runOnJS(onGhostUpdate)(null);
        return;
      }
      const valid = canPlace(board, shape.cells, anchor.row, anchor.col);
      if (valid) {
        const ghostCells: GhostCell[] = shape.cells.map(([dr, dc]) => ({
          row: anchor.row + dr,
          col: anchor.col + dc,
          colorIndex: shape.colorIndex,
        }));
        runOnJS(onGhostUpdate)(ghostCells);
      } else {
        runOnJS(onGhostUpdate)(null);
      }
    },
    [board, shape, computeAnchor, onGhostUpdate]
  );

  const tryPlace = useCallback(
    (fingerX: number, fingerY: number) => {
      'worklet';
      const anchor = computeAnchor(fingerX, fingerY);
      if (!anchor) return false;
      const valid = canPlace(board, shape.cells, anchor.row, anchor.col);
      if (valid) {
        runOnJS(onPlace)(trayIndex, anchor.row, anchor.col);
        return true;
      }
      return false;
    },
    [board, shape, computeAnchor, onPlace, trayIndex]
  );

  const panGesture = Gesture.Pan()
    .minDistance(2)
    .onStart((e) => {
      'worklet';
      isDragging.value = true;
      startX.value = translateX.value;
      startY.value = translateY.value;
      scale.value = withSpring(1.15, { damping: 12, stiffness: 200 });
    })
    .onUpdate((e) => {
      'worklet';
      translateX.value = e.translationX;
      translateY.value = e.translationY - 60; // lift above finger

      // absolute position of the shape center
      const absX = e.absoluteX;
      const absY = e.absoluteY - 60;
      updateGhost(absX, absY);
    })
    .onEnd((e) => {
      'worklet';
      const absX = e.absoluteX;
      const absY = e.absoluteY - 60;
      const placed = tryPlace(absX, absY);

      if (!placed) {
        // Snap back
        translateX.value = withSpring(0, { damping: 15, stiffness: 180 });
        translateY.value = withSpring(0, { damping: 15, stiffness: 180 });
      } else {
        translateX.value = 0;
        translateY.value = 0;
      }
      scale.value = withSpring(1, { damping: 12, stiffness: 200 });
      isDragging.value = false;
      runOnJS(onGhostUpdate)(null);
    })
    .onFinalize(() => {
      'worklet';
      if (isDragging.value) {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
        scale.value = withSpring(1);
        isDragging.value = false;
        runOnJS(onGhostUpdate)(null);
      }
    });

  const animStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    zIndex: isDragging.value ? 999 : 1,
    opacity: placed ? 0.25 : 1,
  }));

  if (placed) {
    return (
      <View style={styles.slotEmpty}>
        <BlockPiece shape={shape} opacity={0.2} />
      </View>
    );
  }

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.slot, animStyle]}>
        <BlockPiece shape={shape} cellSize={TRAY_CELL_SIZE} />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  slot: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 70,
    minHeight: 70,
  },
  slotEmpty: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 70,
    minHeight: 70,
    opacity: 0.2,
  },
});
