import type { LocalizedText } from "@/types/content";

// say = normal line, hint = a hint, reaction = reply to a wrong choice
export type ChatLineKind = "say" | "hint" | "reaction";

export interface ChatLine {
  speaker: string; // "You" for the player
  text: LocalizedText;
  kind?: ChatLineKind;
}
