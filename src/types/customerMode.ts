import type { LocalizedText } from "@/types/content";
import type { RequirementTopic } from "@/types/language";

export interface ChoiceOption {
  text: LocalizedText;
  correct: boolean;
  feedback?: LocalizedText; // shown when the player picks a wrong option
}

interface StepBase {
  receptionist: LocalizedText;
  hints?: LocalizedText[]; // from small clue to explicit
}

// One thing the scripted receptionist says, and how the player answers
export type ScriptStep =
  | (StepBase & { kind: "choice"; options: ChoiceOption[] })
  | (StepBase & { kind: "typed"; topics: RequirementTopic[] })
  | (StepBase & { kind: "arrival" }); // date options are built from the request
