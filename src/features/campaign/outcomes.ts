import type { AnyOutcome } from "@/types/campaign";

export function wasFirstTry(outcome: AnyOutcome): boolean {
  if ("decisionAttempts" in outcome) return outcome.decisionAttempts === 1;
  return outcome.formChecks === 1 && outcome.stepMistakes === 0;
}
