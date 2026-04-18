import * as SQLite from 'expo-sqlite';
import {
  CREATE_QUESTIONS_TABLE,
  CREATE_GAME_SESSIONS_TABLE,
  CREATE_SETTINGS_TABLE,
  CREATE_INDICES,
} from './schema';
import { mathQuestions } from './seeds/mathQuestions';
import { islamicQuestions } from './seeds/islamicQuestions';

let _db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (_db) return _db;
  _db = await SQLite.openDatabaseAsync('ajrgame.db');
  await initDatabase(_db);
  return _db;
}

async function initDatabase(db: SQLite.SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync(CREATE_QUESTIONS_TABLE);
  await db.execAsync(CREATE_GAME_SESSIONS_TABLE);
  await db.execAsync(CREATE_SETTINGS_TABLE);
  // CREATE INDEX statements need to be run individually
  for (const stmt of CREATE_INDICES.split('\n').filter(s => s.trim())) {
    try {
      await db.execAsync(stmt);
    } catch (_) {
      // index may already exist
    }
  }
  await seedQuestionsIfEmpty(db);
}

async function seedQuestionsIfEmpty(db: SQLite.SQLiteDatabase): Promise<void> {
  const row = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM questions'
  );
  if (row && row.count > 0) return;

  const allQuestions = [...mathQuestions, ...islamicQuestions];
  for (const q of allQuestions) {
    await db.runAsync(
      `INSERT INTO questions (mode, difficulty, prompt, option_a, option_b, option_c, option_d, correct_option, explanation)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [q.mode, q.difficulty, q.prompt, q.option_a, q.option_b, q.option_c, q.option_d, q.correct_option, q.explanation]
    );
  }
}
