export const BASE_LINE_SCORE = 100; // points per line cleared
export const DOUBLE_CLEAR_BONUS = 50;
export const PERFECT_CLEAR_BONUS = 500;
const MAX_COMBO_MULTIPLIER = 3.0;

export function calculateClearScore(
  linesCleared: number, // rows + cols total
  combo: number
): number {
  if (linesCleared === 0) return 0;

  let base = linesCleared * BASE_LINE_SCORE;
  if (linesCleared >= 2) base += DOUBLE_CLEAR_BONUS;
  if (linesCleared >= 4) base += DOUBLE_CLEAR_BONUS; // extra bonus for 4+

  const multiplier = Math.min(1 + 0.25 * combo, MAX_COMBO_MULTIPLIER);
  return Math.round(base * multiplier);
}

export function formatScore(score: number): string {
  if (score >= 1_000_000) return `${(score / 1_000_000).toFixed(1)}M`;
  if (score >= 1_000) return `${(score / 1_000).toFixed(1)}K`;
  return String(score);
}
