import { StateCreator } from 'zustand';

export type SettingsSlice = {
  soundEnabled: boolean;
  hapticEnabled: boolean;
  musicEnabled: boolean;
  musicVolume: number; // 0.0–1.0
  sfxVolume: number;
  toggleSound: () => void;
  toggleHaptic: () => void;
  toggleMusic: () => void;
  setMusicVolume: (v: number) => void;
  setSfxVolume: (v: number) => void;
};

export const createSettingsSlice: StateCreator<SettingsSlice> = (set) => ({
  soundEnabled: true,
  hapticEnabled: true,
  musicEnabled: true,
  musicVolume: 0.5,
  sfxVolume: 0.8,

  toggleSound: () => set(s => ({ soundEnabled: !s.soundEnabled })),
  toggleHaptic: () => set(s => ({ hapticEnabled: !s.hapticEnabled })),
  toggleMusic: () => set(s => ({ musicEnabled: !s.musicEnabled })),
  setMusicVolume: (v) => set({ musicVolume: Math.max(0, Math.min(1, v)) }),
  setSfxVolume: (v) => set({ sfxVolume: Math.max(0, Math.min(1, v)) }),
});
