import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  BackHandler,
  Text,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGameStore } from '@/store/index';
import { Board, GhostCell } from '@/components/board/Board';
import { BlockTray } from '@/components/blocks/BlockTray';
import { ScoreDisplay } from '@/components/game/ScoreDisplay';
import { ComboIndicator } from '@/components/game/ComboIndicator';
import { PauseButton } from '@/components/game/PauseButton';
import { PauseModal } from '@/components/game/PauseModal';
import { QuestionModal } from '@/components/question/QuestionModal';
import { SerenityEnv } from '@/components/environments/SerenityEnv';
import { WindEnv } from '@/components/environments/WindEnv';
import { MischiefCatEnv } from '@/components/environments/MischiefCatEnv';
import { GradientBackground } from '@/components/ui/GradientBackground';
import { BoardOrigin } from '@/utils/coordinateUtils';
import { useGameLoop } from '@/hooks/useGameLoop';
import { Colors } from '@/constants/colors';
import { formatDuration } from '@/utils/formatUtils';

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const {
    phase, board, tray, trayPlaced,
    score, highScore, combo, maxCombo,
    currentDifficulty, environment, mode,
    blocksPlaced, rowsCleared, colsCleared,
    questionsAnswered, questionsCorrect,
    activeQuestion, clearingRows, clearingCols,
    startTime, pauseAccum,
    placeBlock, pauseGame, resumeGame,
    answerQuestion, timeoutQuestion, resetGame,
  } = useGameStore();

  const [ghostCells, setGhostCells] = useState<GhostCell[] | null>(null);
  const [boardOrigin, setBoardOrigin] = useState<BoardOrigin>({ x: 0, y: 0 });

  const { elapsedSeconds, onBlockPlaced, onCorrectAnswer, onWrongAnswer } = useGameLoop();

  // Android back button → pause
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (phase === 'playing') {
        pauseGame();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [phase]);

  // Navigate to results on game over
  useEffect(() => {
    if (phase === 'gameover') {
      const timer = setTimeout(() => {
        router.replace('/results');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const handlePlace = useCallback(
    async (trayIndex: number, anchorRow: number, anchorCol: number) => {
      onBlockPlaced();
      await placeBlock(trayIndex, anchorRow, anchorCol);
    },
    [placeBlock, onBlockPlaced]
  );

  const handleAnswer = useCallback(
    (option: 'a' | 'b' | 'c' | 'd') => {
      if (!activeQuestion) return;
      const correct = option === activeQuestion.correctOption;
      if (correct) onCorrectAnswer();
      else onWrongAnswer();
      answerQuestion(option);
    },
    [activeQuestion, answerQuestion, onCorrectAnswer, onWrongAnswer]
  );

  const handleQuestionClose = useCallback(() => {
    useGameStore.setState({ phase: 'playing', activeQuestion: null });
  }, []);

  const handleQuit = useCallback(() => {
    resetGame();
    router.replace('/home');
  }, [resetGame]);

  const isPlaying = phase === 'playing';
  const difficultyLabel = currentDifficulty === 1 ? 'EASY' : currentDifficulty === 2 ? 'MEDIUM' : 'HARD';
  const modeLabel = mode === 'math' ? '∑ MATH' : mode === 'islamic' ? '☪ ISLAMIC' : '⭐ MIXED';

  return (
    <GradientBackground>
      <View style={[styles.container, { paddingTop: insets.top + 4, paddingBottom: insets.bottom + 8 }]}>
        {/* Environment layer (behind board) */}
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          {environment === 'serenity' && <SerenityEnv />}
          {environment === 'wind' && <WindEnv />}
          {environment === 'mischief_cat' && <MischiefCatEnv />}
        </View>

        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.gameInfo}>
            <Text style={styles.modeTag}>{modeLabel}</Text>
            <Text style={styles.difficultyTag}>{difficultyLabel}</Text>
          </View>
          <Text style={styles.timer}>{formatDuration(elapsedSeconds)}</Text>
          <PauseButton onPress={pauseGame} />
        </View>

        {/* Score */}
        <ScoreDisplay score={score} highScore={highScore} combo={combo} />

        {/* Combo indicator */}
        <ComboIndicator combo={combo} />

        {/* Board */}
        <View style={styles.boardWrapper}>
          <Board
            board={board}
            ghostCells={ghostCells ?? []}
            clearingRows={clearingRows}
            clearingCols={clearingCols}
            onBoardOriginMeasured={setBoardOrigin}
          />
        </View>

        {/* Block tray */}
        <View style={styles.trayWrapper}>
          <BlockTray
            tray={tray}
            trayPlaced={trayPlaced ?? []}
            boardOrigin={boardOrigin}
            board={board}
            onGhostUpdate={setGhostCells}
            onPlace={handlePlace}
            disabled={!isPlaying}
          />
        </View>
      </View>

      {/* Modals */}
      <PauseModal
        visible={phase === 'paused'}
        score={score}
        onResume={resumeGame}
        onQuit={handleQuit}
      />

      <QuestionModal
        visible={phase === 'question'}
        question={activeQuestion}
        onAnswer={handleAnswer}
        onTimeout={() => {
          timeoutQuestion();
          handleQuestionClose();
        }}
        onClose={handleQuestionClose}
      />
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
  },
  topBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  gameInfo: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  modeTag: {
    fontSize: 9,
    color: Colors.emerald,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 1,
  },
  difficultyTag: {
    fontSize: 9,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 1,
  },
  timer: {
    fontSize: 12,
    color: Colors.text_muted,
    fontFamily: 'Orbitron-Regular',
    letterSpacing: 2,
  },
  boardWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  trayWrapper: {
    width: '100%',
  },
});
