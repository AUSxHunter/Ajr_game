import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameSlice, createGameSlice } from './gameSlice';
import { SettingsSlice, createSettingsSlice } from './settingsSlice';
import { StatsSlice, createStatsSlice } from './statsSlice';

// Game store — not persisted (session-only)
export const useGameStore = create<GameSlice>()(createGameSlice);

// Settings store — persisted to AsyncStorage
export const useSettingsStore = create<SettingsSlice>()(
  persist(createSettingsSlice, {
    name: 'ajr-settings',
    storage: createJSONStorage(() => AsyncStorage),
  })
);

// Stats store — reads/writes SQLite directly
export const useStatsStore = create<StatsSlice>()(createStatsSlice);
