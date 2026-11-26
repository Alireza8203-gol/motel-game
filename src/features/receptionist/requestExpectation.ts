import type { AccommodationRequest } from "@/types/content";
import type { Expectation, Requirement } from "@/types/language";

export function buildRequestExpectation(
  request: AccommodationRequest,
): Expectation {
  const facilities = request.requiredFacilities.map((f) =>
    f.replaceAll("_", " "),
  );

  const requirements: Requirement[] = [
    {
      label: "number of guests",
      anyOf: ["person.guest", "person.adult", "person.child"],
      quantity: request.guestCount,
    },
    {
      label: "number of nights",
      anyOf: ["time.night"],
      quantity: request.numberOfNights,
    },
    ...request.requiredFacilities.map((f, i) => ({
      label: facilities[i],
      anyOf: [`facility.${f}`],
    })),
  ];

  const example = [
    `${request.guestCount} guests`,
    `${request.numberOfNights} nights`,
    ...facilities,
  ].join(", ");

  return { requirements, example };
}
