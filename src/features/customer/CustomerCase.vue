<template>
  <main class="guest">
    <template v-if="phase === 'brief'">
      <RetroPanel title="Your trip notes">
        <div class="stack">
          <p>{{ scenario.guestBrief.en }}</p>
          <p v-if="setup.showPersian && scenario.guestBrief.fa" dir="rtl">
            {{ scenario.guestBrief.fa }}
          </p>
          <RetroButton variant="primary" @click="phase = 'form'"
            >Fill in the form</RetroButton
          >
        </div>
      </RetroPanel>
    </template>

    <template v-else-if="phase === 'form'">
      <RetroPanel title="Accommodation request form">
        <div class="stack">
          <RetroButton @click="showNotes = true"
            >Read my trip notes</RetroButton
          >
          <RequestForm :feedback="formFeedback" @submit="submitForm" />
        </div>
      </RetroPanel>
    </template>

    <template v-else-if="phase === 'desk' && step">
      <section aria-label="Receptionist" class="guest__scene">
        <div
          aria-label="Receptionist portrait (placeholder)"
          class="guest__portrait"
          role="img"
        >
          🧑‍💼
        </div>
      </section>

      <section ref="dialogueEl" aria-live="polite" class="guest__dialogue">
        <div
          v-for="(line, i) in log"
          :key="i"
          :class="[
            'guest__line',
            line.speaker === 'You' ? 'guest__line--you' : 'guest__line--other',
          ]"
        >
          <p class="guest__speaker">{{ line.speaker }}</p>
          <p>{{ line.text.en }}</p>
          <p v-if="setup.showPersian && line.text.fa" dir="rtl">
            {{ line.text.fa }}
          </p>
        </div>
        <div v-if="feedback" class="guest__feedback" role="status">
          <p>{{ feedback.en }}</p>
          <p v-if="setup.showPersian && feedback.fa" dir="rtl">
            {{ feedback.fa }}
          </p>
        </div>
      </section>

      <section aria-label="Your reply" class="guest__reply">
        <div v-if="step.kind === 'choice'" class="stack">
          <RetroButton
            v-for="(option, i) in currentOptions"
            :key="i"
            @click="answer(option)"
          >
            {{ option.text.en }}
            <span
              v-if="setup.showPersian && option.text.fa"
              class="guest__fa"
              dir="rtl"
            >
              {{ option.text.fa }}
            </span>
          </RetroButton>
        </div>

        <div v-else-if="step.kind === 'arrival'" class="stack">
          <RetroButton
            v-for="(option, i) in arrivalOptions"
            :key="i"
            @click="answer(option)"
          >
            {{ option.text.en }}
          </RetroButton>
        </div>

        <ScrambleInput
          v-else-if="step.kind === 'scramble'"
          :key="stepIndex"
          :exercise="step.exercise"
          @solved="onScrambled"
        />

        <ShortAnswerInput
          v-else-if="currentExpectation"
          :key="stepIndex"
          :expectation="currentExpectation"
          prompt="Your answer"
          @submitted="onTyped"
        />

        <RetroButton class="guest__hint" @click="showHint = true">
          💡 Hint
        </RetroButton>
      </section>
    </template>

    <RetroPanel v-else title="Well done!">
      <div class="stack">
        <p>You finished this conversation.</p>
        <p>Mistakes: {{ stepMistakes }}</p>
        <RetroButton variant="primary" @click="finish">Continue</RetroButton>
      </div>
    </RetroPanel>

    <RetroSheet
      v-if="showNotes"
      title="Your trip notes"
      @close="showNotes = false"
    >
      <p>{{ scenario.guestBrief.en }}</p>
      <p v-if="setup.showPersian && scenario.guestBrief.fa" dir="rtl">
        {{ scenario.guestBrief.fa }}
      </p>
    </RetroSheet>

    <RetroSheet v-if="showHint" title="Hint" @close="showHint = false">
      <HintPanel
        :hints="stepHints"
        :limit="hintCap"
        :shown-count="stepRevealed"
        :used="hintsUsed"
        @reveal="revealHint"
      />
    </RetroSheet>
  </main>
</template>

