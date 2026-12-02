import { describe, expect, it } from "vitest";
import {
  exampleAfterAttempts,
  feedbackDetail,
} from "@/features/difficulty/difficultyRules";

describe("feedbackDetail", () => {
  it("explains less on harder levels", () => {
    expect(feedbackDetail("easy")).toBe("full");
    expect(feedbackDetail("normal")).toBe("general");
    expect(feedbackDetail("hard")).toBe("minimal");
  });
});

describe("exampleAfterAttempts", () => {
  it("shows the example later on harder levels", () => {
    expect(exampleAfterAttempts("easy")).toBe(2);
    expect(exampleAfterAttempts("normal")).toBe(3);
    expect(exampleAfterAttempts("hard")).toBe(5);
  });
});
