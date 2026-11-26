import type { CustomerProfile } from "@/types/content";

export const customers: CustomerProfile[] = [
  {
    id: "customer-emma",
    displayName: "Emma Carter",
    portrait: "/assets/characters/emma-neutral.png",
    idDocument: {
      fullName: "Emma Carter",
      documentNumber: "GB-0000000",
      nationality: "British",
      dateOfBirth: "1990-04-12",
    },
  },
];
