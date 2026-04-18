import { Dimensions } from 'react-native';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

export { SCREEN_W, SCREEN_H };

export const BOARD_SIZE = 10;
export const BOARD_OUTER_PADDING = 12;
export const CELL_GAP = 2;

const BOARD_CONTENT_WIDTH = SCREEN_W - BOARD_OUTER_PADDING * 2;
export const CELL_SIZE = Math.floor(
  (BOARD_CONTENT_WIDTH - CELL_GAP * (BOARD_SIZE - 1)) / BOARD_SIZE
);

export const BOARD_PIXEL_SIZE = CELL_SIZE * BOARD_SIZE + CELL_GAP * (BOARD_SIZE - 1);

export const TRAY_CELL_SIZE = Math.floor(CELL_SIZE * 0.62);
export const TRAY_HEIGHT = 130;
