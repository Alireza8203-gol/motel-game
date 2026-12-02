import type { LocalizedText } from "@/types/content";
import type { RequirementTopic } from "@/types/language";

export interface ChoiceOption {
  text: LocalizedText;
  correct: boolean;
  feedback?: LocalizedText; // shown when the player picks a wrong option
}

// A sentence-ordering exercise. `tokens` are shown in this (scrambled) order.
export interface ScrambleExercise {
  id: string;
  tokens: string[];
  acceptedOrders: string[][]; // every correct order
  targetSentence: string;
  grammarFocus: string;
  explanation: LocalizedText;
}

// What is saved for the report (self-contained, so it can sync later)
export interface ScrambleResult {
  exerciseId: string;
  targetSentence: string;
  explanation: LocalizedText;
  wrongAnswers: string[]; // sentences the player built before getting it right
}

interface StepBase {
  receptionist: LocalizedText;
  hints?: LocalizedText[]; // from small clue to explicit
}

// One thing the scripted receptionist says, and how the player answers
export type ScriptStep =
  | (StepBase & { kind: "choice"; options: ChoiceOption[] })
  | (StepBase & { kind: "typed"; topics: RequirementTopic[] })
  | (StepBase & { kind: "arrival" }) // date options are built from the request
  | (StepBase & { kind: "scramble"; exercise: ScrambleExercise });
