import { SHAPES, ShapeDefinition } from '@/constants/shapes';
import { DifficultyLevel } from '@/constants/difficulties';

export function getNextTray(difficulty: DifficultyLevel): ShapeDefinition[] {
  const maxSize = getMaxShapeSize(difficulty);
  const pool = SHAPES.filter(
    s => s.minDifficulty <= difficulty && s.size <= maxSize
  );

  if (pool.length < 3) {
    // fallback: use all shapes
    return pickRandom(SHAPES, 3);
  }

  let picks = pickRandom(pool, 3);

  // re-roll if all three are identical
  let attempts = 0;
  while (picks[0].id === picks[1].id && picks[1].id === picks[2].id && attempts < 10) {
    picks = pickRandom(pool, 3);
    attempts++;
  }

  return picks;
}

function getMaxShapeSize(difficulty: DifficultyLevel): number {
  if (difficulty === 1) return 4;
  if (difficulty === 2) return 5;
  return 9;
}

function pickRandom<T>(arr: T[], count: number): T[] {
  const result: T[] = [];
  for (let i = 0; i < count; i++) {
    result.push(arr[Math.floor(Math.random() * arr.length)]);
  }
  return result;
}
