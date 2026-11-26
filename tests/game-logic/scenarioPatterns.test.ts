import { describe, expect, it } from "vitest";
import { expectedDecisionFor } from "@/features/booking/bookingRules";
import {
  getCampaignDays,
  getRoomById,
  getScenarioById,
  getScenarios,
} from "@/services/content/contentService";
import type { Decision, Room, ScenarioPattern } from "@/types/content";

const PATTERN_DECISION: Record<ScenarioPattern, Decision> = {
  straightforward: "approve",
  unavailable_room: "alternative",
  information_mismatch: "clarify",
  no_suitable_option: "reject",
};

describe("scenario patterns", () => {
  for (const s of getScenarios()) {
    describe(s.id, () => {
      const outcome = s.expectedOutcomes[0];

      it("has the decision its pattern calls for", () => {
        expect(outcome.decision).toBe(PATTERN_DECISION[s.pattern]);
      });

      if (s.pattern === "information_mismatch") {
        it("has a confirmation that really disagrees with the form", () => {
          const c = s.confirmation;
          expect(c).toBeDefined();
          const differs =
            c!.guestCount !== s.request.guestCount ||
            c!.checkIn !== s.request.checkIn ||
            c!.checkOut !== s.request.checkOut;
          expect(differs).toBe(true);
        });
      } else {
        it("has an expected outcome that follows the booking rules", () => {
          const rooms = s.roomIds.map((id) => getRoomById(id)!) as Room[];
          const derived = expectedDecisionFor(s.request, rooms, s.reservations);
          expect(outcome.decision).toBe(derived.decision);
          expect([...(outcome.roomIds ?? [])].sort()).toEqual(
            [...(derived.roomIds ?? [])].sort(),
          );
        });
      }
    });
  }
});

describe("campaign", () => {
  it("uses all four patterns", () => {
    const patterns = new Set(
      getCampaignDays().flatMap((d) =>
        d.scenarioIds.map((id) => getScenarioById(id)!.pattern),
      ),
    );
    expect(patterns.size).toBe(4);
  });

  it("numbers days in order", () => {
    expect(getCampaignDays().map((d) => d.dayNumber)).toEqual([1, 2, 3]);
  });
});
