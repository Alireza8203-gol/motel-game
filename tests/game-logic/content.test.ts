import { describe, expect, it } from "vitest";
import {
  getCampaignDays,
  getCustomerById,
  getRoomById,
  getScenarioById,
  getScenarios,
} from "@/services/content/contentService";

const DAY_MS = 24 * 60 * 60 * 1000;

describe("scenario data", () => {
  for (const scenario of getScenarios()) {
    describe(scenario.id, () => {
      it("has an existing customer", () => {
        expect(getCustomerById(scenario.customerId)).toBeDefined();
      });

      it("has reservations for rooms that exist", () => {
        for (const r of scenario.reservations) {
          expect(getRoomById(r.roomId), r.id).toBeDefined();
        }
      });

      it("has dialogue choices", () => {
        expect(scenario.dialogue.length).toBeGreaterThan(0);
      });

      it("only lists rooms that exist", () => {
        for (const id of scenario.roomIds) {
          expect(getRoomById(id), id).toBeDefined();
        }
      });

      it("has expected outcomes with real rooms", () => {
        expect(scenario.expectedOutcomes.length).toBeGreaterThan(0);
        for (const outcome of scenario.expectedOutcomes) {
          for (const id of outcome.roomIds ?? []) {
            expect(getRoomById(id), id).toBeDefined();
          }
        }
      });

      it("has dates that match the number of nights", () => {
        const { checkIn, checkOut, numberOfNights } = scenario.request;
        const nights = (Date.parse(checkOut) - Date.parse(checkIn)) / DAY_MS;
        expect(nights).toBe(numberOfNights);
      });

      it("has three hints from small clue to explicit", () => {
        expect(scenario.hints).toHaveLength(3);
      });
    });
  }
});

describe("campaign data", () => {
  it("only references scenarios that exist", () => {
    for (const day of getCampaignDays()) {
      for (const id of day.scenarioIds) {
        expect(getScenarioById(id), id).toBeDefined();
      }
    }
  });
});
