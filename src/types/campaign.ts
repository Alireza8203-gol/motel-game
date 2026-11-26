import type { AnswerAttempt } from "@/types/language";

// What happened with one customer (used by the end-of-shift report later)
export interface CaseOutcome {
  scenarioId: string;
  decisionAttempts: number; // 1 = right the first time
  askedChoiceIds: string[];
  typedInputs: AnswerAttempt[];
}

export interface CampaignCheckpoint {
  nextDayIndex: number; // the day to start when the player continues
  outcomes: CaseOutcome[];
}
