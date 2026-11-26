import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it } from "vitest";
import { useCampaignStore } from "@/stores/campaign";

const outcome = (scenarioId: string, decisionAttempts = 1) => ({
  scenarioId,
  decisionAttempts,
  askedChoiceIds: [],
  typedInputs: [],
});

describe("campaign store", () => {
  beforeEach(() => setActivePinia(createPinia()));

  it("starts with the day 1 briefing", () => {
    const campaign = useCampaignStore();
    expect(campaign.stage).toBe("briefing");
    expect(campaign.day?.dayNumber).toBe(1);
  });

  it("plays through a day and shows the summary", () => {
    const campaign = useCampaignStore();
    campaign.startDay();
    expect(campaign.scenario?.id).toBe("straightforward-01");

    campaign.completeCase(outcome("straightforward-01"));
    expect(campaign.stage).toBe("case");
    expect(campaign.scenario?.id).toBe("straightforward-02");

    campaign.completeCase(outcome("straightforward-02", 2));
    expect(campaign.stage).toBe("summary");
    expect(campaign.dayOutcomes).toHaveLength(2);
  });

  it("finishes after the last day", () => {
    const campaign = useCampaignStore();
    for (let guard = 0; guard < 30 && campaign.stage !== "finished"; guard++) {
      if (campaign.stage === "briefing") campaign.startDay();
      else if (campaign.stage === "case")
        campaign.completeCase(outcome(campaign.scenario!.id));
      else campaign.nextDay();
    }
    expect(campaign.stage).toBe("finished");
    expect(campaign.outcomes).toHaveLength(5);
  });
});
