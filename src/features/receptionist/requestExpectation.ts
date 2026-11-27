import type { AccommodationRequest } from "@/types/content";
import type {
  Expectation,
  Requirement,
  RequirementTopic,
} from "@/types/language";

const DEFAULT_TOPICS: RequirementTopic[] = ["guests", "nights", "facilities"];

export function buildRequestExpectation(
  request: AccommodationRequest,
  topics: RequirementTopic[] = DEFAULT_TOPICS,
): Expectation {
  const facilities = request.requiredFacilities.map((f) =>
    f.replaceAll("_", " "),
  );

  const all: Requirement[] = [
    {
      topic: "guests",
      label: "number of guests",
      anyOf: ["person.guest", "person.adult", "person.child"],
      quantity: request.guestCount,
    },
    {
      topic: "nights",
      label: "number of nights",
      anyOf: ["time.night"],
      quantity: request.numberOfNights,
    },
    ...request.requiredFacilities.map((f) => ({
      topic: "facilities" as const,
      label: f.replaceAll("_", " "),
      anyOf: [`facility.${f}`],
    })),
    {
      topic: "budget",
      label: "budget per night",
      anyOf: ["money.dollar"],
      quantity: request.budgetPerNight,
    },
  ];

  const requirements = all.filter(
    (r) => r.topic !== undefined && topics.includes(r.topic),
  );

  const examples: Record<RequirementTopic, string[]> = {
    guests: [`${request.guestCount} guests`],
    nights: [`${request.numberOfNights} nights`],
    facilities,
    budget: [`${request.budgetPerNight} dollars per night`],
  };

  return {
    requirements,
    example: topics.flatMap((t) => examples[t]).join(", "),
  };
}
