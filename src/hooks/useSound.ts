import { useEffect, useRef, useCallback } from 'react';
import { createAudioPlayer, setAudioModeAsync, AudioPlayer } from 'expo-audio';
import { useSettingsStore } from '@/store/index';

type SoundName = 'place' | 'clear' | 'combo' | 'correct' | 'wrong' | 'gameover';

const SOUND_FILES: Record<SoundName, any> = {
  place: require('../../assets/sounds/place.mp3'),
  clear: require('../../assets/sounds/clear.mp3'),
  combo: require('../../assets/sounds/combo.mp3'),
  correct: require('../../assets/sounds/question_correct.mp3'),
  wrong: require('../../assets/sounds/question_wrong.mp3'),
  gameover: require('../../assets/sounds/gameover.mp3'),
};

export function useSound() {
  const soundEnabled = useSettingsStore(s => s.soundEnabled);
  const sfxVolume = useSettingsStore(s => s.sfxVolume);
  const playersRef = useRef<Partial<Record<SoundName, AudioPlayer>>>({});

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: false }).catch(() => {});

    const players: Partial<Record<SoundName, AudioPlayer>> = {};

    for (const [name, file] of Object.entries(SOUND_FILES)) {
      try {
        const player = createAudioPlayer(file);
        player.volume = sfxVolume;
        players[name as SoundName] = player;
      } catch {
        // silently ignore missing or invalid assets
      }
    }

    playersRef.current = players;

    return () => {
      for (const player of Object.values(players)) {
        try { player?.remove(); } catch { /* ignore */ }
      }
    };
  }, []);

  // Sync volume changes
  useEffect(() => {
    for (const player of Object.values(playersRef.current)) {
      try { if (player) player.volume = sfxVolume; } catch { /* ignore */ }
    }
  }, [sfxVolume]);

  const play = useCallback(
    async (name: SoundName) => {
      if (!soundEnabled) return;
      try {
        const player = playersRef.current[name];
        if (player) {
          await player.seekTo(0);
          player.play();
        }
      } catch {
        // ignore playback errors
      }
    },
    [soundEnabled],
  );

  return { play };
}
