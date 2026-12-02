import type { ScenarioPattern } from "@/types/content";
import type { ScriptStep } from "@/types/customerMode";
import { priceQuestion } from "@/data/customer-mode/scrambles";

const greetingToBook: ScriptStep = {
  kind: "choice",
  receptionist: {
    en: "Good morning! How can I help you?",
    fa: "صبح بخیر! چطور می‌توانم کمکتان کنم؟",
  },
  hints: [
    {
      en: "Think about why you came to the motel.",
      fa: "فکر کنید چرا به متل آمده‌اید.",
    },
    {
      en: 'Start politely. "I\'d like..." is better than "Give me...".',
      fa: "مؤدبانه شروع کنید. «می‌خواستم...» بهتر از «به من بدهید...» است.",
    },
  ],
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
  hints: [
    {
      en: "Read your trip notes. Do you already have a room?",
      fa: "یادداشت‌های سفرتان را بخوانید. آیا از قبل اتاق دارید؟",
    },
    {
      en: "You already have a reservation, so you do not need to book a new room.",
      fa: "شما از قبل رزرو دارید، پس لازم نیست اتاق جدید رزرو کنید.",
    },
  ],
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
  hints: [
    {
      en: "Look at your trip notes. Who is travelling with you?",
      fa: "یادداشت‌های سفرتان را ببینید. چه کسی با شما سفر می‌کند؟",
    },
    {
      en: "Count everyone, including you. You can use words like adults and children.",
      fa: "همه را بشمارید، از جمله خودتان. می‌توانید از کلماتی مثل بزرگسال و کودک استفاده کنید.",
    },
    {
      en: 'Write the number and who they are, for example "one adult and one child".',
      fa: "عدد و نوع افراد را بنویسید، برای مثال «one adult and one child».",
    },
  ],
  topics: ["guests"],
};

const arrivalAsk: ScriptStep = {
  kind: "arrival",
  receptionist: {
    en: "When would you like to arrive?",
    fa: "چه زمانی می‌خواهید برسید؟",
  },
  hints: [
    {
      en: "Find the day you arrive in your trip notes.",
      fa: "روز رسیدن خود را در یادداشت‌های سفرتان پیدا کنید.",
    },
    {
      en: "Arrive means you come to the motel. Leave means you go home. You need the first day.",
      fa: "Arrive یعنی به متل می‌رسید. Leave یعنی می‌روید. روز اول را لازم دارید.",
    },
  ],
};

const nightsAsk: ScriptStep = {
  kind: "typed",
  receptionist: {
    en: "And how long would you like to stay?",
    fa: "و چه مدت می‌خواهید بمانید؟",
  },
  hints: [
    {
      en: "How long do you stay? Check your trip notes.",
      fa: "چه مدت می‌مانید؟ یادداشت‌های سفرتان را ببینید.",
    },
    {
      en: 'Write a number and the word "nights", for example "four nights".',
      fa: "یک عدد و کلمه «nights» بنویسید، برای مثال «four nights».",
    },
  ],
  topics: ["nights"],
};

const needsAsk: ScriptStep = {
  kind: "typed",
  receptionist: {
    en: "Is there anything you need in the room?",
    fa: "آیا چیزی در اتاق لازم دارید؟",
  },
  hints: [
    {
      en: "Do your trip notes say you need something in the room?",
      fa: "آیا یادداشت‌های سفرتان می‌گوید چیزی در اتاق لازم دارید؟",
    },
    {
      en: "Say what you need. It could be a bathroom, breakfast, Wi-Fi, or parking.",
      fa: "بگویید چه چیزی لازم دارید. مثلاً حمام، صبحانه، وای‌فای یا پارکینگ.",
    },
  ],
  topics: ["facilities"],
};

