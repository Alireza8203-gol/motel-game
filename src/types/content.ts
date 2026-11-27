// Text with an optional Persian version (shown when Persian help is on)
export interface LocalizedText {
  en: string;
  fa?: string;
}

export type Difficulty = "easy" | "normal" | "hard";
export type RoomType = "single" | "double" | "twin" | "family" | "suite";
export type RoomStatus = "available" | "occupied" | "out_of_service";
export type Facility =
  | "private_bathroom"
  | "air_conditioning"
  | "wifi"
  | "breakfast"
  | "tv"
  | "parking";

export type ScenarioPattern =
  | "straightforward"
  | "unavailable_room"
  | "information_mismatch"
  | "no_suitable_option";

export type Decision = "approve" | "alternative" | "clarify" | "reject";
export type DocumentType = "id" | "form" | "confirmation";

export type FormFieldKey =
  | "guestCount"
  | "checkIn"
  | "checkOut"
  | "numberOfNights"
  | "budgetPerNight"
  | "requiredFacilities";

export interface ReservationConfirmation {
  reference: string;
  guestName: string;
  roomId: string;
  guestCount: number;
  checkIn: string;
  checkOut: string;
}

export interface Room {
  id: string;
  roomNumber: string;
  roomType: RoomType;
  capacity: number;
  beds: string;
  facilities: Facility[];
  pricePerNight: number;
  status: RoomStatus;
  description: string;
}

export interface CustomerProfile {
  id: string;
  displayName: string;
  portrait: string; // image path, later
  idDocument: {
    fullName: string;
    documentNumber: string; // fictional
    nationality: string;
    dateOfBirth: string; // YYYY-MM-DD
  };
}

export interface AccommodationRequest {
  guestCount: number;
  checkIn: string; // YYYY-MM-DD
  checkOut: string;
  numberOfNights: number;
  preferredRoomType: RoomType;
  requiredFacilities: Facility[];
  budgetPerNight: number;
  specialRequests: string[];
}

export interface ExpectedOutcome {
  decision: Decision;
  roomIds?: string[]; // which rooms count as correct, if any
}

export interface Scenario {
  id: string;
  title: string;
  roomIds: string[];
  customerId: string;
  hints: LocalizedText[]; // from small clue to explicit
  difficulty: Difficulty;
  pattern: ScenarioPattern;
  documents: DocumentType[];
  languageTargets: string[];
  dialogue: DialogueChoice[];
  openingLine: LocalizedText;
  reservations: Reservation[];
  complication?: LocalizedText;
  request: AccommodationRequest;
  expectedOutcomes: ExpectedOutcome[];
  confirmation?: ReservationConfirmation; // the paper that can disagree with the form
  blankFormFields?: FormFieldKey[]; // left empty on the form, so the player must ask
  guestBrief: LocalizedText; // the guest's trip notes (Customer Mode)
}

export interface CampaignDay {
  dayNumber: number;
  title: string;
  scenarioIds: string[];
  newRules?: LocalizedText;
}

export interface DialogueChoice {
  id: string;
  label: LocalizedText; // what the player says
  reply: LocalizedText; // what the guest answers
}

export interface Reservation {
  id: string;
  roomId: string;
  guestName: string; // fictional
  checkIn: string; // YYYY-MM-DD
  checkOut: string;
}
