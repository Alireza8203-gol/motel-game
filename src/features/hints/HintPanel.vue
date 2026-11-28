<template>
  <div class="stack">
    <p v-if="hints.length === 0">There are no hints for this part.</p>

    <template v-else>
      <p>Hints used: {{ used }} of {{ limit }}</p>

      <ol v-if="shown.length" class="hint__list">
        <li v-for="(hint, i) in shown" :key="i">
          <p>{{ hint.en }}</p>
          <p v-if="setup.showPersian && hint.fa" dir="rtl">{{ hint.fa }}</p>
        </li>
      </ol>
      <p v-else>Stuck? The first hint is only a small clue.</p>

      <RetroButton :disabled="!canReveal" @click="emit('reveal')">
        {{ buttonLabel }}
      </RetroButton>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import RetroButton from "@/components/retro/RetroButton.vue";
import { useGameSetupStore } from "@/stores/gameSetup";
import type { LocalizedText } from "@/types/content";

const props = defineProps<{
  hints: LocalizedText[];
  limit: number; // hints allowed in the whole case
  used: number; // hints used in the whole case
  shownCount?: number; // hints revealed for these hints (defaults to `used`)
}>();
const emit = defineEmits<{ reveal: [] }>();

const setup = useGameSetupStore();

const shown = computed(() =>
  props.hints.slice(0, props.shownCount ?? props.used),
);
const canReveal = computed(
  () => props.used < props.limit && shown.value.length < props.hints.length,
);
const buttonLabel = computed(() => {
  if (props.used >= props.limit) return "No hints left";
  if (shown.value.length >= props.hints.length) return "No more hints here";
  return shown.value.length === 0 ? "Show a hint" : "Show a clearer hint";
});
</script>

<style scoped>
.hint__list {
  margin: 0;
  padding-left: 20px;
}
</style>
