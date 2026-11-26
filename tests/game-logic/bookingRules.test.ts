import { describe, expect, it } from "vitest";
import {
  calculateTotal,
  checkRoom,
  datesOverlap,
  findSuitableRooms,
} from "@/features/booking/bookingRules";
import {
  getRoomById,
  getScenarioById,
} from "@/services/content/contentService";
import type { Room } from "@/types/content";

const scenario = getScenarioById("straightforward-01")!;
const { request, reservations } = scenario;
const room = (id: string): Room => getRoomById(id)!;
const roomsOf = (ids: string[]) => ids.map(room);

describe("datesOverlap", () => {
  it("detects overlapping stays", () => {
    expect(
      datesOverlap("2026-03-10", "2026-03-12", "2026-03-11", "2026-03-14"),
    ).toBe(true);
  });

  it("allows check-in on the day another guest checks out", () => {
    expect(
      datesOverlap("2026-03-08", "2026-03-10", "2026-03-05", "2026-03-08"),
    ).toBe(false);
  });
});

describe("checkRoom", () => {
  it("accepts a valid booking", () => {
    expect(checkRoom(room("room-102"), request, reservations)).toEqual({
      suitable: true,
      reasons: [],
    });
  });

  it("rejects a room booked on those dates", () => {
    expect(
      checkRoom(room("room-103"), request, reservations).reasons,
    ).toContain("already_booked");
  });

  it("rejects a room that is too small", () => {
    expect(
      checkRoom(room("room-101"), request, reservations).reasons,
    ).toContain("too_small");
  });

  it("rejects an out-of-service room", () => {
    expect(
      checkRoom(room("room-202"), request, reservations).reasons,
    ).toContain("out_of_service");
  });

  it("rejects a room over budget", () => {
    expect(checkRoom(room("room-201"), request, reservations).reasons).toEqual([
      "over_budget",
    ]);
  });

  it("rejects a room missing a facility", () => {
    const wantsBreakfast = {
      ...request,
      requiredFacilities: ["breakfast" as const],
    };
    expect(
      checkRoom(room("room-102"), wantsBreakfast, reservations).reasons,
    ).toContain("missing_facility");
  });
});

describe("findSuitableRooms", () => {
  it("finds only room 102", () => {
    const found = findSuitableRooms(
      roomsOf(scenario.roomIds),
      request,
      reservations,
    );
    expect(found.map((r) => r.id)).toEqual(["room-102"]);
  });

  it("returns nothing when no room fits", () => {
    const tiny = { ...request, budgetPerNight: 30 };
    expect(
      findSuitableRooms(roomsOf(scenario.roomIds), tiny, reservations),
    ).toEqual([]);
  });
});

describe("calculateTotal", () => {
  it("multiplies price by nights", () => {
    expect(calculateTotal(room("room-102"), 2)).toBe(120);
  });
});

// describe("scenario data matches the booking rules", () => {
//   for (const s of getScenarios().filter(
//     (s) => s.pattern === "straightforward",
//   )) {
//     it(`${s.id}: approved rooms are exactly the suitable rooms`, () => {
//       const suitable = findSuitableRooms(
//         roomsOf(s.roomIds),
//         s.request,
//         s.reservations,
//       )
//         .map((r) => r.id)
//         .sort();
//       const expected = s.expectedOutcomes
//         .find((o) => o.decision === "approve")
//         ?.roomIds?.slice()
//         .sort();
//       expect(suitable).toEqual(expected);
//     });
//   }
// });
