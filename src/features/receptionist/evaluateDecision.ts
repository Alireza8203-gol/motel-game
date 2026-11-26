import type { Decision, Scenario } from "@/types/content";

export function evaluateDecision(
  scenario: Scenario,
  decision: Decision,
  roomId?: string,
): { correct: boolean } {
  const match = scenario.expectedOutcomes.find((o) => o.decision === decision);
  if (!match) return { correct: false };
  if (!match.roomIds) return { correct: true };
  return { correct: roomId !== undefined && match.roomIds.includes(roomId) };
}
