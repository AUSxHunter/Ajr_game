import { StateCreator } from 'zustand';
import { ShapeDefinition } from '@/constants/shapes';
import { DifficultyLevel, DIFFICULTY_CONFIGS } from '@/constants/difficulties';
import {
  BoardState,
  createEmptyBoard,
  canPlace,
  placeShape,
  findClears,
  applyClears,
  hasAnyValidPlacement,
} from '@/engine/boardEngine';
import { calculateClearScore } from '@/engine/scoreEngine';
import { getNextTray } from '@/engine/shapeGenerator';
import { shouldTriggerQuestion } from '@/engine/questionTrigger';
import { getDatabase } from '@/db/database';
import { getRandomQuestions, GameMode } from '@/db/questionsRepo';
export type { GameMode };

export type Environment = 'serenity' | 'wind' | 'mischief_cat';
export type GamePhase = 'idle' | 'playing' | 'question' | 'paused' | 'gameover';

export type ActiveQuestion = {
  id: number;
  mode: 'math' | 'islamic';
  prompt: string;
  options: { a: string; b: string; c: string; d: string };
  correctOption: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  timeLimit: number;
};

export type GameSlice = {
  // Config (set at game start)
  mode: GameMode;
  environment: Environment;
  startingDifficulty: DifficultyLevel;

  // Live state
  phase: GamePhase;
  board: BoardState;
  tray: (ShapeDefinition | null)[];
  trayPlaced: boolean[];
  score: number;
  highScore: number;
  combo: number;
  maxCombo: number;
  currentDifficulty: DifficultyLevel;
  blocksPlaced: number;
  rowsCleared: number;
  colsCleared: number;
  scoreForTrigger: number;
  startTime: number;
  pauseAccum: number;
  pauseStartTime: number;

  // Question flow
  activeQuestion: ActiveQuestion | null;
  isQuestionPending: boolean;
  questionsAnswered: number;
  questionsCorrect: number;

  // Clearing animation state
  clearingRows: number[];
  clearingCols: number[];

  // Actions
  startGame: (mode: GameMode, env: Environment, difficulty: DifficultyLevel) => void;
  placeBlock: (trayIndex: number, anchorRow: number, anchorCol: number) => Promise<void>;
  answerQuestion: (option: 'a' | 'b' | 'c' | 'd') => void;
  timeoutQuestion: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
  resetGame: () => void;
  clearAnimationDone: () => void;
};

