import * as SQLite from 'expo-sqlite';

export type GameMode = 'math' | 'islamic' | 'mixed';

export type Question = {
  id: number;
  mode: 'math' | 'islamic';
  difficulty: 1 | 2 | 3;
  prompt: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  times_seen: number;
  times_correct: number;
};

export async function getRandomQuestions(
  db: SQLite.SQLiteDatabase,
  mode: GameMode,
  difficulty: 1 | 2 | 3,
  count: number
): Promise<Question[]> {
  if (mode === 'mixed') {
    const half = Math.ceil(count / 2);
    const mathQs = await fetchRandom(db, 'math', difficulty, half);
    const islamicQs = await fetchRandom(db, 'islamic', difficulty, count - mathQs.length);
    return shuffle([...mathQs, ...islamicQs]);
  }
  return fetchRandom(db, mode, difficulty, count);
}

async function fetchRandom(
  db: SQLite.SQLiteDatabase,
  mode: 'math' | 'islamic',
  difficulty: 1 | 2 | 3,
  count: number
): Promise<Question[]> {
  return db.getAllAsync<Question>(
    `SELECT * FROM questions WHERE mode = ? AND difficulty <= ? ORDER BY RANDOM() LIMIT ?`,
    [mode, difficulty, count]
  );
}

export async function recordAnswer(
  db: SQLite.SQLiteDatabase,
  questionId: number,
  wasCorrect: boolean
): Promise<void> {
  await db.runAsync(
    `UPDATE questions SET times_seen = times_seen + 1, times_correct = times_correct + ? WHERE id = ?`,
    [wasCorrect ? 1 : 0, questionId]
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
