import { describe, expect, it } from "vitest";
import { evaluateDecision } from "@/features/receptionist/evaluateDecision";
import { getScenarioById } from "@/services/content/contentService";

const scenario = getScenarioById("straightforward-01")!;

describe("evaluateDecision", () => {
  it("accepts approving room 102", () => {
    expect(evaluateDecision(scenario, "approve", "room-102").correct).toBe(
      true,
    );
  });

  it("rejects approving a room that is too small", () => {
    expect(evaluateDecision(scenario, "approve", "room-101").correct).toBe(
      false,
    );
  });

  it("rejects approving without choosing a room", () => {
    expect(evaluateDecision(scenario, "approve").correct).toBe(false);
  });

  it("rejects a wrong decision type", () => {
    expect(evaluateDecision(scenario, "reject").correct).toBe(false);
  });
});
