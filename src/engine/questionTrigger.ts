export function shouldTriggerQuestion(
  scoreForTrigger: number,
  threshold: number
): boolean {
  return scoreForTrigger >= threshold;
}

export function resetTrigger(threshold: number): number {
  return 0; // reset accumulator
}
