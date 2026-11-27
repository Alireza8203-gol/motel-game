import { defineStore } from "pinia";
import { computed, ref } from "vue";
import {
  getCampaignDays,
  getScenarioById,
} from "@/services/content/contentService";
import {
  clearCheckpoint,
  loadCheckpoint,
  saveCheckpoint,
} from "@/services/storage/checkpointStorage";
import { type Mode, useGameSetupStore } from "@/stores/gameSetup";
import type { AnyOutcome } from "@/types/campaign";

type Stage = "briefing" | "case" | "summary" | "finished";

export const useCampaignStore = defineStore("campaign", () => {
  const days = getCampaignDays();
  const dayIndex = ref(0);
  const caseIndex = ref(0);
  const stage = ref<Stage>("briefing");
  const outcomes = ref<AnyOutcome[]>([]);

  const day = computed(() => days[dayIndex.value]);
  const isLastDay = computed(() => dayIndex.value >= days.length - 1);
  const scenario = computed(() => {
    const id = day.value?.scenarioIds[caseIndex.value];
    return id ? getScenarioById(id) : undefined;
  });
  const dayOutcomes = computed(() =>
    outcomes.value.filter((o) => day.value?.scenarioIds.includes(o.scenarioId)),
  );

  function reset() {
    dayIndex.value = 0;
    caseIndex.value = 0;
    outcomes.value = [];
    stage.value = "briefing";
  }

  function startDay() {
    caseIndex.value = 0;
    stage.value = "case";
  }

  function completeCase(outcome: AnyOutcome) {
    outcomes.value.push(outcome);
    caseIndex.value++;
    if (!day.value || caseIndex.value >= day.value.scenarioIds.length) {
      stage.value = "summary";
    }
  }

  function nextDay() {
    if (isLastDay.value) {
      stage.value = "finished";
      void clearCheckpoint();
      return;
    }
    dayIndex.value++;
    caseIndex.value = 0;
    stage.value = "briefing";
    void saveCheckpoint({
      nextDayIndex: dayIndex.value,
      mode: useGameSetupStore().mode,
      outcomes: outcomes.value,
    });
  }

  // Returns the mode to continue in, or null if there is nothing to continue
  async function resume(): Promise<Mode | null> {
    const checkpoint = await loadCheckpoint();
    if (!checkpoint || checkpoint.nextDayIndex >= days.length) return null;
    dayIndex.value = checkpoint.nextDayIndex;
    caseIndex.value = 0;
    outcomes.value = checkpoint.outcomes;
    stage.value = "briefing";
    useGameSetupStore().mode = checkpoint.mode;
    return checkpoint.mode;
  }

  return {
    stage,
    day,
    scenario,
    isLastDay,
    outcomes,
    dayOutcomes,
    reset,
    startDay,
    completeCase,
    nextDay,
    resume,
  };
});
