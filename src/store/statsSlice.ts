import { StateCreator } from 'zustand';
import { getDatabase } from '@/db/database';
import {
  getLifetimeStats,
  getRecentSessions,
  insertSession,
  GameSessionRecord,
  LifetimeStats,
} from '@/db/statsRepo';

export type StatsSlice = {
  stats: LifetimeStats;
  recentSessions: GameSessionRecord[];
  statsLoaded: boolean;
  loadStats: () => Promise<void>;
  recordSession: (session: Omit<GameSessionRecord, 'id' | 'played_at'>) => Promise<void>;
};

const defaultStats: LifetimeStats = {
  total_games: 0,
  total_score: 0,
  best_score: 0,
  total_rows_cleared: 0,
  total_blocks_placed: 0,
  total_questions_answered: 0,
  total_questions_correct: 0,
  best_combo: 0,
};

export const createStatsSlice: StateCreator<StatsSlice> = (set) => ({
  stats: defaultStats,
  recentSessions: [],
  statsLoaded: false,

  loadStats: async () => {
    const db = await getDatabase();
    const [stats, recentSessions] = await Promise.all([
      getLifetimeStats(db),
      getRecentSessions(db, 10),
    ]);
    set({ stats, recentSessions, statsLoaded: true });
  },

  recordSession: async (session) => {
    const db = await getDatabase();
    await insertSession(db, session);
    const [stats, recentSessions] = await Promise.all([
      getLifetimeStats(db),
      getRecentSessions(db, 10),
    ]);
    set({ stats, recentSessions });
  },
});
