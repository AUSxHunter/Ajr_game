import * as SQLite from 'expo-sqlite';

export type GameSessionRecord = {
  id?: number;
  mode: string;
  environment: string;
  difficulty_reached: number;
  score: number;
  blocks_placed: number;
  rows_cleared: number;
  cols_cleared: number;
  questions_answered: number;
  questions_correct: number;
  max_combo: number;
  duration_seconds: number;
  played_at?: string;
};

export type LifetimeStats = {
  total_games: number;
  total_score: number;
  best_score: number;
  total_rows_cleared: number;
  total_blocks_placed: number;
  total_questions_answered: number;
  total_questions_correct: number;
  best_combo: number;
};

export async function insertSession(
  db: SQLite.SQLiteDatabase,
  session: Omit<GameSessionRecord, 'id' | 'played_at'>
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO game_sessions (mode, environment, difficulty_reached, score, blocks_placed, rows_cleared, cols_cleared, questions_answered, questions_correct, max_combo, duration_seconds)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      session.mode, session.environment, session.difficulty_reached,
      session.score, session.blocks_placed, session.rows_cleared,
      session.cols_cleared, session.questions_answered, session.questions_correct,
      session.max_combo, session.duration_seconds,
    ]
  );
  return result.lastInsertRowId;
}

export async function getLifetimeStats(db: SQLite.SQLiteDatabase): Promise<LifetimeStats> {
  const row = await db.getFirstAsync<LifetimeStats>(
    `SELECT
       COUNT(*) as total_games,
       COALESCE(SUM(score), 0) as total_score,
       COALESCE(MAX(score), 0) as best_score,
       COALESCE(SUM(rows_cleared), 0) as total_rows_cleared,
       COALESCE(SUM(blocks_placed), 0) as total_blocks_placed,
       COALESCE(SUM(questions_answered), 0) as total_questions_answered,
       COALESCE(SUM(questions_correct), 0) as total_questions_correct,
       COALESCE(MAX(max_combo), 0) as best_combo
     FROM game_sessions`
  );
  return row ?? {
    total_games: 0,
    total_score: 0,
    best_score: 0,
    total_rows_cleared: 0,
    total_blocks_placed: 0,
    total_questions_answered: 0,
    total_questions_correct: 0,
    best_combo: 0,
  };
}

export async function getRecentSessions(
  db: SQLite.SQLiteDatabase,
  limit = 10
): Promise<GameSessionRecord[]> {
  return db.getAllAsync<GameSessionRecord>(
    `SELECT * FROM game_sessions ORDER BY played_at DESC LIMIT ?`,
    [limit]
  );
}

export async function getBestScoreForMode(
  db: SQLite.SQLiteDatabase,
  mode: string
): Promise<number> {
  const row = await db.getFirstAsync<{ best: number }>(
    `SELECT COALESCE(MAX(score), 0) as best FROM game_sessions WHERE mode = ?`,
    [mode]
  );
  return row?.best ?? 0;
}
