import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '@/store/index';
import { useHaptics } from './useHaptics';
import { useSound } from './useSound';

export function useGameLoop() {
  const phase = useGameStore(s => s.phase);
  const rowsCleared = useGameStore(s => s.rowsCleared);
  const colsCleared = useGameStore(s => s.colsCleared);
  const combo = useGameStore(s => s.combo);
  const startTime = useGameStore(s => s.startTime);
  const pauseAccum = useGameStore(s => s.pauseAccum);
  const clearAnimationDone = useGameStore(s => s.clearAnimationDone);

  const haptics = useHaptics();
  const { play } = useSound();

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prevRows = useRef(rowsCleared);
  const prevCols = useRef(colsCleared);
  const prevCombo = useRef(combo);
  const prevPhase = useRef(phase);

  // Elapsed timer
  useEffect(() => {
    if (phase === 'playing') {
      timerRef.current = setInterval(() => {
        setElapsedSeconds(
          Math.floor((Date.now() - startTime - pauseAccum) / 1000)
        );
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase, startTime, pauseAccum]);

  // React to clear events
  useEffect(() => {
    const newRows = rowsCleared - prevRows.current;
    const newCols = colsCleared - prevCols.current;
    prevRows.current = rowsCleared;
    prevCols.current = colsCleared;

    if (newRows > 0 || newCols > 0) {
      play('clear');
      haptics.successNotification();
      setTimeout(() => clearAnimationDone(), 350);
    }
  }, [rowsCleared, colsCleared]);

  // Combo sound
  useEffect(() => {
    if (combo >= 2 && combo > prevCombo.current) {
      play('combo');
    }
    prevCombo.current = combo;
  }, [combo]);

  // Game over haptic
  useEffect(() => {
    if (phase === 'gameover' && prevPhase.current !== 'gameover') {
      haptics.errorNotification();
      play('gameover');
    }
    prevPhase.current = phase;
  }, [phase]);

  const onBlockPlaced = () => {
    play('place');
    haptics.lightImpact();
  };

  const onCorrectAnswer = () => {
    play('correct');
    haptics.successNotification();
  };

  const onWrongAnswer = () => {
    play('wrong');
    haptics.errorNotification();
  };

  return {
    elapsedSeconds,
    onBlockPlaced,
    onCorrectAnswer,
    onWrongAnswer,
  };
}
