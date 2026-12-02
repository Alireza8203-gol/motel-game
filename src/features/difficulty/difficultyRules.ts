import type { Difficulty } from "@/types/content";

// How much the game explains after a wrong answer
export type FeedbackDetail = "full" | "general" | "minimal";

const detailByDifficulty: Record<Difficulty, FeedbackDetail> = {
  easy: "full",
  normal: "general",
  hard: "minimal",
};

// Failed typed tries before the example sentence appears
const exampleAfter: Record<Difficulty, number> = {
  easy: 2,
  normal: 3,
  hard: 5,
};

export function feedbackDetail(difficulty: Difficulty): FeedbackDetail {
  return detailByDifficulty[difficulty];
}

export function exampleAfterAttempts(difficulty: Difficulty): number {
  return exampleAfter[difficulty];
}
