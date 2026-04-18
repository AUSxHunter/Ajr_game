export type SeedQuestion = {
  mode: 'math' | 'islamic';
  difficulty: 1 | 2 | 3;
  prompt: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: 'a' | 'b' | 'c' | 'd';
  explanation: string;
};

export const mathQuestions: SeedQuestion[] = [
  // ── Difficulty 1 (Easy) ───────────────────────────────────────────────────
  {
    mode: 'math', difficulty: 1,
    prompt: 'What is 7 × 8?',
    option_a: '54', option_b: '56', option_c: '58', option_d: '64',
    correct_option: 'b',
    explanation: '7 × 8 = 56',
  },
  {
    mode: 'math', difficulty: 1,
    prompt: 'What is 144 ÷ 12?',
    option_a: '10', option_b: '11', option_c: '12', option_d: '13',
    correct_option: 'c',
    explanation: '144 ÷ 12 = 12',
  },
  {
    mode: 'math', difficulty: 1,
    prompt: 'What is 15% of 200?',
    option_a: '25', option_b: '30', option_c: '35', option_d: '40',
    correct_option: 'b',
    explanation: '15% × 200 = 30',
  },
  {
    mode: 'math', difficulty: 1,
    prompt: 'What is the square root of 81?',
    option_a: '7', option_b: '8', option_c: '9', option_d: '10',
    correct_option: 'c',
    explanation: '√81 = 9',
  },
  {
    mode: 'math', difficulty: 1,
    prompt: 'What is 3³?',
    option_a: '9', option_b: '18', option_c: '27', option_d: '36',
    correct_option: 'c',
    explanation: '3³ = 3 × 3 × 3 = 27',
  },
  {
    mode: 'math', difficulty: 1,
    prompt: 'A triangle has angles 60° and 80°. What is the third angle?',
    option_a: '30°', option_b: '40°', option_c: '50°', option_d: '60°',
    correct_option: 'b',
    explanation: 'Angles in a triangle sum to 180°. 180 − 60 − 80 = 40°',
  },
  {
    mode: 'math', difficulty: 1,
    prompt: 'What is ¼ + ½?',
    option_a: '¼', option_b: '½', option_c: '¾', option_d: '1',
    correct_option: 'c',
    explanation: '¼ + 2/4 = 3/4',
  },
  {
    mode: 'math', difficulty: 1,
    prompt: 'What is 20% of 150?',
    option_a: '25', option_b: '30', option_c: '35', option_d: '40',
    correct_option: 'b',
    explanation: '20% × 150 = 30',
  },
  {
    mode: 'math', difficulty: 1,
    prompt: 'What is the area of a rectangle with sides 5 and 8?',
    option_a: '26', option_b: '36', option_c: '40', option_d: '45',
    correct_option: 'c',
    explanation: 'Area = 5 × 8 = 40',
  },
  {
    mode: 'math', difficulty: 1,
    prompt: 'What is 2⁵?',
    option_a: '16', option_b: '32', option_c: '64', option_d: '128',
    correct_option: 'b',
    explanation: '2⁵ = 2 × 2 × 2 × 2 × 2 = 32',
  },

  // ── Difficulty 2 (Medium) ─────────────────────────────────────────────────
  {
    mode: 'math', difficulty: 2,
    prompt: 'Solve: 3x + 7 = 22. What is x?',
    option_a: '3', option_b: '4', option_c: '5', option_d: '6',
    correct_option: 'c',
    explanation: '3x = 15, so x = 5',
  },
  {
    mode: 'math', difficulty: 2,
    prompt: 'What is the LCM of 12 and 18?',
    option_a: '24', option_b: '36', option_c: '48', option_d: '72',
    correct_option: 'b',
    explanation: 'LCM(12, 18) = 36',
  },
  {
    mode: 'math', difficulty: 2,
    prompt: 'A car travels 180 km in 3 hours. What is its speed?',
    option_a: '50 km/h', option_b: '60 km/h', option_c: '70 km/h', option_d: '80 km/h',
    correct_option: 'b',
    explanation: 'Speed = 180 ÷ 3 = 60 km/h',
  },
  {
    mode: 'math', difficulty: 2,
    prompt: 'What is 0.6 as a fraction in lowest terms?',
    option_a: '1/5', option_b: '2/5', option_c: '3/5', option_d: '4/5',
    correct_option: 'c',
    explanation: '0.6 = 6/10 = 3/5',
  },
  {
    mode: 'math', difficulty: 2,
    prompt: 'Solve: 2(x − 3) = 10. What is x?',
    option_a: '5', option_b: '6', option_c: '7', option_d: '8',
    correct_option: 'd',
    explanation: '2x − 6 = 10, so 2x = 16, x = 8',
  },
  {
    mode: 'math', difficulty: 2,
    prompt: 'What is the HCF of 48 and 36?',
    option_a: '6', option_b: '9', option_c: '12', option_d: '18',
    correct_option: 'c',
    explanation: 'HCF(48, 36) = 12',
  },
  {
    mode: 'math', difficulty: 2,
    prompt: 'A square has an area of 64 cm². What is its perimeter?',
    option_a: '24 cm', option_b: '28 cm', option_c: '32 cm', option_d: '36 cm',
    correct_option: 'c',
    explanation: 'Side = √64 = 8 cm. Perimeter = 4 × 8 = 32 cm',
  },
  {
    mode: 'math', difficulty: 2,
    prompt: 'What is 3/8 as a decimal?',
    option_a: '0.275', option_b: '0.325', option_c: '0.375', option_d: '0.425',
    correct_option: 'c',
    explanation: '3 ÷ 8 = 0.375',
  },
  {
    mode: 'math', difficulty: 2,
    prompt: 'A train travels at 90 km/h. How far does it go in 2.5 hours?',
    option_a: '200 km', option_b: '215 km', option_c: '225 km', option_d: '235 km',
    correct_option: 'c',
    explanation: '90 × 2.5 = 225 km',
  },
  {
    mode: 'math', difficulty: 2,
    prompt: 'What is the next number in the sequence: 2, 4, 8, 16, ?',
    option_a: '24', option_b: '30', option_c: '32', option_d: '36',
    correct_option: 'c',
    explanation: 'Each term doubles. 16 × 2 = 32',
  },

  // ── Difficulty 3 (Hard) ───────────────────────────────────────────────────
  {
    mode: 'math', difficulty: 3,
    prompt: 'What is the sum of interior angles of a hexagon?',
    option_a: '540°', option_b: '600°', option_c: '720°', option_d: '900°',
    correct_option: 'c',
    explanation: '(n − 2) × 180 = (6 − 2) × 180 = 720°',
  },
  {
    mode: 'math', difficulty: 3,
    prompt: 'Simplify: (x² − 9) / (x − 3)',
    option_a: 'x − 3', option_b: 'x + 3', option_c: 'x² + 3', option_d: 'x + 9',
    correct_option: 'b',
    explanation: 'Factor: (x−3)(x+3)/(x−3) = x + 3',
  },
  {
    mode: 'math', difficulty: 3,
    prompt: 'What is log₂(64)?',
    option_a: '4', option_b: '5', option_c: '6', option_d: '7',
    correct_option: 'c',
    explanation: '2⁶ = 64, so log₂(64) = 6',
  },
  {
    mode: 'math', difficulty: 3,
    prompt: 'If f(x) = 2x² − 3x + 1, what is f(3)?',
    option_a: '10', option_b: '12', option_c: '14', option_d: '16',
    correct_option: 'a',
    explanation: '2(9) − 3(3) + 1 = 18 − 9 + 1 = 10',
  },
  {
    mode: 'math', difficulty: 3,
    prompt: 'What is the probability of rolling a prime number on a standard die?',
    option_a: '1/3', option_b: '1/2', option_c: '2/3', option_d: '5/6',
    correct_option: 'b',
    explanation: 'Primes on a d6: {2, 3, 5} = 3 out of 6 = 1/2',
  },
  {
    mode: 'math', difficulty: 3,
    prompt: 'Solve: x² − 5x + 6 = 0. What are the values of x?',
    option_a: 'x = 2, 3', option_b: 'x = 1, 6', option_c: 'x = −2, −3', option_d: 'x = 2, −3',
    correct_option: 'a',
    explanation: '(x−2)(x−3) = 0, so x = 2 or x = 3',
  },
  {
    mode: 'math', difficulty: 3,
    prompt: 'What is the volume of a cube with side length 4 cm?',
    option_a: '48 cm³', option_b: '56 cm³', option_c: '64 cm³', option_d: '72 cm³',
    correct_option: 'c',
    explanation: '4³ = 64 cm³',
  },
  {
    mode: 'math', difficulty: 3,
    prompt: 'If tan(θ) = 1, what is θ in degrees?',
    option_a: '30°', option_b: '45°', option_c: '60°', option_d: '90°',
    correct_option: 'b',
    explanation: 'tan(45°) = 1',
  },
  {
    mode: 'math', difficulty: 3,
    prompt: 'What is 5! (5 factorial)?',
    option_a: '60', option_b: '100', option_c: '120', option_d: '240',
    correct_option: 'c',
    explanation: '5! = 5 × 4 × 3 × 2 × 1 = 120',
  },
  {
    mode: 'math', difficulty: 3,
    prompt: 'What is the arithmetic mean of 4, 8, 12, 16, 20?',
    option_a: '10', option_b: '11', option_c: '12', option_d: '13',
    correct_option: 'c',
    explanation: '(4 + 8 + 12 + 16 + 20) / 5 = 60 / 5 = 12',
  },
];
