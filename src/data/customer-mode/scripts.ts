import type { ScenarioPattern } from "@/types/content";
import type { ScriptStep } from "@/types/customerMode";

const greetingToBook: ScriptStep = {
  kind: "choice",
  receptionist: {
    en: "Good morning! How can I help you?",
    fa: "صبح بخیر! چطور می‌توانم کمکتان کنم؟",
  },
  options: [
    {
      text: { en: "Give me a room.", fa: "یک اتاق به من بدهید." },
      correct: false,
      feedback: {
        en: 'That is not polite. Try starting with "I would like...".',
        fa: "این مؤدبانه نیست. با «می‌خواستم...» شروع کنید.",
      },
    },
    {
      text: {
        en: "I'd like to book a room, please.",
        fa: "می‌خواهم یک اتاق رزرو کنم، لطفاً.",
      },
      correct: true,
    },
    {
      text: { en: "Where is the bathroom?", fa: "سرویس بهداشتی کجاست؟" },
      correct: false,
      feedback: {
        en: "You came here to book a room.",
        fa: "شما آمده‌اید اتاق رزرو کنید.",
      },
    },
  ],
};

const greetingWithReservation: ScriptStep = {
  kind: "choice",
  receptionist: {
    en: "Good morning! How can I help you?",
    fa: "صبح بخیر! چطور می‌توانم کمکتان کنم؟",
  },
  options: [
    {
      text: {
        en: "I'd like to book a room, please.",
        fa: "می‌خواهم یک اتاق رزرو کنم، لطفاً.",
      },
      correct: false,
      feedback: {
        en: "You already have a reservation. Read your trip notes.",
        fa: "شما از قبل رزرو دارید. یادداشت‌های سفرتان را بخوانید.",
      },
    },
    {
      text: {
        en: "Good morning. I have a reservation.",
        fa: "صبح بخیر. من رزرو دارم.",
      },
      correct: true,
    },
    {
      text: {
        en: "I want to cancel my room.",
        fa: "می‌خواهم اتاقم را لغو کنم.",
      },
      correct: false,
      feedback: {
        en: "You want to stay at the motel.",
        fa: "شما می‌خواهید در متل بمانید.",
      },
    },
  ],
};

const guestsAsk: ScriptStep = {
  kind: "typed",
  receptionist: {
    en: "Of course! How many people will be staying?",
    fa: "حتماً! چند نفر اقامت می‌کنند؟",
  },
  topics: ["guests"],
};

const arrivalAsk: ScriptStep = {
  kind: "arrival",
  receptionist: {
    en: "When would you like to arrive?",
    fa: "چه زمانی می‌خواهید برسید؟",
  },
};

const nightsAsk: ScriptStep = {
  kind: "typed",
  receptionist: {
    en: "And how long would you like to stay?",
    fa: "و چه مدت می‌خواهید بمانید؟",
  },
  topics: ["nights"],
};

const needsAsk: ScriptStep = {
  kind: "typed",
  receptionist: {
    en: "Is there anything you need in the room?",
    fa: "آیا چیزی در اتاق لازم دارید؟",
  },
  topics: ["facilities"],
};

const budgetAsk: ScriptStep = {
  kind: "typed",
  receptionist: {
    en: "What is your budget per night?",
    fa: "بودجه شما برای هر شب چقدر است؟",
  },
  topics: ["budget"],
};

const offerRoom: ScriptStep = {
  kind: "choice",
  receptionist: {
    en: "Good news! Room {roomNumber} is free. It is a {roomType} room and it costs ${price} per night. That is ${total} for {nights} nights.",
    fa: "خبر خوب! اتاق {roomNumber} آزاد است. قیمتش شبی {price} دلار است. برای {nights} شب جمعاً {total} دلار می‌شود.",
  },
  options: [
    {
      text: {
        en: "Thank you. ${price} in total is fine.",
        fa: "ممنون. مجموع {price} دلار خوب است.",
      },
      correct: false,
      feedback: {
        en: "Check the total price again.",
        fa: "قیمت کل را دوباره بررسی کنید.",
      },
    },
    {
      text: {
        en: "Thank you. ${total} in total is fine.",
        fa: "ممنون. مجموع {total} دلار خوب است.",
      },
      correct: true,
    },
    {
      text: {
        en: "That is too expensive. No, thank you.",
        fa: "خیلی گران است. نه، ممنون.",
      },
      correct: false,
      feedback: {
        en: "The price is inside your budget.",
        fa: "قیمت در بودجه شما می‌گنجد.",
      },
    },
  ],
};

