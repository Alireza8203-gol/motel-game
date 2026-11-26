import { rooms } from "@/data/rooms/rooms";
import { customers } from "@/data/customers/customers";
import { scenarios } from "@/data/scenarios/scenarios";
import { campaignDays } from "@/data/campaigns/campaign";
import type {
  CampaignDay,
  CustomerProfile,
  Room,
  Scenario,
} from "@/types/content";

export function getRooms(): Room[] {
  return rooms;
}

export function getRoomById(id: string): Room | undefined {
  return rooms.find((r) => r.id === id);
}

export function getCustomerById(id: string): CustomerProfile | undefined {
  return customers.find((c) => c.id === id);
}

export function getScenarios(): Scenario[] {
  return scenarios;
}

export function getScenarioById(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id);
}

export function getCampaignDays(): CampaignDay[] {
  return campaignDays;
}

export function getCampaignDay(dayNumber: number): CampaignDay | undefined {
  return campaignDays.find((d) => d.dayNumber === dayNumber);
}
