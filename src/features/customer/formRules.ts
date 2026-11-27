import type { AccommodationRequest, Facility, RoomType } from "@/types/content";

export interface RequestFormValues {
  guestCount: number;
  checkIn: string;
  numberOfNights: number;
  preferredRoomType: RoomType | null;
  requiredFacilities: Facility[];
  budgetPerNight: number;
}

export interface FormCheck {
  missing: string[]; // not filled in
  wrong: string[]; // filled in, but different from the trip notes
}

export function createEmptyForm(): RequestFormValues {
  return {
    guestCount: 1,
    checkIn: "",
    numberOfNights: 1,
    preferredRoomType: null,
    requiredFacilities: [],
    budgetPerNight: 100,
  };
}

function sameItems(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((item) => b.includes(item));
}

export function checkRequestForm(
  form: RequestFormValues,
  expected: AccommodationRequest,
): FormCheck {
  const missing: string[] = [];
  const wrong: string[] = [];

  if (!form.checkIn) missing.push("check-in date");
  else if (form.checkIn !== expected.checkIn) wrong.push("check-in date");

  if (form.preferredRoomType === null) missing.push("room type");
  else if (form.preferredRoomType !== expected.preferredRoomType)
    wrong.push("room type");

  if (form.guestCount !== expected.guestCount) wrong.push("guests");
  if (form.numberOfNights !== expected.numberOfNights) wrong.push("nights");
  if (!sameItems(form.requiredFacilities, expected.requiredFacilities))
    wrong.push("extras");
  if (form.budgetPerNight !== expected.budgetPerNight) wrong.push("budget");

  return { missing, wrong };
}