const offerAlternative: ScriptStep = {
  kind: "choice",
  receptionist: {
    en: "I'm sorry, we don't have a {preferredType} room on those dates. I can offer room {roomNumber}. It is a {roomType} room and it costs ${price} per night.",
    fa: "متأسفم، در این تاریخ‌ها اتاق مورد نظر شما آزاد نیست. می‌توانم اتاق {roomNumber} را پیشنهاد کنم. قیمتش شبی {price} دلار است.",
  },
  options: [
    {
      text: {
        en: "No, I only want a {preferredType} room.",
        fa: "نه، من فقط همان اتاق را می‌خواهم.",
      },
      correct: false,
      feedback: {
        en: "Your trip notes say another room is OK.",
        fa: "یادداشت‌های سفر شما می‌گوید اتاق دیگر هم اشکالی ندارد.",
      },
    },
    {
      text: {
        en: "Yes, room {roomNumber} sounds fine. Thank you.",
        fa: "بله، اتاق {roomNumber} خوب است. ممنون.",
      },
      correct: true,
    },
    {
      text: {
        en: "I'll look for another motel.",
        fa: "من یک متل دیگر پیدا می‌کنم.",
      },
      correct: false,
      feedback: {
        en: "Room {roomNumber} has what you need. Try accepting it politely.",
        fa: "اتاق {roomNumber} آنچه لازم دارید را دارد. مؤدبانه بپذیریدش.",
      },
    },
  ],
};

const mismatchGuests: ScriptStep = {
  kind: "typed",
  receptionist: {
    en: "Thank you. Hmm, your form says {formGuests} guests, but your reservation says {confirmationGuests}. How many people are coming?",
    fa: "ممنون. خب، فرم شما {formGuests} مهمان می‌گوید ولی رزرو شما {confirmationGuests} مهمان. چند نفر می‌آیند؟",
  },
  topics: ["guests"],
};

const noRoom: ScriptStep = {
  kind: "choice",
  receptionist: {
    en: "I'm very sorry. We don't have a room for {guests} people. Our biggest room sleeps {maxCapacity}.",
    fa: "خیلی متأسفم. برای {guests} نفر اتاق نداریم. بزرگ‌ترین اتاق ما {maxCapacity} نفر ظرفیت دارد.",
  },
  options: [
    {
      text: { en: "Then give me two rooms!", fa: "پس دو اتاق به من بدهید!" },
      correct: false,
      feedback: {
        en: "Be polite. The motel cannot make a bigger room.",
        fa: "مؤدب باشید. متل نمی‌تواند اتاق بزرگ‌تری بسازد.",
      },
    },
    {
      text: {
        en: "I understand. Thank you for your help.",
        fa: "متوجه‌ام. از کمک شما ممنونم.",
      },
      correct: true,
    },
    {
      text: { en: "That is a terrible motel!", fa: "این متل افتضاح است!" },
      correct: false,
      feedback: {
        en: "Stay polite, even when the answer is no.",
        fa: "حتی وقتی جواب منفی است، مؤدب بمانید.",
      },
    },
  ],
};

export const receptionistScripts: Record<ScenarioPattern, ScriptStep[]> = {
  straightforward: [
    greetingToBook,
    guestsAsk,
    arrivalAsk,
    nightsAsk,
    needsAsk,
    budgetAsk,
    offerRoom,
  ],
  unavailable_room: [
    greetingToBook,
    guestsAsk,
    arrivalAsk,
    nightsAsk,
    needsAsk,
    budgetAsk,
    offerAlternative,
  ],
  information_mismatch: [
    greetingWithReservation,
    arrivalAsk,
    nightsAsk,
    mismatchGuests,
  ],
  no_suitable_option: [greetingToBook, guestsAsk, nightsAsk, noRoom],
};
