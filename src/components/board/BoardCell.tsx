import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Colors, BLOCK_COLORS } from '@/constants/colors';
import { CELL_SIZE } from '@/constants/layout';

type Props = {
  colorIndex: number;
  isGhost?: boolean;
  isClearing?: boolean;
};

function BoardCellInner({ colorIndex, isGhost, isClearing }: Props) {
  const flashAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isClearing) {
      Animated.sequence([
        Animated.timing(flashAnim, { toValue: 1, duration: 120, useNativeDriver: false }),
        Animated.timing(flashAnim, { toValue: 0, duration: 180, useNativeDriver: false }),
      ]).start();
    }
  }, [isClearing]);

  const isEmpty = colorIndex === 0;
  const cellColor = isEmpty
    ? Colors.bg_cell_empty
    : BLOCK_COLORS[colorIndex] ?? Colors.bg_elevated;

  const bgColor = flashAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [cellColor, '#FFFFFF'],
  });

  return (
    <Animated.View
      style={[
        styles.cell,
        {
          backgroundColor: bgColor,
          opacity: isGhost ? 0.38 : 1,
          borderColor: isEmpty ? Colors.border_subtle : 'transparent',
          shadowColor: isEmpty ? 'transparent' : cellColor,
          shadowOpacity: isEmpty || isGhost ? 0 : 0.35,
        },
      ]}
    />
  );
}

export const BoardCell = React.memo(BoardCellInner);

const styles = StyleSheet.create({
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: 3,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 4,
    elevation: 2,
  },
});
