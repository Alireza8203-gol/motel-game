export type VocabularyCategory =
  "person" | "time" | "money" | "room_type" | "bed" | "facility";

export interface VocabularyConcept {
  id: string; // 'facility.private_bathroom'
  label: string;
  category: VocabularyCategory;
  terms: string[]; // accepted words and phrases
  countable?: boolean; // can have a number before it ("2 nights")
  group?: string; // concepts in one group exclude each other (single vs double room)
}

// One thing the player's answer must contain
export interface Requirement {
  label: string; // shown in feedback ("number of nights")
  anyOf: string[]; // concept ids; any of them counts
  quantity?: number; // required total, if the concept is a number of something
  topic?: RequirementTopic;
}

export interface Expectation {
  requirements: Requirement[];
  example: string; // shown after repeated failed attempts
}

export type RecognitionStatus =
  "complete" | "incomplete" | "contradictory" | "ambiguous" | "unsupported";

export interface Match {
  conceptId: string;
  matchedText: string;
  quantity?: number;
}

export interface RecognitionResult {
  status: RecognitionStatus;
  matches: Match[];
  missing: Requirement[];
  contradictions: Requirement[];
}

// One typed answer, saved for the end-of-shift report
export interface AnswerAttempt {
  text: string;
  status: RecognitionStatus;
  conceptIds: string[];
  attempt: number;
}

export type RequirementTopic = "guests" | "nights" | "facilities" | "budget";
