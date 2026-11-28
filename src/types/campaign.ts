import type { Mode } from "@/stores/gameSetup";
import type { AnswerAttempt } from "@/types/language";

// Receptionist Mode: what happened with one customer
export interface CaseOutcome {
  scenarioId: string;
  decisionAttempts: number; // 1 = right the first time
  askedChoiceIds: string[];
  typedInputs: AnswerAttempt[];
  hintsUsed?: number;
}

// Customer Mode: what happened in one conversation
export interface CustomerOutcome {
  scenarioId: string;
  formChecks: number; // 1 = the form was right the first time
  stepMistakes: number; // wrong choices + typed answers that were not complete
  typedInputs: AnswerAttempt[];
  hintsUsed?: number;
}

export type AnyOutcome = CaseOutcome | CustomerOutcome;

export interface CampaignCheckpoint {
  nextDayIndex: number;
  mode: Mode;
  outcomes: AnyOutcome[];
}
