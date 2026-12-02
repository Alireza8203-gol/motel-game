import type { Mode } from "@/stores/gameSetup";
import type { AnswerAttempt } from "@/types/language";
import type { ScrambleResult } from "@/types/customerMode";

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
  formChecks: number;
  stepMistakes: number;
  typedInputs: AnswerAttempt[];
  hintsUsed?: number;
  scrambles?: ScrambleResult[]; // new
}

export type AnyOutcome = CaseOutcome | CustomerOutcome;

export interface CampaignCheckpoint {
  nextDayIndex: number;
  mode: Mode;
  outcomes: AnyOutcome[];
}
