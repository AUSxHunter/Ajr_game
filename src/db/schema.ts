export const CREATE_QUESTIONS_TABLE = `
CREATE TABLE IF NOT EXISTS questions (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  mode            TEXT    NOT NULL CHECK(mode IN ('math','islamic')),
  difficulty      INTEGER NOT NULL CHECK(difficulty BETWEEN 1 AND 3),
  prompt          TEXT    NOT NULL,
  option_a        TEXT    NOT NULL,
  option_b        TEXT    NOT NULL,
  option_c        TEXT    NOT NULL,
  option_d        TEXT    NOT NULL,
  correct_option  TEXT    NOT NULL CHECK(correct_option IN ('a','b','c','d')),
  explanation     TEXT,
  times_seen      INTEGER DEFAULT 0,
  times_correct   INTEGER DEFAULT 0
);`;

export const CREATE_GAME_SESSIONS_TABLE = `
CREATE TABLE IF NOT EXISTS game_sessions (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  mode                 TEXT    NOT NULL CHECK(mode IN ('math','islamic','mixed')),
  environment          TEXT    NOT NULL CHECK(environment IN ('serenity','wind','mischief_cat')),
  difficulty_reached   INTEGER NOT NULL DEFAULT 1,
  score                INTEGER NOT NULL DEFAULT 0,
  blocks_placed        INTEGER NOT NULL DEFAULT 0,
  rows_cleared         INTEGER NOT NULL DEFAULT 0,
  cols_cleared         INTEGER NOT NULL DEFAULT 0,
  questions_answered   INTEGER NOT NULL DEFAULT 0,
  questions_correct    INTEGER NOT NULL DEFAULT 0,
  max_combo            INTEGER NOT NULL DEFAULT 0,
  duration_seconds     INTEGER NOT NULL DEFAULT 0,
  played_at            TEXT    DEFAULT (datetime('now'))
);`;

export const CREATE_SETTINGS_TABLE = `
CREATE TABLE IF NOT EXISTS settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);`;

export const CREATE_INDICES = `
CREATE INDEX IF NOT EXISTS idx_questions_mode_diff ON questions(mode, difficulty);
CREATE INDEX IF NOT EXISTS idx_sessions_played ON game_sessions(played_at DESC);
`;
