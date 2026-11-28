import { describe, expect, it } from "vitest";
import { hintLimit, hintsAvailable } from "@/features/hints/hintRules";

describe("hintLimit", () => {
  it("gives fewer hints on harder levels", () => {
    expect(hintLimit("easy")).toBe(3);
    expect(hintLimit("normal")).toBe(2);
    expect(hintLimit("hard")).toBe(1);
  });
});

describe("hintsAvailable", () => {
  it("is capped by the limit", () => {
    expect(hintsAvailable(3, 2)).toBe(2);
  });
  it("is capped by how many hints the case has", () => {
    expect(hintsAvailable(1, 3)).toBe(1);
    expect(hintsAvailable(0, 3)).toBe(0);
  });
});
