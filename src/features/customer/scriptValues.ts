import { calculateTotal } from "@/features/booking/bookingRules";
import { getRoomById } from "@/services/content/contentService";
import type { LocalizedText, Scenario } from "@/types/content";

// Replaces {name} in the receptionist's lines with data from the scenario
export function fillTemplate(
  text: LocalizedText,
  values: Record<string, string>,
): LocalizedText {
  const fill = (s: string) =>
    s.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
  return {
    en: fill(text.en),
    fa: text.fa === undefined ? undefined : fill(text.fa),
  };
}

export function buildScriptValues(scenario: Scenario): Record<string, string> {
  const request = scenario.request;
  const roomId = scenario.expectedOutcomes[0]?.roomIds?.[0];
  const room = roomId ? getRoomById(roomId) : undefined;
  const maxCapacity = Math.max(
    ...scenario.roomIds.map((id) => getRoomById(id)?.capacity ?? 0),
  );

  return {
    roomNumber: room?.roomNumber ?? "",
    roomType: room?.roomType ?? "",
    price: room ? String(room.pricePerNight) : "",
    total: room ? String(calculateTotal(room, request.numberOfNights)) : "",
    nights: String(request.numberOfNights),
    guests: String(request.guestCount),
    formGuests: String(request.guestCount),
    confirmationGuests: scenario.confirmation
      ? String(scenario.confirmation.guestCount)
      : "",
    preferredType: request.preferredRoomType,
    maxCapacity: String(maxCapacity),
  };
}
