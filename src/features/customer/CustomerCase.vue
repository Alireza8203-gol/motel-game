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
      <section
        aria-label="Receptionist"
        aria-live="polite"
        class="guest__scene"
      >
        <SpeechBubble
          v-if="bubbleLine"
          :key="log.length"
          :kind="bubbleLine.kind ?? 'say'"
          :speaker="bubbleLine.speaker"
          :text="bubbleLine.text"
          @typing="talking = $event"
        />
        <CharacterPortrait
          :mood="receptionistMood"
          :talking="talking"
          character="receptionist"
          emoji="🧑‍💼"
          label="Receptionist"
        />
      </section>

      <section aria-label="Your reply" class="guest__reply">
        <p
          v-if="bubbleLine && bubbleLine.kind && bubbleLine.kind !== 'say'"
          class="guest__question"
        >
          <strong>Question:</strong> {{ question.en }}
        </p>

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

        <div class="guest__tools">
          <RetroButton :disabled="hintsLeft <= 0" @click="askHint">
            💡 Hint ({{ hintsLeft }})
          </RetroButton>
          <RetroButton @click="showLog = true">📜 Log</RetroButton>
        </div>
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

    <RetroSheet v-if="showLog" title="Conversation" @close="showLog = false">
      <ConversationLog :lines="log" />
    </RetroSheet>
  </main>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";
import RetroButton from "@/components/retro/RetroButton.vue";
import RetroPanel from "@/components/retro/RetroPanel.vue";
import RetroSheet from "@/components/retro/RetroSheet.vue";
import { receptionistScripts } from "@/data/customer-mode/scripts";
import {
  checkRequestForm,
  type RequestFormValues,
} from "@/features/customer/formRules";
import RequestForm from "@/features/customer/RequestForm.vue";
import {
  buildScriptValues,
  fillTemplate,
} from "@/features/customer/scriptValues";
import { feedbackDetail } from "@/features/difficulty/difficultyRules";
import CharacterPortrait from "@/features/dialogue/CharacterPortrait.vue";
import ConversationLog from "@/features/dialogue/ConversationLog.vue";
import SpeechBubble from "@/features/dialogue/SpeechBubble.vue";
import { hintLimit } from "@/features/hints/hintRules";
import ScrambleInput from "@/features/language/ScrambleInput.vue";
import ShortAnswerInput from "@/features/language/ShortAnswerInput.vue";
import { buildRequestExpectation } from "@/features/receptionist/requestExpectation";
import { useGameSetupStore } from "@/stores/gameSetup";
import type { CustomerOutcome } from "@/types/campaign";
import type { Scenario } from "@/types/content";
import type { ChoiceOption, ScrambleResult } from "@/types/customerMode";
import type { ChatLine } from "@/types/dialogue";
import type { AnswerAttempt } from "@/types/language";
import { addDays, formatOrdinalDate } from "@/utils/dates";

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
const log = ref<ChatLine[]>([]);
const showLog = ref(false);
const talking = ref(false);
const stepMistakes = ref(0);
const typedInputs = ref<AnswerAttempt[]>([]);
const scrambles = ref<ScrambleResult[]>([]);

// The bubble shows the receptionist's latest line (a question, hint or reaction)
const bubbleLine = computed(() =>
  [...log.value].reverse().find((l) => l.speaker !== "You"),
);
const receptionistMood = computed(() =>
  bubbleLine.value?.kind === "reaction" ? "confused" : "neutral",
);

// The current question, kept visible while a hint or reaction is in the bubble
const question = computed(() =>
  step.value ? fillTemplate(step.value.receptionist, values) : { en: "" },
);

function enterStep() {
  const next = script[stepIndex.value];
  if (!next) {
    phase.value = "done";
    return;
  }
  log.value.push({
    speaker: "Receptionist",
    kind: "say",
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
    log.value.push({
      speaker: "Receptionist",
      kind: "reaction",
      text: detail === "minimal" ? generic : (option.feedback ?? generic),
    });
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
// The receptionist says each hint in the bubble.
const hintCap = hintLimit(setup.difficulty);
const hintsUsed = ref(0);
const revealedByStep = ref<Record<number, number>>({});

const hintsLeft = computed(() => hintCap - hintsUsed.value);
const stepHints = computed(() =>
  (step.value?.hints ?? []).map((h) => fillTemplate(h, values)),
);
const stepRevealed = computed(() => revealedByStep.value[stepIndex.value] ?? 0);

function askHint() {
  if (hintsLeft.value <= 0) return;
  const shown = stepRevealed.value;
  const next = stepHints.value[shown];

  if (!next) {
    // No clearer hint exists for this step: no hint is used up
    log.value.push({
      speaker: "Receptionist",
      kind: "hint",
      text: {
        en: "Sorry, I can't give you a clearer hint than that.",
        fa: "متأسفم، واضح‌تر از این نمی‌توانم راهنمایی کنم.",
      },
    });
    return;
  }

  revealedByStep.value[stepIndex.value] = shown + 1;
  hintsUsed.value++;
  log.value.push({ speaker: "Receptionist", kind: "hint", text: next });
}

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

/* Top padding keeps the bubble clear of the Exit button */
.guest__scene {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: calc(var(--tap-size) - 4px) 12px 12px;
  background: var(--color-surface);
  border: 2px solid;
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light)
    var(--bevel-dark);
}

.guest__reply {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.guest__question {
  margin: 0;
  font-size: 0.9rem;
}

.guest__tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.guest__fa {
  display: block;
}
</style>
