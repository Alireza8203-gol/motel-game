import { describe, expect, it } from "vitest";
import { tokenize } from "@/services/language/normalize";

describe("tokenize", () => {
  it("lowercases, strips punctuation, and singularizes", () => {
    expect(tokenize("Two ADULTS!")).toEqual(["2", "adult"]);
  });

  it("splits hyphens", () => {
    expect(tokenize("king-size bed")).toEqual(["king", "size", "bed"]);
  });

  it("removes apostrophes", () => {
    expect(tokenize("I don't need")).toEqual(["i", "dont", "need"]);
  });

  it("handles dollar signs", () => {
    expect(tokenize("$80 per night")).toEqual(["80", "dollar", "per", "night"]);
  });

  it("combines tens and units", () => {
    expect(tokenize("twenty five dollars")).toEqual(["25", "dollar"]);
  });

  it("handles irregular plurals", () => {
    expect(tokenize("children")).toEqual(["child"]);
  });
});
