import type { CampaignDay } from "@/types/content";

export const campaignDays: CampaignDay[] = [
  {
    dayNumber: 1,
    title: "Day 1: First shift",
    scenarioIds: ["straightforward-01", "straightforward-02"],
  },
  {
    dayNumber: 2,
    title: "Day 2: Dates and busy rooms",
    scenarioIds: ["unavailable-01"],
    newRules: {
      en: "A room is only free if nobody has booked it on any night of the stay. Check the Bookings tab. If the guest's room is taken, you can offer another room.",
      fa: "اتاق فقط وقتی آزاد است که در هیچ‌یک از شب‌های اقامت رزرو نشده باشد. برگه رزروها را ببینید. اگر اتاق مورد نظر مهمان پر است، می‌توانید اتاق دیگری پیشنهاد دهید.",
    },
  },
  {
    dayNumber: 3,
    title: "Day 3: Problems at the desk",
    scenarioIds: ["mismatch-01", "no-suitable-01"],
    newRules: {
      en: "Always compare the form with the reservation confirmation. If they disagree, ask the guest to clarify. If no room can fit the guest, reject politely.",
      fa: "همیشه فرم را با تأییدیه رزرو مقایسه کنید. اگر با هم نمی‌خوانند، از مهمان بخواهید روشن کند. اگر هیچ اتاقی مناسب مهمان نیست، مؤدبانه رد کنید.",
    },
  },
];
