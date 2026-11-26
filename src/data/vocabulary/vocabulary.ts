import type { VocabularyConcept } from "@/types/language";

export const vocabulary: VocabularyConcept[] = [
  // People
  {
    id: "person.guest",
    label: "guest",
    category: "person",
    countable: true,
    terms: ["guest", "person"],
  },
  {
    id: "person.adult",
    label: "adult",
    category: "person",
    countable: true,
    terms: ["adult", "grown up"],
  },
  {
    id: "person.child",
    label: "child",
    category: "person",
    countable: true,
    terms: ["child", "kid"],
  },
  {
    id: "person.spouse",
    label: "spouse",
    category: "person",
    terms: ["wife", "husband", "spouse", "partner"],
  },

  // Time and money
  {
    id: "time.night",
    label: "night",
    category: "time",
    countable: true,
    terms: ["night"],
  },
  {
    id: "money.dollar",
    label: "dollar",
    category: "money",
    countable: true,
    terms: ["dollar", "usd", "buck"],
  },

  // Room types
  {
    id: "room_type.single",
    label: "single room",
    category: "room_type",
    group: "room_type",
    terms: ["single room", "single"],
  },
  {
    id: "room_type.double",
    label: "double room",
    category: "room_type",
    group: "room_type",
    terms: ["double room", "double"],
  },
  {
    id: "room_type.twin",
    label: "twin room",
    category: "room_type",
    group: "room_type",
    terms: ["twin room", "twin"],
  },
  {
    id: "room_type.family",
    label: "family room",
    category: "room_type",
    group: "room_type",
    terms: ["family room", "family"],
  },
  {
    id: "room_type.suite",
    label: "suite",
    category: "room_type",
    group: "room_type",
    terms: ["suite"],
  },

  // Beds
  {
    id: "bed.king_size",
    label: "king-size bed",
    category: "bed",
    group: "bed",
    terms: ["king size bed", "king bed", "king size"],
  },
  {
    id: "bed.double",
    label: "double bed",
    category: "bed",
    group: "bed",
    terms: ["double bed"],
  },
  {
    id: "bed.single",
    label: "single bed",
    category: "bed",
    group: "bed",
    terms: ["single bed"],
  },

  // Facilities (ids must match the Facility type: 'facility.' + name)
  {
    id: "facility.private_bathroom",
    label: "private bathroom",
    category: "facility",
    terms: [
      "private bathroom",
      "own bathroom",
      "en suite bathroom",
      "en suite",
      "ensuite",
    ],
  },
  {
    id: "facility.air_conditioning",
    label: "air conditioning",
    category: "facility",
    terms: ["air conditioning", "air conditioner", "aircon", "ac"],
  },
  {
    id: "facility.wifi",
    label: "Wi-Fi",
    category: "facility",
    terms: ["wifi", "wi fi", "internet", "wireless internet"],
  },
  {
    id: "facility.breakfast",
    label: "breakfast",
    category: "facility",
    terms: ["breakfast"],
  },
  {
    id: "facility.tv",
    label: "TV",
    category: "facility",
    terms: ["tv", "television"],
  },
  {
    id: "facility.parking",
    label: "parking",
    category: "facility",
    terms: ["parking", "parking space", "car park"],
  },
];
