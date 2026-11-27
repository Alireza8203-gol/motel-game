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
    guestBrief: {
      en: "You are travelling with your husband. You would like to stay for two nights, from March 10th, 2026. A double room is best. You need a private bathroom, and you can spend about $70 a night.",
      fa: "شما با همسرتان سفر می‌کنید. می‌خواهید دو شب بمانید، از ۱۰ مارس ۲۰۲۶. یک اتاق دو نفره بهتر است. حمام اختصاصی لازم دارید و شبی حدود ۷۰ دلار می‌توانید خرج کنید.",
    },
  },
  {
    id: "straightforward-02",
    title: "A family room",
    pattern: "straightforward",
    difficulty: "easy",
    customerId: "customer-luca",
    openingLine: {
      en: "Good afternoon. We are a family of four and we'd like a room, please.",
      fa: "عصر بخیر. ما یک خانواده چهار نفره هستیم و یک اتاق می‌خواهیم.",
    },
    dialogue: [
      {
        id: "ask-guests",
        label: { en: "How many guests are there?", fa: "چند مهمان هستید؟" },
        reply: {
          en: "Four. Two adults and two children.",
          fa: "چهار نفر. دو بزرگسال و دو کودک.",
        },
      },
      {
        id: "ask-dates",
        label: {
          en: "When will you arrive and leave?",
          fa: "چه زمانی می‌رسید و چه زمانی می‌روید؟",
        },
        reply: {
          en: "We arrive on April 3rd and leave on April 6th.",
          fa: "سوم آوریل می‌رسیم و ششم آوریل می‌رویم.",
        },
      },
      {
        id: "ask-breakfast",
        label: { en: "Do you need breakfast?", fa: "آیا صبحانه می‌خواهید؟" },
        reply: {
          en: "Yes, breakfast is important for the children.",
          fa: "بله، صبحانه برای بچه‌ها مهم است.",
        },
      },
      {
        id: "ask-budget",
        label: {
          en: "What is your budget per night?",
          fa: "بودجه شما برای هر شب چقدر است؟",
        },
        reply: {
          en: "Up to 100 dollars per night.",
          fa: "تا ۱۰۰ دلار برای هر شب.",
        },
      },
    ],
    request: {
      guestCount: 4,
      checkIn: "2026-04-03",
      checkOut: "2026-04-06",
      numberOfNights: 3,
      preferredRoomType: "family",
      requiredFacilities: ["breakfast"],
      budgetPerNight: 100,
      specialRequests: [],
    },
    blankFormFields: ["budgetPerNight"],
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
        id: "res-101",
        roomId: "room-201",
        guestName: "A. Moreau",
        checkIn: "2026-03-28",
        checkOut: "2026-04-02",
      },
      {
        id: "res-102",
        roomId: "room-102",
        guestName: "K. Dahl",
        checkIn: "2026-04-04",
        checkOut: "2026-04-07",
      },
    ],
    expectedOutcomes: [{ decision: "approve", roomIds: ["room-201"] }],
    hints: [
      {
        en: "Count the people. Not every room is big enough.",
        fa: "تعداد افراد را بشمارید. همه اتاق‌ها به اندازه کافی بزرگ نیستند.",
      },
      {
        en: "Check the capacity of each room on the computer.",
        fa: "ظرفیت هر اتاق را در رایانه ببینید.",
      },
      {
        en: "Room 201 is the family room. It sleeps four and includes breakfast.",
        fa: "اتاق ۲۰۱ اتاق خانوادگی است. چهار نفر ظرفیت دارد و صبحانه دارد.",
      },
    ],
    languageTargets: [
      "family members",
      "breakfast and meals",
      "numbers: guests and nights",
    ],
    guestBrief: {
      en: "You are travelling with your wife and your two children. You want to stay for three nights, from April 3rd, 2026. You need a family room with breakfast. Your budget is about $100 a night.",
      fa: "شما با همسر و دو فرزندتان سفر می‌کنید. می‌خواهید سه شب بمانید، از ۳ آوریل ۲۰۲۶. یک اتاق خانوادگی با صبحانه لازم دارید. بودجه شما شبی حدود ۱۰۰ دلار است.",
    },
  },
  {
    id: "unavailable-01",
    title: "The double room is taken",
    pattern: "unavailable_room",
    difficulty: "normal",
    customerId: "customer-sara",
    openingLine: {
      en: "Hi! Do you have a double room for three nights?",
      fa: "سلام! برای سه شب اتاق دو نفره دارید؟",
    },
    dialogue: [
      {
        id: "ask-guests",
        label: { en: "How many guests are there?", fa: "چند مهمان هستید؟" },
        reply: { en: "Two, me and my husband.", fa: "دو نفر، من و همسرم." },
      },
      {
        id: "ask-dates",
        label: {
          en: "When will you arrive and leave?",
          fa: "چه زمانی می‌رسید و چه زمانی می‌روید؟",
        },
        reply: {
          en: "We arrive on May 14th and leave on May 17th.",
          fa: "چهاردهم مه می‌رسیم و هفدهم مه می‌رویم.",
        },
      },
      {
        id: "ask-room",
        label: {
          en: "What kind of room do you prefer?",
          fa: "چه نوع اتاقی ترجیح می‌دهید؟",
        },
        reply: {
          en: "A double room, but any room with a private bathroom is fine.",
          fa: "یک اتاق دو نفره، ولی هر اتاقی با حمام اختصاصی خوب است.",
        },
      },
      {
        id: "ask-budget",
        label: {
          en: "What is your budget per night?",
          fa: "بودجه شما برای هر شب چقدر است؟",
        },
        reply: {
          en: "About 70 dollars per night.",
          fa: "حدود ۷۰ دلار برای هر شب.",
        },
      },
    ],
    request: {
      guestCount: 2,
      checkIn: "2026-05-14",
      checkOut: "2026-05-17",
      numberOfNights: 3,
      preferredRoomType: "double",
      requiredFacilities: ["private_bathroom"],
      budgetPerNight: 70,
      specialRequests: [],
    },
    blankFormFields: ["requiredFacilities"],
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
        id: "res-201",
        roomId: "room-102",
        guestName: "T. Nguyen",
        checkIn: "2026-05-15",
        checkOut: "2026-05-18",
      },
      {
        id: "res-202",
        roomId: "room-101",
        guestName: "H. Silva",
        checkIn: "2026-05-10",
        checkOut: "2026-05-13",
      },
    ],
    expectedOutcomes: [{ decision: "alternative", roomIds: ["room-103"] }],
    complication: {
      en: "The double room is booked on two of the nights.",
      fa: "اتاق دو نفره در دو شب از این اقامت رزرو شده است.",
    },
    hints: [
      {
        en: "Check which rooms are free on all three nights.",
        fa: "ببینید کدام اتاق‌ها هر سه شب خالی است.",
      },
      {
        en: "The double room is booked on some of those nights. Look at the Bookings tab.",
        fa: "اتاق دو نفره در بعضی از این شب‌ها رزرو شده است. به برگه رزروها نگاه کنید.",
      },
      {
        en: "Offer room 103. It is a twin room, it is free, and it costs 58 dollars.",
        fa: "اتاق ۱۰۳ را پیشنهاد دهید. اتاق دو تخته است، خالی است و ۵۸ دلار قیمت دارد.",
      },
    ],
    languageTargets: [
      "dates and nights",
      "room types",
      "offering an alternative",
      "polite requests",
    ],
    guestBrief: {
      en: "You are travelling with your husband. You want a double room for three nights, from May 14th, 2026. You need a private bathroom. Your budget is about $70 a night. If there is no double room, any other room with a private bathroom is OK.",
      fa: "شما با همسرتان سفر می‌کنید. یک اتاق دو نفره برای سه شب می‌خواهید، از ۱۴ مه ۲۰۲۶. حمام اختصاصی لازم دارید. بودجه شما شبی حدود ۷۰ دلار است. اگر اتاق دو نفره نبود، هر اتاق دیگری با حمام اختصاصی خوب است.",
    },
  },
  {
    id: "mismatch-01",
    title: "Two guests or three?",
    pattern: "information_mismatch",
    difficulty: "normal",
    customerId: "customer-omar",
    openingLine: {
      en: "Hello. I have a reservation for a suite.",
      fa: "سلام. من برای یک سوئیت رزرو دارم.",
    },
    dialogue: [
      {
        id: "ask-guests",
        label: { en: "How many guests are there?", fa: "چند مهمان هستید؟" },
        reply: {
          en: "Um... two or three. My brother may come too.",
          fa: "خب... دو یا سه نفر. شاید برادرم هم بیاید.",
        },
      },
      {
        id: "ask-dates",
        label: {
          en: "When will you arrive and leave?",
          fa: "چه زمانی می‌رسید و چه زمانی می‌روید؟",
        },
        reply: {
          en: "From June 8th to June 10th.",
          fa: "از هشتم تا دهم ژوئن.",
        },
      },
      {
        id: "ask-breakfast",
        label: { en: "Do you need breakfast?", fa: "آیا صبحانه می‌خواهید؟" },
        reply: { en: "Yes, please.", fa: "بله، لطفاً." },
      },
      {
        id: "ask-budget",
        label: {
          en: "What is your budget per night?",
          fa: "بودجه شما برای هر شب چقدر است؟",
        },
        reply: {
          en: "Up to 130 dollars per night.",
          fa: "تا ۱۳۰ دلار برای هر شب.",
        },
      },
    ],
    request: {
      guestCount: 3,
      checkIn: "2026-06-08",
      checkOut: "2026-06-10",
      numberOfNights: 2,
      preferredRoomType: "suite",
      requiredFacilities: ["breakfast"],
      budgetPerNight: 130,
      specialRequests: [],
    },
    confirmation: {
      reference: "SM-2041",
      guestName: "Omar Haddad",
      roomId: "room-203",
      guestCount: 2,
      checkIn: "2026-06-08",
      checkOut: "2026-06-10",
    },
    documents: ["id", "form", "confirmation"],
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
        id: "res-301",
        roomId: "room-203",
        guestName: "Omar Haddad",
        checkIn: "2026-06-08",
        checkOut: "2026-06-10",
      },
      {
        id: "res-302",
        roomId: "room-102",
        guestName: "P. Laurent",
        checkIn: "2026-06-01",
        checkOut: "2026-06-05",
      },
    ],
    expectedOutcomes: [{ decision: "clarify" }],
    complication: {
      en: "The form and the confirmation show different numbers of guests.",
      fa: "فرم و تأییدیه رزرو تعداد مهمان‌های متفاوتی نشان می‌دهند.",
    },
    hints: [
      {
        en: "Compare the form with the reservation confirmation.",
        fa: "فرم را با تأییدیه رزرو مقایسه کنید.",
      },
      {
        en: "The number of guests is different on the two papers.",
        fa: "تعداد مهمان‌ها در دو برگه فرق دارد.",
      },
      {
        en: "Do not approve yet. Ask the guest to clarify how many people are coming.",
        fa: "هنوز تأیید نکنید. از مهمان بخواهید روشن کند چند نفر می‌آیند.",
      },
    ],
    languageTargets: [
      "comparing information",
      "asking for clarification",
      "numbers: guests",
    ],
    guestBrief: {
      en: "You have a reservation for a suite from June 8th to June 10th, 2026. You are travelling with your wife and your brother, so there will be three people. You need breakfast. Your budget is $130 a night.",
      fa: "شما برای یک سوئیت از ۸ تا ۱۰ ژوئن ۲۰۲۶ رزرو دارید. با همسر و برادرتان سفر می‌کنید، پس سه نفر هستید. صبحانه لازم دارید. بودجه شما شبی ۱۳۰ دلار است.",
    },
  },
  {
    id: "no-suitable-01",
    title: "Too many people",
    pattern: "no_suitable_option",
    difficulty: "hard",
    customerId: "customer-mia",
    openingLine: {
      en: "Hello! We need a room for five people, please.",
      fa: "سلام! ما برای پنج نفر اتاق می‌خواهیم.",
    },
    dialogue: [
      {
        id: "ask-guests",
        label: { en: "How many guests are there?", fa: "چند مهمان هستید؟" },
        reply: {
          en: "Five. Three adults and two children.",
          fa: "پنج نفر. سه بزرگسال و دو کودک.",
        },
      },
      {
        id: "ask-dates",
        label: {
          en: "When will you arrive and leave?",
          fa: "چه زمانی می‌رسید و چه زمانی می‌روید؟",
        },
        reply: {
          en: "We arrive on July 1st and leave on July 4th.",
          fa: "اول ژوئیه می‌رسیم و چهارم ژوئیه می‌رویم.",
        },
      },
      {
        id: "ask-split",
        label: {
          en: "Could you stay in two rooms?",
          fa: "آیا می‌توانید در دو اتاق بمانید؟",
        },
        reply: {
          en: "No, sorry. We need to stay together.",
          fa: "نه، متأسفم. باید با هم بمانیم.",
        },
      },
      {
        id: "ask-budget",
        label: {
          en: "What is your budget per night?",
          fa: "بودجه شما برای هر شب چقدر است؟",
        },
        reply: {
          en: "Around 100 dollars per night.",
          fa: "حدود ۱۰۰ دلار برای هر شب.",
        },
      },
    ],
    request: {
      guestCount: 5,
      checkIn: "2026-07-01",
      checkOut: "2026-07-04",
      numberOfNights: 3,
      preferredRoomType: "family",
      requiredFacilities: ["private_bathroom"],
      budgetPerNight: 100,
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
    reservations: [],
    expectedOutcomes: [{ decision: "reject" }],
    complication: {
      en: "No room sleeps five people.",
      fa: "هیچ اتاقی برای پنج نفر ظرفیت ندارد.",
    },
    hints: [
      {
        en: "Count the guests. Then check the biggest room.",
        fa: "تعداد مهمان‌ها را بشمارید. بعد بزرگ‌ترین اتاق را ببینید.",
      },
      {
        en: "No room in the motel sleeps five people.",
        fa: "هیچ اتاقی در متل برای پنج نفر ظرفیت ندارد.",
      },
      {
        en: "Politely reject the request. Explain that there is no suitable room.",
        fa: "درخواست را مؤدبانه رد کنید. توضیح دهید که اتاق مناسبی وجود ندارد.",
      },
    ],
    languageTargets: [
      "polite refusal",
      "numbers: guests",
      "explaining a problem",
    ],
    guestBrief: {
      en: "You are travelling with your family: three adults and two children. You want a family room for three nights, from July 1st, 2026. You need a private bathroom. Your budget is about $100 a night.",
      fa: "شما با خانواده‌تان سفر می‌کنید: سه بزرگسال و دو کودک. یک اتاق خانوادگی برای سه شب می‌خواهید، از ۱ ژوئیه ۲۰۲۶. حمام اختصاصی لازم دارید. بودجه شما شبی حدود ۱۰۰ دلار است.",
    },
  },
];