const budgetAsk: ScriptStep = {
  kind: "typed",
  receptionist: {
    en: "What is your budget per night?",
    fa: "بودجه شما برای هر شب چقدر است؟",
  },
  hints: [
    {
      en: "Find how much money you can spend in your trip notes.",
      fa: "مبلغی که می‌توانید خرج کنید را در یادداشت‌های سفرتان پیدا کنید.",
    },
    {
      en: 'Write the amount and say "per night", for example "90 dollars per night".',
      fa: "مبلغ را بنویسید و «per night» بگویید، برای مثال «90 dollars per night».",
    },
  ],
  topics: ["budget"],
};

const askPrice: ScriptStep = {
  kind: "scramble",
  receptionist: {
    en: "Thank you. Let me check our rooms. Do you have any questions?",
    fa: "ممنون. اجازه بدهید اتاق‌ها را ببینم. سؤالی دارید؟",
  },
  hints: [
    {
      en: "You want to know the price. Start with the question words.",
      fa: "می‌خواهید قیمت را بپرسید. با کلمه‌های پرسشی شروع کنید.",
    },
    {
      en: 'The sentence starts with "How much".',
      fa: "جمله با «How much» شروع می‌شود.",
    },
  ],
  exercise: priceQuestion,
};

const offerRoom: ScriptStep = {
  kind: "choice",
  receptionist: {
    en: "Good news! Room {roomNumber} is free. It is a {roomType} room and it costs ${price} per night. That is ${total} for {nights} nights.",
    fa: "خبر خوب! اتاق {roomNumber} آزاد است. قیمتش شبی {price} دلار است. برای {nights} شب جمعاً {total} دلار می‌شود.",
  },
  hints: [
    {
      en: "Read the prices carefully. One is per night and one is the total.",
      fa: "قیمت‌ها را با دقت بخوانید. یکی برای هر شب است و یکی قیمت کل.",
    },
    {
      en: "Choose the polite answer that has the total price.",
      fa: "پاسخ مؤدبانه‌ای را انتخاب کنید که قیمت کل در آن است.",
    },
  ],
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
  hints: [
    {
      en: "Read your trip notes again. What do they say if there is no double room?",
      fa: "یادداشت‌های سفرتان را دوباره بخوانید. اگر اتاق دو نفره نبود، چه می‌گویند؟",
    },
    {
      en: "Another room is OK for you, so accept the offer politely.",
      fa: "اتاق دیگر هم برای شما خوب است، پس پیشنهاد را مؤدبانه بپذیرید.",
    },
  ],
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
  hints: [
    {
      en: "Look at your trip notes. How many people are really coming?",
      fa: "یادداشت‌های سفرتان را ببینید. واقعاً چند نفر می‌آیند؟",
    },
    {
      en: "Count yourself too. Write the number and who is with you.",
      fa: "خودتان را هم بشمارید. عدد و افرادی که با شما هستند را بنویسید.",
    },
  ],
  topics: ["guests"],
};

const noRoom: ScriptStep = {
  kind: "choice",
  receptionist: {
    en: "I'm very sorry. We don't have a room for {guests} people. Our biggest room sleeps {maxCapacity}.",
    fa: "خیلی متأسفم. برای {guests} نفر اتاق نداریم. بزرگ‌ترین اتاق ما {maxCapacity} نفر ظرفیت دارد.",
  },
  hints: [
    {
      en: "The motel has no room for your family. This is not the receptionist's fault.",
      fa: "متل اتاقی برای خانواده شما ندارد. این تقصیر مسئول پذیرش نیست.",
    },
    {
      en: "Stay polite and thank the receptionist, even when the answer is no.",
      fa: "مؤدب بمانید و از مسئول پذیرش تشکر کنید، حتی وقتی جواب منفی است.",
    },
  ],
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
    askPrice,
    offerRoom,
  ],
  unavailable_room: [
    greetingToBook,
    guestsAsk,
    arrivalAsk,
    nightsAsk,
    needsAsk,
    budgetAsk,
    askPrice,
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
