import type {
  AccommodationRequest,
  ExpectedOutcome,
  Reservation,
  Room,
} from "@/types/content";

export type RejectionReason =
  | "out_of_service"
  | "already_booked"
  | "too_small"
  | "missing_facility"
  | "over_budget";

export interface Suitability {
  suitable: boolean;
  reasons: RejectionReason[];
}

export const rejectionMessages: Record<RejectionReason, string> = {
  out_of_service: "That room is out of service.",
  already_booked: "That room is already booked on those dates.",
  too_small: "That room is too small for the guests.",
  missing_facility: "That room is missing something the guest needs.",
  over_budget: "That room costs more than the guest's budget.",
};

// ISO dates (YYYY-MM-DD) compare correctly as plain strings.
// Check-in on the day another guest checks out is allowed.
export function datesOverlap(
  aIn: string,
  aOut: string,
  bIn: string,
  bOut: string,
): boolean {
  return aIn < bOut && bIn < aOut;
}

export function checkRoom(
  room: Room,
  request: AccommodationRequest,
  reservations: Reservation[],
): Suitability {
  const reasons: RejectionReason[] = [];

  if (room.status === "out_of_service") {
    reasons.push("out_of_service");
  } else if (
    reservations.some(
      (r) =>
        r.roomId === room.id &&
        datesOverlap(r.checkIn, r.checkOut, request.checkIn, request.checkOut),
    )
  ) {
    reasons.push("already_booked");
  }

  if (room.capacity < request.guestCount) reasons.push("too_small");
  if (request.requiredFacilities.some((f) => !room.facilities.includes(f))) {
    reasons.push("missing_facility");
  }
  if (room.pricePerNight > request.budgetPerNight) reasons.push("over_budget");

  return { suitable: reasons.length === 0, reasons };
}

export function findSuitableRooms(
  rooms: Room[],
  request: AccommodationRequest,
  reservations: Reservation[],
): Room[] {
  return rooms.filter(
    (room) => checkRoom(room, request, reservations).suitable,
  );
}

export function calculateTotal(room: Room, nights: number): number {
  return room.pricePerNight * nights;
}

// What the right decision is, according to the rules.
// Used by tests to make sure scenario data never contradicts the rules.
export function expectedDecisionFor(
  request: AccommodationRequest,
  rooms: Room[],
  reservations: Reservation[],
): ExpectedOutcome {
  const suitable = findSuitableRooms(rooms, request, reservations);
  const preferred = suitable.filter(
    (room) => room.roomType === request.preferredRoomType,
  );

  if (preferred.length > 0)
    return { decision: "approve", roomIds: preferred.map((r) => r.id) };
  if (suitable.length > 0)
    return { decision: "alternative", roomIds: suitable.map((r) => r.id) };
  return { decision: "reject" };
}
