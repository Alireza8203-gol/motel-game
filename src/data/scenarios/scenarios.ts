import type { Scenario } from "@/types/content";

export const scenarios: Scenario[] = [
  {
    id: "straightforward-01",
    title: "A room for two nights",
    pattern: "straightforward",
    difficulty: "easy",
    customerId: "customer-emma",
    openingLine: {
      en: "Hello! I'd like a room for two nights, please.",
      fa: "سلام! لطفاً یک اتاق برای دو شب می‌خواهم.",
    },
    dialogue: [
      {
        id: "ask-guests",
        label: { en: "How many guests are there?", fa: "چند مهمان هستید؟" },
        reply: { en: "Two adults.", fa: "دو بزرگسال." },
      },
      {
        id: "ask-dates",
        label: {
          en: "When will you arrive and leave?",
          fa: "چه زمانی می‌رسید و چه زمانی می‌روید؟",
        },
        reply: {
          en: "We arrive on March 10th and leave on March 12th.",
          fa: "ده مارس می‌رسیم و دوازده مارس می‌رویم.",
        },
      },
      {
        id: "ask-budget",
        label: {
          en: "What is your budget per night?",
          fa: "بودجه شما برای هر شب چقدر است؟",
        },
        reply: {
          en: "Around 70 dollars per night.",
          fa: "حدود ۷۰ دلار برای هر شب.",
        },
      },
      {
        id: "ask-bathroom",
        label: {
          en: "Do you need a private bathroom?",
          fa: "آیا حمام اختصاصی می‌خواهید؟",
        },
        reply: {
          en: "Yes, please. A private bathroom is important.",
          fa: "بله، لطفاً. حمام اختصاصی مهم است.",
        },
      },
    ],
    request: {
      guestCount: 2,
      checkIn: "2026-03-10",
      checkOut: "2026-03-12",
      numberOfNights: 2,
      preferredRoomType: "double",
      requiredFacilities: ["private_bathroom"],
      budgetPerNight: 70,
      specialRequests: [],
    },
    documents: ["id", "form"],
    roomIds: [
      "room-101",
      "room-102",
      "room-103",
      "room-201",
      "room-202",
      "room-203",
    ],
    reservations: [
      {
        id: "res-001",
        roomId: "room-103",
        guestName: "M. Rossi",
        checkIn: "2026-03-09",
        checkOut: "2026-03-13",
      },
      {
        id: "res-002",
        roomId: "room-102",
        guestName: "J. Okafor",
        checkIn: "2026-03-05",
        checkOut: "2026-03-08",
      },
      {
        id: "res-003",
        roomId: "room-101",
        guestName: "L. Kim",
        checkIn: "2026-03-11",
        checkOut: "2026-03-14",
      },
    ],
    expectedOutcomes: [{ decision: "approve", roomIds: ["room-102"] }],
    hints: [
      {
        en: "Check how many guests there are.",
        fa: "تعداد مهمان‌ها را بررسی کنید.",
      },
      {
        en: "Look at each room's capacity and facilities on the computer.",
        fa: "ظرفیت و امکانات هر اتاق را در رایانه ببینید.",
      },
      {
        en: "Room 102 is a double room with a private bathroom, and it fits the budget.",
        fa: "اتاق ۱۰۲ دو نفره است، حمام اختصاصی دارد و در بودجه می‌گنجد.",
      },
    ],
    languageTargets: [
      "numbers: guests and nights",
      "room types",
      "polite requests",
    ],
  },
];
