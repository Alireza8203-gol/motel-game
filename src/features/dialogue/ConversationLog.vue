<template>
  <ol aria-label="Conversation so far" class="log">
    <li
      v-for="(line, i) in lines"
      :key="i"
      :class="[
        'log__line',
        line.speaker === 'You' ? 'log__line--you' : 'log__line--other',
        line.kind ? `log__line--${line.kind}` : '',
      ]"
    >
      <p class="log__speaker">{{ line.speaker }}</p>
      <p>{{ line.text.en }}</p>
      <p v-if="setup.showPersian && line.text.fa" dir="rtl">
        {{ line.text.fa }}
      </p>
    </li>
    <li ref="endEl" aria-hidden="true"></li>
  </ol>
</template>

<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { useGameSetupStore } from "@/stores/gameSetup";
import type { ChatLine } from "@/types/dialogue";

defineProps<{ lines: ChatLine[] }>();

const setup = useGameSetupStore();
const endEl = ref<HTMLElement | null>(null);

onMounted(() => endEl.value?.scrollIntoView({ block: "end" }));
</script>

<style scoped>
.log {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.log__line {
  max-width: 85%;
  padding: 6px 10px;
  border: 2px solid var(--bevel-dark);
}

.log__line p {
  margin: 0 0 4px;
}

.log__line p:last-child {
  margin-bottom: 0;
}

.log__speaker {
  font-size: 0.8rem;
  font-weight: bold;
}

.log__line--other {
  align-self: flex-start;
  background: #fffdf5;
}

.log__line--hint {
  background: #fff4c2;
}

.log__line--reaction {
  background: #ffe6d9;
}

.log__line--you {
  align-self: flex-end;
  background: #cfe0c3;
  text-align: right;
}
</style>
