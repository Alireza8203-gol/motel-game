import { describe, expect, it } from "vitest";
import { wasFirstTry } from "@/features/campaign/outcomes";
import {
  checkRequestForm,
  createEmptyForm,
  type RequestFormValues,
} from "@/features/customer/formRules";
import { buildScriptValues } from "@/features/customer/scriptValues";
import { buildRequestExpectation } from "@/features/receptionist/requestExpectation";
import { receptionistScripts } from "@/data/customer-mode/scripts";
import {
  getScenarioById,
  getScenarios,
} from "@/services/content/contentService";
import { recognizer } from "@/services/language/recognizer";
import type { Scenario } from "@/types/content";
import type { ScriptStep } from "@/types/customerMode";

const PLACEHOLDER = /\{(\w+)\}/g;

function textsOf(step: ScriptStep): string[] {
  const texts = [step.receptionist.en, step.receptionist.fa ?? ""];
  if (step.kind === "choice") {
    for (const o of step.options) {
      texts.push(
        o.text.en,
        o.text.fa ?? "",
        o.feedback?.en ?? "",
        o.feedback?.fa ?? "",
      );
    }
  }
  return texts;
}

function correctFormFor(s: Scenario): RequestFormValues {
  return {
    guestCount: s.request.guestCount,
    checkIn: s.request.checkIn,
    numberOfNights: s.request.numberOfNights,
    preferredRoomType: s.request.preferredRoomType,
    requiredFacilities: [...s.request.requiredFacilities].reverse(), // order must not matter
    budgetPerNight: s.request.budgetPerNight,
  };
}

describe("checkRequestForm", () => {
  const request = getScenarioById("straightforward-01")!.request;

  it("accepts a correct form", () => {
    const check = checkRequestForm(
      correctFormFor(getScenarioById("straightforward-01")!),
      request,
    );
    expect(check).toEqual({ missing: [], wrong: [] });
  });

  it("reports what is missing", () => {
    const check = checkRequestForm(createEmptyForm(), request);
    expect(check.missing).toEqual(["check-in date", "room type"]);
  });

  it("reports what is wrong", () => {
    const form = {
      ...correctFormFor(getScenarioById("straightforward-01")!),
      numberOfNights: 5,
    };
    expect(checkRequestForm(form, request).wrong).toEqual(["nights"]);
  });
});

describe("customer mode content", () => {
  it("every script choice has exactly one correct option", () => {
    for (const steps of Object.values(receptionistScripts)) {
      for (const step of steps) {
        if (step.kind === "choice") {
          expect(step.options.filter((o) => o.correct)).toHaveLength(1);
        }
      }
    }
  });

  for (const s of getScenarios()) {
    describe(s.id, () => {
      const script = receptionistScripts[s.pattern];

      it("has trip notes", () => {
        expect(s.guestBrief.en.length).toBeGreaterThan(0);
      });

      it("has a form that passes when copied from the request", () => {
        const check = checkRequestForm(correctFormFor(s), s.request);
        expect(check).toEqual({ missing: [], wrong: [] });
      });

      it("has a value for every placeholder the script uses", () => {
        const values = buildScriptValues(s);
        for (const step of script) {
          for (const text of textsOf(step)) {
            for (const match of text.matchAll(PLACEHOLDER)) {
              const key = match[1] ?? "";
              expect(values[key], `${s.id}: {${key}}`).toBeTruthy();
            }
          }
        }
      });

      it("has typed steps that can be answered", () => {
        for (const step of script) {
          if (step.kind !== "typed") continue;
          const expectation = buildRequestExpectation(s.request, step.topics);
          expect(expectation.requirements.length).toBeGreaterThan(0);
          expect(
            recognizer.recognize(expectation.example, expectation).status,
          ).toBe("complete");
        }
      });
    });
  }
});

describe("wasFirstTry", () => {
  it("works for receptionist outcomes", () => {
    const base = { scenarioId: "x", askedChoiceIds: [], typedInputs: [] };
    expect(wasFirstTry({ ...base, decisionAttempts: 1 })).toBe(true);
    expect(wasFirstTry({ ...base, decisionAttempts: 2 })).toBe(false);
  });

  it("works for customer outcomes", () => {
    const base = { scenarioId: "x", typedInputs: [] };
    expect(wasFirstTry({ ...base, formChecks: 1, stepMistakes: 0 })).toBe(true);
    expect(wasFirstTry({ ...base, formChecks: 1, stepMistakes: 1 })).toBe(
      false,
    );
    expect(wasFirstTry({ ...base, formChecks: 2, stepMistakes: 0 })).toBe(
      false,
    );
  });
});