export const createGameSlice: StateCreator<GameSlice> = (set, get) => ({
  mode: 'math',
  environment: 'serenity',
  startingDifficulty: 1,

  phase: 'idle',
  board: createEmptyBoard(),
  tray: [null, null, null],
  trayPlaced: [false, false, false],
  score: 0,
  highScore: 0,
  combo: 0,
  maxCombo: 0,
  currentDifficulty: 1,
  blocksPlaced: 0,
  rowsCleared: 0,
  colsCleared: 0,
  scoreForTrigger: 0,
  startTime: 0,
  pauseAccum: 0,
  pauseStartTime: 0,

  activeQuestion: null,
  isQuestionPending: false,
  questionsAnswered: 0,
  questionsCorrect: 0,

  clearingRows: [],
  clearingCols: [],

  startGame: (mode, env, difficulty) => {
    const tray = getNextTray(difficulty);
    set({
      mode, environment: env,
      startingDifficulty: difficulty,
      currentDifficulty: difficulty,
      phase: 'playing',
      board: createEmptyBoard(),
      tray: tray,
      trayPlaced: [false, false, false],
      score: 0,
      combo: 0,
      maxCombo: 0,
      blocksPlaced: 0,
      rowsCleared: 0,
      colsCleared: 0,
      scoreForTrigger: 0,
      startTime: Date.now(),
      pauseAccum: 0,
      pauseStartTime: 0,
      activeQuestion: null,
      isQuestionPending: false,
      questionsAnswered: 0,
      questionsCorrect: 0,
      clearingRows: [],
      clearingCols: [],
    });
  },

  placeBlock: async (trayIndex, anchorRow, anchorCol) => {
    const state = get();
    if (state.phase !== 'playing') return;

    const shape = state.tray[trayIndex];
    if (!shape) return;

    if (!canPlace(state.board, shape.cells, anchorRow, anchorCol)) return;

    // Place the block
    const newBoard = placeShape(state.board, shape.cells, anchorRow, anchorCol, shape.colorIndex);
    const newTray = [...state.tray];
    newTray[trayIndex] = null;

    // Find and apply clears
    const { rows, cols } = findClears(newBoard);
    const linesCleared = rows.length + cols.length;
    let clearedBoard = newBoard;
    let scoreDelta = 0;
    let newCombo = state.combo;

    if (linesCleared > 0) {
      clearedBoard = applyClears(newBoard, rows, cols);
      newCombo = state.combo + 1;
      scoreDelta = calculateClearScore(linesCleared, newCombo);
    } else {
      newCombo = 0;
    }

    const newScore = state.score + scoreDelta;
    const newMaxCombo = Math.max(state.maxCombo, newCombo);
    const newBlocksPlaced = state.blocksPlaced + 1;
    const newRowsCleared = state.rowsCleared + rows.length;
    const newColsCleared = state.colsCleared + cols.length;

    // Difficulty progression within session
    let newDifficulty = state.currentDifficulty;
    const thresholds = DIFFICULTY_CONFIGS[state.startingDifficulty].scoreThresholds;
    if (newScore >= thresholds[1] && state.currentDifficulty < 3) {
      newDifficulty = 3;
    } else if (newScore >= thresholds[0] && state.currentDifficulty < 2) {
      newDifficulty = 2;
    }

    // Replenish tray if all placed
    const allPlaced = newTray.every(s => s === null);
    const finalTray = allPlaced ? getNextTray(newDifficulty) : newTray;
    const finalTrayPlaced = allPlaced ? [false, false, false] : state.trayPlaced.map((p, i) => i === trayIndex ? true : p);

    // Check game over using remaining shapes
    const remainingCells = finalTray
      .filter((s): s is ShapeDefinition => s !== null)
      .map(s => s.cells);

    const gameOver = !hasAnyValidPlacement(clearedBoard, remainingCells);

    // Update score accumulator for question trigger
    const newScoreForTrigger = state.scoreForTrigger + scoreDelta;
    const threshold = DIFFICULTY_CONFIGS[newDifficulty].questionScoreThreshold;

    set({
      board: clearedBoard,
      tray: finalTray,
      trayPlaced: finalTrayPlaced,
      score: newScore,
      combo: newCombo,
      maxCombo: newMaxCombo,
      blocksPlaced: newBlocksPlaced,
      rowsCleared: newRowsCleared,
      colsCleared: newColsCleared,
      currentDifficulty: newDifficulty,
      highScore: Math.max(state.highScore, newScore),
      clearingRows: rows,
      clearingCols: cols,
      phase: gameOver ? 'gameover' : state.phase,
      scoreForTrigger: newScoreForTrigger,
    });

    // Trigger question if threshold met and not already showing one
    if (!gameOver && !state.isQuestionPending && shouldTriggerQuestion(newScoreForTrigger, threshold)) {
      set({ isQuestionPending: true, scoreForTrigger: 0 });
      try {
        const db = await getDatabase();
        const questions = await getRandomQuestions(db, state.mode, newDifficulty, 1);
        if (questions.length > 0) {
          const q = questions[0];
          const activeQ: ActiveQuestion = {
            id: q.id,
            mode: q.mode,
            prompt: q.prompt,
            options: { a: q.option_a, b: q.option_b, c: q.option_c, d: q.option_d },
            correctOption: q.correct_option,
            explanation: q.explanation,
            timeLimit: DIFFICULTY_CONFIGS[newDifficulty].questionTimeLimitSec,
          };
          set({ activeQuestion: activeQ, phase: 'question', isQuestionPending: false });
        } else {
          set({ isQuestionPending: false });
        }
      } catch {
        set({ isQuestionPending: false });
      }
    }
  },

  answerQuestion: (option) => {
    const state = get();
    if (!state.activeQuestion) return;

    const correct = option === state.activeQuestion.correctOption;
    const config = DIFFICULTY_CONFIGS[state.currentDifficulty];
    const scoreDelta = correct
      ? config.correctAnswerBonus
      : -config.wrongAnswerPenalty;

    set({
      score: Math.max(0, state.score + scoreDelta),
      highScore: Math.max(state.highScore, Math.max(0, state.score + scoreDelta)),
      questionsAnswered: state.questionsAnswered + 1,
      questionsCorrect: state.questionsCorrect + (correct ? 1 : 0),
    });
  },

  timeoutQuestion: () => {
    const state = get();
    if (!state.activeQuestion) return;
    set({
      questionsAnswered: state.questionsAnswered + 1,
    });
  },

  pauseGame: () => {
    if (get().phase !== 'playing') return;
    set({ phase: 'paused', pauseStartTime: Date.now() });
  },

  resumeGame: () => {
    const state = get();
    if (state.phase !== 'paused') return;
    const pausedMs = Date.now() - state.pauseStartTime;
    set({ phase: 'playing', pauseAccum: state.pauseAccum + pausedMs });
  },

  endGame: () => {
    set({ phase: 'gameover' });
  },

  resetGame: () => {
    set({
      phase: 'idle',
      board: createEmptyBoard(),
      tray: [null, null, null],
      trayPlaced: [false, false, false],
      score: 0,
      combo: 0,
      maxCombo: 0,
      blocksPlaced: 0,
      rowsCleared: 0,
      colsCleared: 0,
      scoreForTrigger: 0,
      startTime: 0,
      pauseAccum: 0,
      activeQuestion: null,
      isQuestionPending: false,
      questionsAnswered: 0,
      questionsCorrect: 0,
      clearingRows: [],
      clearingCols: [],
    });
  },

  clearAnimationDone: () => {
    set({ clearingRows: [], clearingCols: [] });
  },
});
