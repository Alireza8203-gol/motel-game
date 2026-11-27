import type { LocalizedText } from "@/types/content";
import type { RequirementTopic } from "@/types/language";

export interface ChoiceOption {
  text: LocalizedText;
  correct: boolean;
  feedback?: LocalizedText; // shown when the player picks a wrong option
}

// One thing the scripted receptionist says, and how the player answers
export type ScriptStep =
  | { kind: "choice"; receptionist: LocalizedText; options: ChoiceOption[] }
  | { kind: "typed"; receptionist: LocalizedText; topics: RequirementTopic[] }
  | { kind: "arrival"; receptionist: LocalizedText }; // date options are built from the request
