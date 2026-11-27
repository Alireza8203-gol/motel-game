<template>
  <main class="screen">
    <RetroPanel title="The Sunshine Motel">
      <div class="stack">
        <p>Welcome! Learn English at the reception desk.</p>
        <RetroButton v-if="canContinue" variant="primary" @click="continueGame">
          Continue
        </RetroButton>
        <RetroButton
          :variant="canContinue ? 'default' : 'primary'"
          @click="router.push({ name: 'setup' })"
        >
          Start game
        </RetroButton>
        <RetroButton @click="router.push({ name: 'teacher-login' })"
          >I'm a teacher</RetroButton
        >
      </div>
    </RetroPanel>
  </main>
</template>

<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import RetroButton from "@/components/retro/RetroButton.vue";
import RetroPanel from "@/components/retro/RetroPanel.vue";
import { loadCheckpoint } from "@/services/storage/checkpointStorage";
import { useCampaignStore } from "@/stores/campaign";

const router = useRouter();
const campaign = useCampaignStore();
const canContinue = ref(false);

onMounted(async () => {
  canContinue.value = (await loadCheckpoint()) !== null;
});

async function continueGame() {
  const mode = await campaign.resume();
  if (mode) router.push({ name: mode });
}
</script>
