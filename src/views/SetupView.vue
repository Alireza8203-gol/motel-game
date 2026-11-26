<template>
  <main class="screen">
    <RetroPanel title="Game setup">
      <div class="stack">
        <h3>Mode</h3>
        <RetroButton
          v-for="m in modes"
          :key="m.value"
          :pressed="setup.mode === m.value"
          @click="setup.mode = m.value"
        >
          {{ m.label }}
        </RetroButton>

        <h3>Difficulty</h3>
        <RetroButton
          v-for="d in difficulties"
          :key="d.value"
          :pressed="setup.difficulty === d.value"
          @click="setup.difficulty = d.value"
        >
          {{ d.label }}
        </RetroButton>

        <h3>Persian help</h3>
        <RetroButton
          :pressed="setup.showPersian"
          @click="setup.showPersian = !setup.showPersian"
        >
          {{ setup.showPersian ? "On" : "Off" }}
        </RetroButton>

        <RetroButton variant="primary" @click="start">Start shift</RetroButton>
      </div>
    </RetroPanel>
  </main>
</template>

<script lang="ts" setup>
import { useRouter } from "vue-router";
import {
  type Difficulty,
  type Mode,
  useGameSetupStore,
} from "@/stores/gameSetup";
import RetroButton from "@/components/retro/RetroButton.vue";
import RetroPanel from "@/components/retro/RetroPanel.vue";
import { useCampaignStore } from "@/stores/campaign";

const router = useRouter();
const setup = useGameSetupStore();
const campaign = useCampaignStore();

const modes: { value: Mode; label: string }[] = [
  { value: "receptionist", label: "Receptionist" },
  { value: "customer", label: "Customer" },
];

const difficulties: { value: Difficulty; label: string }[] = [
  { value: "easy", label: "Easy" },
  { value: "normal", label: "Normal" },
  { value: "hard", label: "Hard" },
];

function start() {
  campaign.reset();
  router.push({ name: setup.mode });
}
</script>