<script lang="ts" setup>
import { computed, nextTick, ref, watch } from "vue";
import RetroButton from "@/components/retro/RetroButton.vue";
import RetroPanel from "@/components/retro/RetroPanel.vue";
import RetroSheet from "@/components/retro/RetroSheet.vue";
import { receptionistScripts } from "@/data/customer-mode/scripts";
import {
  checkRequestForm,
  type RequestFormValues,
} from "@/features/customer/formRules";
import { feedbackDetail } from "@/features/difficulty/difficultyRules";
import RequestForm from "@/features/customer/RequestForm.vue";
import {
  buildScriptValues,
  fillTemplate,
} from "@/features/customer/scriptValues";
import { hintLimit } from "@/features/hints/hintRules";
import HintPanel from "@/features/hints/HintPanel.vue";
import ShortAnswerInput from "@/features/language/ShortAnswerInput.vue";
import { buildRequestExpectation } from "@/features/receptionist/requestExpectation";
import { useGameSetupStore } from "@/stores/gameSetup";
import type { CustomerOutcome } from "@/types/campaign";
import type { LocalizedText, Scenario } from "@/types/content";
import type { ChoiceOption, ScrambleResult } from "@/types/customerMode";
import type { AnswerAttempt } from "@/types/language";
import { addDays, formatOrdinalDate } from "@/utils/dates";
import ScrambleInput from "@/features/language/ScrambleInput.vue";

type Phase = "brief" | "form" | "desk" | "done";

const props = defineProps<{ scenario: Scenario }>();
const emit = defineEmits<{ finished: [outcome: CustomerOutcome] }>();

const setup = useGameSetupStore();
const detail = feedbackDetail(setup.difficulty);

// Every customer gets a fresh copy of this component (see :key in CampaignFlow),
// so reading the prop once is safe.
const scenario = props.scenario;
const request = scenario.request;
const values = buildScriptValues(scenario);
const script = receptionistScripts[scenario.pattern];

const phase = ref<Phase>("brief");
const showNotes = ref(false);

// --- Form ---
const formChecks = ref(0);
const formFeedback = ref("");

function submitForm(form: RequestFormValues) {
  formChecks.value++;
  const check = checkRequestForm(form, request);

  if (check.missing.length > 0) {
    formFeedback.value =
      detail === "full"
        ? `Please fill in: ${check.missing.join(", ")}.`
        : "Please fill in every field.";
  } else if (check.wrong.length > 0) {
    formFeedback.value =
      detail === "full"
        ? `Read your trip notes again. These do not match: ${check.wrong.join(", ")}.`
        : detail === "general"
          ? "Read your trip notes again. Some answers do not match."
          : "The form is not right yet. Try again.";
  } else {
    formFeedback.value = "";
    phase.value = "desk";
    enterStep();
  }
}

// --- Conversation ---
const stepIndex = ref(0);
const step = computed(() => script[stepIndex.value]);
const log = ref<{ speaker: string; text: LocalizedText }[]>([]);
const feedback = ref<LocalizedText | null>(null);
const stepMistakes = ref(0);
const typedInputs = ref<AnswerAttempt[]>([]);
const scrambles = ref<ScrambleResult[]>([]);
const dialogueEl = ref<HTMLElement | null>(null);

function enterStep() {
  feedback.value = null;
  const next = script[stepIndex.value];
  if (!next) {
    phase.value = "done";
    return;
  }
  log.value.push({
    speaker: "Receptionist",
    text: fillTemplate(next.receptionist, values),
  });
}

function advance() {
  stepIndex.value++;
  enterStep();
}

function answer(option: ChoiceOption) {
  if (!option.correct) {
    stepMistakes.value++;
    const generic = {
      en: "Not quite. Try again.",
      fa: "درست نیست. دوباره تلاش کنید.",
    };
    feedback.value =
      detail === "minimal" ? generic : (option.feedback ?? generic);
    return;
  }
  log.value.push({ speaker: "You", text: option.text });
  advance();
}

const currentOptions = computed<ChoiceOption[]>(() => {
  const s = step.value;
  if (s?.kind !== "choice") return [];
  return s.options.map((o) => ({
    ...o,
    text: fillTemplate(o.text, values),
    feedback: o.feedback && fillTemplate(o.feedback, values),
  }));
});

