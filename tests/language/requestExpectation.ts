import { describe, expect, it } from "vitest";
import { buildRequestExpectation } from "@/features/receptionist/requestExpectation";
import { getScenarios } from "@/services/content/contentService";
import { recognizer } from "@/services/language/recognizer";

describe("buildRequestExpectation", () => {
  for (const scenario of getScenarios()) {
    describe(scenario.id, () => {
      const expectation = buildRequestExpectation(scenario.request, [
        "guests",
        "nights",
        "facilities",
        "budget",
      ]);

      it("only uses concepts that exist in the dictionary", () => {
        for (const req of expectation.requirements) {
          for (const id of req.anyOf) {
            expect(recognizer.hasConcept(id), id).toBe(true);
          }
        }
      });

      it("accepts its own example answer", () => {
        expect(
          recognizer.recognize(expectation.example, expectation).status,
        ).toBe("complete");
      });
    });
  }
});
