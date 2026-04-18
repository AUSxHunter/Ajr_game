export const Colors = {
  // Backgrounds
  bg_deep: '#0D0D1A',
  bg_surface: '#12121E',
  bg_panel: '#1A1A2E',
  bg_elevated: '#1E1E35',
  bg_cell_empty: '#16162A',

  // Accents
  gold: '#F5C842',
  gold_bright: '#FFD700',
  gold_dim: '#B8941F',
  gold_glow: 'rgba(245, 200, 66, 0.3)',
  emerald: '#00C896',
  emerald_bright: '#00E5A0',
  emerald_dim: '#007A5C',
  emerald_glow: 'rgba(0, 200, 150, 0.3)',

  // Block colors indexed 1–8 (0 = empty)
  block_1: '#E84040', // red
  block_2: '#4080E8', // blue
  block_3: '#9040E8', // purple
  block_4: '#E88040', // orange
  block_5: '#40C8E8', // cyan
  block_6: '#E840A0', // pink
  block_7: '#80E840', // lime
  block_8: '#E8D040', // yellow

  // UI
  text_primary: '#F0F0FF',
  text_secondary: '#8888AA',
  text_muted: '#555577',
  border_subtle: '#2A2A45',
  border_active: '#4A4A70',
  danger: '#E84040',
  danger_glow: 'rgba(232, 64, 64, 0.3)',
  success: '#00C896',
  overlay: 'rgba(0, 0, 0, 0.75)',
  overlay_light: 'rgba(0, 0, 0, 0.5)',
} as const;

export const BLOCK_COLORS: Record<number, string> = {
  1: Colors.block_1,
  2: Colors.block_2,
  3: Colors.block_3,
  4: Colors.block_4,
  5: Colors.block_5,
  6: Colors.block_6,
  7: Colors.block_7,
  8: Colors.block_8,
};
