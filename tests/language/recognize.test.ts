import { describe, expect, it } from "vitest";
import { createRecognizer, recognizer } from "@/services/language/recognizer";
import type { Expectation } from "@/types/language";

const expectation: Expectation = {
  example: "2 guests, 2 nights, private bathroom",
  requirements: [
    {
      label: "number of guests",
      anyOf: ["person.guest", "person.adult", "person.child"],
      quantity: 2,
    },
    { label: "number of nights", anyOf: ["time.night"], quantity: 2 },
    { label: "private bathroom", anyOf: ["facility.private_bathroom"] },
  ],
};

const status = (text: string) => recognizer.recognize(text, expectation).status;

describe("recognize", () => {
  it("accepts number words", () => {
    expect(status("Two guests, two nights, private bathroom")).toBe("complete");
  });

  it("accepts digits, plurals, synonyms, and extra words", () => {
    expect(status("2 Guests for 2 nights with an own bathroom!")).toBe(
      "complete",
    );
  });

  it("adds up mixed guest types", () => {
    expect(status("One adult and one child, 2 nights, en-suite bathroom")).toBe(
      "complete",
    );
  });

  it("reports what is missing", () => {
    const result = recognizer.recognize("private bathroom", expectation);
    expect(result.status).toBe("incomplete");
    expect(result.missing.map((m) => m.label)).toEqual([
      "number of guests",
      "number of nights",
    ]);
  });

  it("treats a number without a noun as missing", () => {
    expect(status("2 guests, nights, private bathroom")).toBe("incomplete");
  });

  it("detects a wrong number", () => {
    const result = recognizer.recognize(
      "2 guests, 3 nights, private bathroom",
      expectation,
    );
    expect(result.status).toBe("contradictory");
    expect(result.contradictions.map((c) => c.label)).toEqual([
      "number of nights",
    ]);
  });

  it("does not accept negated answers", () => {
    expect(status("I do not need a private bathroom")).toBe("ambiguous");
  });

  it("does not guess at misspellings", () => {
    expect(status("privte bathrom")).toBe("unsupported");
  });

  it("rejects unrelated text", () => {
    expect(status("banana potato")).toBe("unsupported");
  });

  it("detects a different room type", () => {
    const wantsDouble: Expectation = {
      example: "double room",
      requirements: [{ label: "room type", anyOf: ["room_type.double"] }],
    };
    expect(recognizer.recognize("a single room", wantsDouble).status).toBe(
      "contradictory",
    );
    expect(recognizer.recognize("a double room", wantsDouble).status).toBe(
      "complete",
    );
  });
});

describe("findMatches", () => {
  it("prefers the longest phrase", () => {
    const ids = recognizer.findMatches("king-size bed").map((m) => m.conceptId);
    expect(ids).toEqual(["bed.king_size"]);
  });
});

describe("createRecognizer", () => {
  it("refuses a word that belongs to two concepts", () => {
    expect(() =>
      createRecognizer([
        { id: "a.one", label: "one", category: "facility", terms: ["pool"] },
        { id: "a.two", label: "two", category: "facility", terms: ["pool"] },
      ]),
    ).toThrow();
  });
});
