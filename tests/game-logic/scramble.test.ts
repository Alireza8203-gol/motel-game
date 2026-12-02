import { describe, expect, it } from "vitest";
import { priceQuestion } from "@/data/customer-mode/scrambles";
import { isAcceptedOrder, joinTokens } from "@/features/language/scramble";

describe("joinTokens", () => {
  it("attaches punctuation to the previous word", () => {
    expect(joinTokens(["How", "much", "is", "it", "per night", "?"])).toBe(
      "How much is it per night?",
    );
  });
});

describe("isAcceptedOrder", () => {
  const accepted = [["Is", "breakfast", "included", "?"]];

  it("accepts the right order", () => {
    expect(
      isAcceptedOrder(["Is", "breakfast", "included", "?"], accepted),
    ).toBe(true);
  });
  it("rejects a wrong order", () => {
    expect(
      isAcceptedOrder(["Breakfast", "is", "included", "?"], accepted),
    ).toBe(false);
  });
  it("rejects a shorter answer", () => {
    expect(isAcceptedOrder(["Is", "breakfast"], accepted)).toBe(false);
  });
});

describe("priceQuestion data", () => {
  const sorted = (words: string[]) => [...words].sort();

  it("uses exactly the same words in every accepted order", () => {
    for (const order of priceQuestion.acceptedOrders) {
      expect(sorted(order)).toEqual(sorted(priceQuestion.tokens));
    }
  });
  it("is shown scrambled, not already solved", () => {
    expect(
      isAcceptedOrder(priceQuestion.tokens, priceQuestion.acceptedOrders),
    ).toBe(false);
  });
  it("matches its target sentence", () => {
    const first = priceQuestion.acceptedOrders[0] ?? [];
    expect(joinTokens(first)).toBe(priceQuestion.targetSentence);
  });
});