// The arrival date: one right answer from the request, two wrong dates
const arrivalOptions: ChoiceOption[] = [
  {
    text: { en: `On ${formatOrdinalDate(request.checkOut)}.` },
    correct: false,
    feedback: {
      en: "That is the day you leave. Check your trip notes.",
      fa: "این روز رفتن شماست. یادداشت‌های سفرتان را ببینید.",
    },
  },
  { text: { en: `On ${formatOrdinalDate(request.checkIn)}.` }, correct: true },
  {
    text: { en: `On ${formatOrdinalDate(addDays(request.checkIn, -1))}.` },
    correct: false,
    feedback: {
      en: "Check the date in your trip notes.",
      fa: "تاریخ را در یادداشت‌های سفرتان ببینید.",
    },
  },
];

const currentExpectation = computed(() => {
  const s = step.value;
  return s?.kind === "typed"
    ? buildRequestExpectation(request, s.topics)
    : null;
});

function onScrambled(result: ScrambleResult) {
  scrambles.value.push(result);
  stepMistakes.value += result.wrongAnswers.length;
  log.value.push({ speaker: "You", text: { en: result.targetSentence } });
  advance();
}

function onTyped(attempt: AnswerAttempt) {
  typedInputs.value.push(attempt);
  if (attempt.status === "complete") {
    log.value.push({ speaker: "You", text: { en: attempt.text } });
    advance();
  } else {
    stepMistakes.value++;
  }
}

// --- Hints ---
// The limit covers the whole conversation; the hint texts belong to each step.
const showHint = ref(false);
const hintCap = hintLimit(setup.difficulty);
const hintsUsed = ref(0);
const revealedByStep = ref<Record<number, number>>({});

const stepHints = computed(() =>
  (step.value?.hints ?? []).map((h) => fillTemplate(h, values)),
);
const stepRevealed = computed(() => revealedByStep.value[stepIndex.value] ?? 0);

function revealHint() {
  revealedByStep.value[stepIndex.value] = stepRevealed.value + 1;
  hintsUsed.value++;
}

watch(
  [log, feedback],
  async () => {
    await nextTick();
    const el = dialogueEl.value;
    if (el) el.scrollTop = el.scrollHeight;
  },
  { deep: true },
);

function finish() {
  emit("finished", {
    scenarioId: scenario.id,
    formChecks: formChecks.value,
    stepMistakes: stepMistakes.value,
    typedInputs: typedInputs.value,
    hintsUsed: hintsUsed.value,
    scrambles: scrambles.value,
  });
}
</script>

<style scoped>
.guest {
  min-height: 100dvh;
  max-width: 480px;
  margin: 0 auto;
  padding: 12px 12px max(12px, env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.guest__scene {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface);
  border: 2px solid;
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light)
    var(--bevel-dark);
}

.guest__portrait {
  font-size: 4rem;
}

.guest__dialogue {
  flex: 1;
  min-height: 120px;
  max-height: 40dvh;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--bevel-light);
  border: 2px solid var(--bevel-dark);
  overflow-y: auto;
}

.guest__line {
  max-width: 85%;
  padding: 6px 10px;
  border: 2px solid var(--bevel-dark);
}

.guest__line p,
.guest__feedback p {
  margin: 0 0 4px;
}

.guest__line p:last-child {
  margin-bottom: 0;
}

.guest__speaker {
  font-size: 0.8rem;
  font-weight: bold;
}

/* Receptionist: left, light paper */
.guest__line--other {
  align-self: flex-start;
  background: #fffdf5;
}

/* You: right, tinted, slides in from the right */
.guest__line--you {
  align-self: flex-end;
  background: #cfe0c3;
  text-align: right;
  animation: guest-slide-in 0.2s ease-out;
}

@keyframes guest-slide-in {
  from {
    opacity: 0;
    transform: translateX(24px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .guest__line--you {
    animation: none;
  }
}

.guest__feedback {
  color: var(--color-accent);
}

.guest__reply {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.guest__hint {
  align-self: flex-start;
}

.guest__fa {
  display: block;
}
</style>
