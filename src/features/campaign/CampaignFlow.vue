<template>
  <component
    :is="caseComponent"
    v-if="campaign.stage === 'case' && campaign.scenario"
    :key="campaign.scenario.id"
    :scenario="campaign.scenario"
    @finished="campaign.completeCase"
  />

  <main v-else class="screen">
    <RetroPanel v-if="showBriefing && campaign.day" :title="campaign.day.title">
      <div class="stack">
        <template v-if="campaign.day.newRules">
          <h3>New rule</h3>
          <p>{{ campaign.day.newRules.en }}</p>
          <p v-if="setup.showPersian && campaign.day.newRules.fa" dir="rtl">
            {{ campaign.day.newRules.fa }}
          </p>
        </template>
        <p v-else>Welcome to your first day. Take your time.</p>
        <p>Customers today: {{ campaign.day.scenarioIds.length }}</p>
        <RetroButton variant="primary" @click="campaign.startDay()"
          >Start day</RetroButton
        >
      </div>
    </RetroPanel>

    <RetroPanel v-else-if="campaign.stage === 'summary'" title="End of day">
      <div class="stack">
        <p>Customers served: {{ campaign.dayOutcomes.length }}</p>
        <p>
          Right the first time: {{ firstTry }} of
          {{ campaign.dayOutcomes.length }}
        </p>
        <RetroButton variant="primary" @click="campaign.nextDay()">
          {{ campaign.isLastDay ? "Finish" : "Next day" }}
        </RetroButton>
      </div>
    </RetroPanel>

    <RetroPanel
      v-else-if="campaign.stage === 'finished'"
      title="Campaign complete"
    >
      <div class="stack">
        <p>🎉 You finished all the days at The Sunshine Motel!</p>
        <RetroButton variant="primary" @click="router.push({ name: 'menu' })">
          Back to menu
        </RetroButton>
      </div>
    </RetroPanel>
  </main>

  <RetroButton
    v-if="campaign.stage !== 'finished'"
    aria-label="Exit to main menu"
    class="campaign-exit"
    @click="confirmingExit = true"
  >
    ✕ Exit
  </RetroButton>

  <RetroSheet
    v-if="confirmingExit"
    title="Leave the game?"
    @close="confirmingExit = false"
  >
    <div class="stack">
      <p>You will go back to the main menu.</p>
      <p>
        Your progress is saved at the start of each day. If you leave now, you
        will restart today from the beginning.
      </p>
      <RetroButton variant="primary" @click="leave">Leave</RetroButton>
      <RetroButton @click="confirmingExit = false">Keep playing</RetroButton>
    </div>
  </RetroSheet>
</template>

<script lang="ts" setup>
import { useRouter } from "vue-router";
import { computed, ref, watch } from "vue";
import { useCampaignStore } from "@/stores/campaign";
import RetroPanel from "@/components/retro/RetroPanel.vue";
import RetroSheet from "@/components/retro/RetroSheet.vue";
import { wasFirstTry } from "@/features/campaign/outcomes";
import RetroButton from "@/components/retro/RetroButton.vue";
import CustomerCase from "@/features/customer/CustomerCase.vue";
import { type Mode, useGameSetupStore } from "@/stores/gameSetup";
import ReceptionCase from "@/features/receptionist/ReceptionCase.vue";

const props = defineProps<{ mode: Mode }>();

const router = useRouter();
const campaign = useCampaignStore();
const setup = useGameSetupStore();

const confirmingExit = ref(false);

const caseComponent = computed(() =>
  props.mode === "customer" ? CustomerCase : ReceptionCase,
);
const firstTry = computed(
  () => campaign.dayOutcomes.filter(wasFirstTry).length,
);

// The briefing is about receptionist rules, so Customer Mode skips it.
const showBriefing = computed(
  () => props.mode !== "customer" && campaign.stage === "briefing",
);

// Customer Mode: start each day automatically instead of showing the briefing.
watch(
  () => campaign.stage,
  (stage) => {
    if (props.mode === "customer" && stage === "briefing") {
      campaign.startDay();
    }
  },
  { immediate: true },
);

function leave() {
  confirmingExit.value = false;
  router.push({ name: "menu" });
}
</script>

<style scoped>
.campaign-exit {
  position: fixed;
  top: max(8px, env(safe-area-inset-top));
  right: 8px;
  z-index: 5;
  min-height: var(--tap-size);
  font-size: 0.85rem;
}
</style>
