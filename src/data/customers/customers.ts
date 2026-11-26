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
  {
    id: "customer-luca",
    displayName: "Luca Bianchi",
    portrait: "/assets/characters/luca-neutral.png",
    idDocument: {
      fullName: "Luca Bianchi",
      documentNumber: "IT-0000000",
      nationality: "Italian",
      dateOfBirth: "1985-09-03",
    },
  },
  {
    id: "customer-sara",
    displayName: "Sara Lindqvist",
    portrait: "/assets/characters/sara-neutral.png",
    idDocument: {
      fullName: "Sara Lindqvist",
      documentNumber: "SE-0000000",
      nationality: "Swedish",
      dateOfBirth: "1994-01-22",
    },
  },
  {
    id: "customer-omar",
    displayName: "Omar Haddad",
    portrait: "/assets/characters/omar-neutral.png",
    idDocument: {
      fullName: "Omar Haddad",
      documentNumber: "CA-0000000",
      nationality: "Canadian",
      dateOfBirth: "1978-11-30",
    },
  },
  {
    id: "customer-mia",
    displayName: "Mia Tanaka",
    portrait: "/assets/characters/mia-neutral.png",
    idDocument: {
      fullName: "Mia Tanaka",
      documentNumber: "JP-0000000",
      nationality: "Japanese",
      dateOfBirth: "2000-07-08",
    },
  },
];
