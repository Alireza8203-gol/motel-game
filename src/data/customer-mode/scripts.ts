import { priceQuestion } from "@/data/customer-mode/scrambles";
import type { ScenarioPattern } from "@/types/content";
import type { ScriptStep } from "@/types/customerMode";

const greetingToBook: ScriptStep = {
  kind: "choice",
  receptionist: {
    en: "Good morning! How can I help you?",
    fa: "صبح بخیر! چطور می‌توانم کمکتان کنم؟",
  },
  hints: [
    {
      en: "Think about why you walked into a motel. What do you want?",
      fa: "فکر کنید چرا وارد متل شده‌اید. چه می‌خواهید؟",
    },
    {
      en: "Be polite and say you want to book a room. It's the one with “please” in it. Okay, I'm basically spoon-feeding you the answer now 😏",
      fa: "مؤدب باشید و بگویید می‌خواهید اتاق رزرو کنید. همان که «please» دارد. خب، الان تقریباً دارم جواب را لقمه می‌کنم برایتان 😏",
    },
  ],
  options: [
    {
      text: { en: "Give me a room.", fa: "یک اتاق به من بدهید." },
      correct: false,
      feedback: {
        en: "Excuse me? “Give me a room”? I'm a receptionist, not a vending machine! Try starting with “I'd like…”.",
        fa: "ببخشید؟ «یک اتاق به من بدهید»؟ من مسئول پذیرش‌ام، نه دستگاه فروش خودکار! با «می‌خواستم...» شروع کنید.",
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
        en: "The bathroom? Sure, it's down the hall. But I think you came here to book a room!",
        fa: "سرویس بهداشتی؟ البته، آخر راهرو است. ولی فکر کنم آمده‌اید اتاق رزرو کنید!",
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
      en: "Read your trip notes. Do you need a new room?",
      fa: "یادداشت‌های سفرتان را بخوانید. آیا اتاق جدید لازم دارید؟",
    },
    {
      en: "You already have a reservation, so say that. It's the one that starts with “Good morning”. Shh, don't tell my boss I told you this 🤫",
      fa: "شما از قبل رزرو دارید، پس همین را بگویید. همان که با «Good morning» شروع می‌شود. هیس، به رئیسم نگویید که این را گفتم 🤫",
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
        en: "Another room? You really love our motel! But you already have a reservation. Check your trip notes.",
        fa: "یک اتاق دیگر؟ انگار عاشق متل ما شده‌اید! ولی شما از قبل رزرو دارید. یادداشت‌های سفرتان را ببینید.",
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
        en: "Cancel?! But you just arrived! You want to stay, remember? Check your trip notes.",
        fa: "لغو؟! تازه رسیده‌اید! شما می‌خواهید بمانید، یادتان است؟ یادداشت‌های سفرتان را ببینید.",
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
      en: "Count everyone, yourself too. Say how many people there are and who they are (adults, children...).",
      fa: "همه را بشمارید، خودتان هم. بگویید چند نفرید و چه کسانی (بزرگسال، کودک...).",
    },
    {
      en: "Count the people in your notes and write it like “[number] adults and [number] children”. This is basically cheating, but I like you 😉",
      fa: "افراد یادداشت‌هایتان را بشمارید و این‌طور بنویسید: «[عدد] adults and [عدد] children». این تقریباً تقلب است، ولی من شما را دوست دارم 😉",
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
      en: "Arrive means you come to the motel. Leave means you go home, and that's the wrong one. Fine, fine, there's your answer. Gold star for asking! ⭐",
      fa: "Arrive یعنی به متل می‌رسید. Leave یعنی می‌روید و آن گزینه اشتباه است. باشه، باشه، این هم جواب. به خاطر پرسیدن یک ستاره طلایی! ⭐",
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
      en: "Write a number and the word for the nights of your stay.",
      fa: "یک عدد و کلمه‌ی مربوط به شب‌های اقامتتان را بنویسید.",
    },
    {
      en: "Copy the number of nights from your notes and write “[number] nights”. Shh, don't tell my boss I told you this 🤫",
      fa: "تعداد شب‌ها را از یادداشت‌هایتان بردارید و بنویسید «[عدد] nights». هیس، به رئیسم نگویید که این را گفتم 🤫",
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
      en: "It could be a bathroom, breakfast, Wi-Fi, parking, air conditioning, or a TV. Which one is in your notes?",
      fa: "ممکن است حمام، صبحانه، وای‌فای، پارکینگ، تهویه یا تلویزیون باشد. کدام در یادداشت‌های شماست؟",
    },
    {
      en: "Just write the thing from your notes in a short phrase. This is basically cheating, but I like you 😉",
      fa: "همان چیزی را که در یادداشت‌هایتان است با یک عبارت کوتاه بنویسید. این تقریباً تقلب است، ولی من شما را دوست دارم 😉",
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
      en: "How much money can you spend? It's in your trip notes.",
      fa: "چقدر می‌توانید خرج کنید؟ در یادداشت‌های سفرتان است.",
    },
    {
      en: "Write the amount of money and say that it's for each night.",
      fa: "مبلغ را بنویسید و بگویید برای هر شب است.",
    },
    {
      en: "Copy the number from your notes and write “[number] dollars per night”. Okay, I'm basically spoon-feeding you the answer now 😏",
      fa: "عدد را از یادداشت‌هایتان بردارید و بنویسید «[عدد] dollars per night». خب، الان تقریباً دارم جواب را لقمه می‌کنم برایتان 😏",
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
      en: "You want to know the price. Which two words start a question about money?",
      fa: "می‌خواهید قیمت را بپرسید. کدام دو کلمه یک سؤال درباره‌ی پول را شروع می‌کنند؟",
    },
    {
      en: "It starts with “How much” and ends with “per night?”. Fine, fine, there's your answer. Gold star for asking! ⭐",
      fa: "با «How much» شروع می‌شود و با «per night?» تمام می‌شود. باشه، باشه، این هم جواب. به خاطر پرسیدن یک ستاره طلایی! ⭐",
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
      en: "Read the prices carefully. One is for ONE night, and one is for ALL the nights.",
      fa: "قیمت‌ها را با دقت بخوانید. یکی برای یک شب است و یکی برای همه‌ی شب‌ها.",
    },
    {
      en: "Say thank you and pick the total price, the one for all the nights. Shh, don't tell my boss I told you this 🤫",
      fa: "تشکر کنید و قیمت کل را انتخاب کنید، همان که برای همه‌ی شب‌هاست. هیس، به رئیسم نگویید که این را گفتم 🤫",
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
        en: "Only ${price}? I wish! That is just one night. You are staying {nights} nights. Check the total again.",
        fa: "فقط {price} دلار؟ کاش! این قیمت فقط یک شب است. شما {nights} شب می‌مانید. قیمت کل را دوباره ببینید.",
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
        en: "Too expensive? The price is inside your budget, I promise! Please don't leave. Check your notes.",
        fa: "گران است؟ قول می‌دهم قیمت در بودجه شما بگنجد! لطفاً نروید. یادداشت‌هایتان را ببینید.",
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
      en: "Read your trip notes again. What do they say about another room?",
      fa: "یادداشت‌های سفرتان را دوباره بخوانید. درباره‌ی اتاق دیگر چه می‌گویند؟",
    },
    {
      en: "Another room is OK for you, so say yes. It's the one with “Thank you” at the end. This is basically cheating, but I like you 😉",
      fa: "اتاق دیگر هم برای شما خوب است، پس بله بگویید. همان که آخرش «Thank you» دارد. این تقریباً تقلب است، ولی من شما را دوست دارم 😉",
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
        en: "Only a {preferredType} room? I wish I could make one appear! Your trip notes say another room is OK.",
        fa: "فقط همان اتاق؟ کاش می‌توانستم یکی از هوا بسازم! یادداشت‌های سفر شما می‌گوید اتاق دیگر هم اشکالی ندارد.",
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
        en: "Another motel?! You're breaking my heart! 💔 Room {roomNumber} has everything you need. Try saying yes politely.",
        fa: "متل دیگر؟! دلم را شکستید! 💔 اتاق {roomNumber} همه‌ی چیزهایی که لازم دارید را دارد. مؤدبانه بگویید بله.",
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
      en: "Count yourself too. Write the number of people and who they are (adults, children...).",
      fa: "خودتان را هم بشمارید. تعداد افراد و اینکه چه کسانی هستند (بزرگسال، کودک...) را بنویسید.",
    },
    {
      en: "Count the people in your notes and write “[number] adults and [number] children”. Okay, I'm basically spoon-feeding you the answer now 😏",
      fa: "افراد یادداشت‌هایتان را بشمارید و بنویسید «[عدد] adults and [عدد] children». خب، الان تقریباً دارم جواب را لقمه می‌کنم برایتان 😏",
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
      en: "The motel can't help this time, and that's not the receptionist's fault. What do you say?",
      fa: "این بار متل نمی‌تواند کمک کند و این تقصیر مسئول پذیرش نیست. چه می‌گویید؟",
    },
    {
      en: "Stay polite and thank the receptionist. It's the one with “Thank you” in it. Shh, don't tell my boss I told you this 🤫",
      fa: "مؤدب بمانید و از مسئول پذیرش تشکر کنید. همان که «Thank you» دارد. هیس، به رئیسم نگویید که این را گفتم 🤫",
    },
  ],
  options: [
    {
      text: { en: "Then give me two rooms!", fa: "پس دو اتاق به من بدهید!" },
      correct: false,
      feedback: {
        en: "Two rooms? I wish I had a magic wand! Please stay polite. I'm on your side!",
        fa: "دو اتاق؟ کاش یک عصای جادویی داشتم! لطفاً مؤدب بمانید. من طرف شما هستم!",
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
        en: "Terrible?! Ouch, my feelings! Please stay polite, even when the answer is no.",
        fa: "افتضاح؟! آخ، دلم شکست! لطفاً حتی وقتی جواب منفی است، مؤدب بمانید.",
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
