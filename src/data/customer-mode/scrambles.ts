import type { ScrambleExercise } from "@/types/customerMode";

export const priceQuestion: ScrambleExercise = {
  id: "ask-price-per-night",
  tokens: ["much", "is", "How", "per night", "it", "?"],
  acceptedOrders: [["How", "much", "is", "it", "per night", "?"]],
  targetSentence: "How much is it per night?",
  grammarFocus: "question word order",
  explanation: {
    en: 'In a question, the verb comes before the subject: "is it", not "it is".',
    fa: "در سؤال، فعل قبل از فاعل می‌آید: «is it» و نه «it is».",
  },
};
