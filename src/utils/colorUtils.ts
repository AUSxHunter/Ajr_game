import { BLOCK_COLORS } from '@/constants/colors';

export function getBlockColor(colorIndex: number): string {
  return BLOCK_COLORS[colorIndex] ?? '#888888';
}

export function getGhostColor(colorIndex: number): string {
  const base = getBlockColor(colorIndex);
  return base + '55'; // 33% opacity
}

export function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
