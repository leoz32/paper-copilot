export function computeOverallScore(scores: {
  novelty: number;
  journalFit: number;
  twoWeekFeasibility: number;
}) {
  return Math.round((scores.novelty + scores.journalFit + scores.twoWeekFeasibility) / 3);
}
