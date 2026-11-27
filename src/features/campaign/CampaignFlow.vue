<template>
  <component
    :is="caseComponent"
    v-if="campaign.stage === 'case' && campaign.scenario"
    :key="campaign.scenario.id"
    :scenario="campaign.scenario"
    @finished="campaign.completeCase"
  />

  <main v-else class="screen">
    <RetroPanel
      v-if="campaign.stage === 'briefing' && campaign.day"
      :title="campaign.day.title"
    >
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
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import RetroButton from "@/components/retro/RetroButton.vue";
import RetroPanel from "@/components/retro/RetroPanel.vue";
import { wasFirstTry } from "@/features/campaign/outcomes";
import CustomerCase from "@/features/customer/CustomerCase.vue";
import ReceptionCase from "@/features/receptionist/ReceptionCase.vue";
import { useCampaignStore } from "@/stores/campaign";
import { type Mode, useGameSetupStore } from "@/stores/gameSetup";

const props = defineProps<{ mode: Mode }>();

const router = useRouter();
const campaign = useCampaignStore();
const setup = useGameSetupStore();

const caseComponent = computed(() =>
  props.mode === "customer" ? CustomerCase : ReceptionCase,
);
const firstTry = computed(
  () => campaign.dayOutcomes.filter(wasFirstTry).length,
);
</script>
