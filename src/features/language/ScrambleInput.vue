<template>
  <div class="scramble">
    <p class="scramble__label">Put the words in order</p>

    <div aria-label="Your sentence" class="scramble__row">
      <RetroButton
        v-for="(tokenIndex, pos) in chosen"
        :key="`chosen-${pos}`"
        @click="remove(pos)"
      >
        {{ exercise.tokens[tokenIndex] }}
      </RetroButton>
      <span v-if="chosen.length === 0" class="scramble__empty">
        Tap the words below
      </span>
    </div>

    <div aria-label="Words" class="scramble__row">
      <RetroButton
        v-for="(token, i) in exercise.tokens"
        :key="`bank-${i}`"
        :disabled="chosen.includes(i)"
        @click="add(i)"
      >
        {{ token }}
      </RetroButton>
    </div>

    <p v-if="feedback" class="scramble__feedback" role="status">
      {{ feedback }}
    </p>

    <RetroButton
      :disabled="chosen.length !== exercise.tokens.length"
      variant="primary"
      @click="check"
    >
      Check
    </RetroButton>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import RetroButton from "@/components/retro/RetroButton.vue";
import { isAcceptedOrder, joinTokens } from "@/features/language/scramble";
import type { ScrambleExercise, ScrambleResult } from "@/types/customerMode";

const props = defineProps<{ exercise: ScrambleExercise }>();
const emit = defineEmits<{ solved: [result: ScrambleResult] }>();

// Positions in exercise.tokens (not the words, so repeated words still work)
const chosen = ref<number[]>([]);
const wrongAnswers = ref<string[]>([]);
const feedback = ref("");

function add(index: number) {
  if (chosen.value.includes(index)) return;
  chosen.value.push(index);
  feedback.value = "";
}

function remove(position: number) {
  chosen.value.splice(position, 1);
  feedback.value = "";
}

function check() {
  const words = chosen.value.map((i) => props.exercise.tokens[i] ?? "");

  if (isAcceptedOrder(words, props.exercise.acceptedOrders)) {
    emit("solved", {
      exerciseId: props.exercise.id,
      targetSentence: props.exercise.targetSentence,
      explanation: props.exercise.explanation,
      wrongAnswers: wrongAnswers.value,
    });
    return;
  }

  wrongAnswers.value.push(joinTokens(words));
  feedback.value = "Not quite. Check the word order and try again.";
  chosen.value = [];
}
</script>

<style scoped>
.scramble {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.scramble__label {
  margin: 0;
  font-weight: bold;
}

.scramble__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-height: var(--tap-size);
  padding: 8px;
  background: var(--bevel-light);
  border: 2px solid var(--bevel-dark);
}

.scramble__empty {
  align-self: center;
  font-style: italic;
}

.scramble__feedback {
  margin: 0;
  color: var(--color-accent);
}
</style>
