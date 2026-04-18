export type DifficultyLevel = 1 | 2 | 3;

export type DifficultyConfig = {
  level: DifficultyLevel;
  label: string;
  // score accumulated from clears needed to fire a question
  questionScoreThreshold: number;
  // time limit per question in seconds
  questionTimeLimitSec: number;
  // score bonus for correct answer
  correctAnswerBonus: number;
  // score penalty for wrong answer (applied as negative delta)
  wrongAnswerPenalty: number;
  // max shape size allowed at this difficulty level
  maxShapeSize: number;
  // run score thresholds to auto-bump difficulty within a session
  // [score to enter medium, score to enter hard]
  scoreThresholds: [number, number];
};

export const DIFFICULTY_CONFIGS: Record<DifficultyLevel, DifficultyConfig> = {
  1: {
    level: 1,
    label: 'Easy',
    questionScoreThreshold: 80,
    questionTimeLimitSec: 20,
    correctAnswerBonus: 25,
    wrongAnswerPenalty: 0,
    maxShapeSize: 4,
    scoreThresholds: [250, 600],
  },
  2: {
    level: 2,
    label: 'Medium',
    questionScoreThreshold: 60,
    questionTimeLimitSec: 15,
    correctAnswerBonus: 20,
    wrongAnswerPenalty: 10,
    maxShapeSize: 5,
    scoreThresholds: [250, 600],
  },
  3: {
    level: 3,
    label: 'Hard',
    questionScoreThreshold: 40,
    questionTimeLimitSec: 10,
    correctAnswerBonus: 15,
    wrongAnswerPenalty: 20,
    maxShapeSize: 9,
    scoreThresholds: [250, 600],
  },
};
