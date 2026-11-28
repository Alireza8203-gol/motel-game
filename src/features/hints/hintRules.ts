import type { Difficulty } from "@/types/content";

const limits: Record<Difficulty, number> = { easy: 3, normal: 2, hard: 1 };

export function hintLimit(difficulty: Difficulty): number {
  return limits[difficulty];
}

// How many hints the player can actually reveal for one case
export function hintsAvailable(total: number, limit: number): number {
  return Math.min(total, limit);
}
