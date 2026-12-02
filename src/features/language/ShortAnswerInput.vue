<template>
  <div class="answer">
    <label :for="inputId" class="answer__label">{{ prompt }}</label>
    <input
      :id="inputId"
      v-model="text"
      :disabled="solved"
      autocapitalize="off"
      autocomplete="off"
      class="answer__input"
      enterkeyhint="done"
      spellcheck="false"
      type="text"
      @keydown.enter="submit"
    />
    <RetroButton
      :disabled="!text.trim() || solved"
      variant="primary"
      @click="submit"
    >
      Check
    </RetroButton>

    <p v-if="feedback" class="answer__feedback" role="status">{{ feedback }}</p>
    <p v-if="showExample" class="answer__example">
      Example: {{ expectation.example }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, useId } from "vue";
import RetroButton from "@/components/retro/RetroButton.vue";
import {
  exampleAfterAttempts,
  feedbackDetail,
} from "@/features/difficulty/difficultyRules";
import { recognizer } from "@/services/language/recognizer";
import { useGameSetupStore } from "@/stores/gameSetup";
import type {
  AnswerAttempt,
  Expectation,
  RecognitionResult,
} from "@/types/language";

const props = defineProps<{
  prompt: string;
  expectation: Expectation;
}>();

const emit = defineEmits<{ submitted: [attempt: AnswerAttempt] }>();

const setup = useGameSetupStore();

const inputId = useId();
const text = ref("");
const attempts = ref(0);
const result = ref<RecognitionResult | null>(null);

const solved = computed(() => result.value?.status === "complete");
const showExample = computed(
  () =>
    attempts.value >= exampleAfterAttempts(setup.difficulty) && !solved.value,
);

const feedback = computed(() => {
  const r = result.value;
  if (!r) return "";
  const detail = feedbackDetail(setup.difficulty);
  switch (r.status) {
    case "complete":
      return "✅ Great, that covers everything!";
    case "incomplete":
      if (detail === "full") {
        return `Good start! Still missing: ${r.missing.map((m) => m.label).join(", ")}.`;
      }
      return detail === "general"
        ? "Good start! Something is still missing."
        : "Not complete yet. Try again.";
    case "contradictory":
      if (detail === "full") {
        return `Check the form again. This doesn't match: ${r.contradictions.map((c) => c.label).join(", ")}.`;
      }
      return detail === "general"
        ? "Check the form again. Something doesn't match."
        : "That doesn't match. Try again.";
    case "ambiguous":
      return 'I am not sure I understood. Try short phrases without "no" or "not".';
    default:
      return "I didn't recognise those words. Check your spelling and use short words.";
  }
});

function submit() {
  const value = text.value.trim();
  if (!value || solved.value) return;

  attempts.value++;
  const r = recognizer.recognize(value, props.expectation);
  result.value = r;
  emit("submitted", {
    text: value,
    status: r.status,
    conceptIds: r.matches.map((m) => m.conceptId),
    attempt: attempts.value,
  });
}
</script>

<style scoped>
.answer {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.answer__label {
  font-weight: bold;
}

.answer__input {
  min-height: var(--tap-size);
  padding: 0 12px;
  font: inherit;
  font-size: 1rem;
  color: var(--color-ink);
  background: var(--bevel-light);
  border: 2px solid;
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light)
    var(--bevel-dark);
}

.answer__input:focus-visible {
  outline: 3px solid var(--color-title);
  outline-offset: 2px;
}

.answer__feedback,
.answer__example {
  margin: 0;
}
</style>
