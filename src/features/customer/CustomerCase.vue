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
        <div v-for="(line, i) in log" :key="i" class="guest__line">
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

        <ShortAnswerInput
          v-else-if="currentExpectation"
          :key="stepIndex"
          :expectation="currentExpectation"
          prompt="Your answer"
          @submitted="onTyped"
        />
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
import RequestForm from "@/features/customer/RequestForm.vue";
import {
  buildScriptValues,
  fillTemplate,
} from "@/features/customer/scriptValues";
import ShortAnswerInput from "@/features/language/ShortAnswerInput.vue";
import { buildRequestExpectation } from "@/features/receptionist/requestExpectation";
import { useGameSetupStore } from "@/stores/gameSetup";
import type { CustomerOutcome } from "@/types/campaign";
import type { LocalizedText, Scenario } from "@/types/content";
import type { ChoiceOption } from "@/types/customerMode";
import type { AnswerAttempt } from "@/types/language";
import { addDays, formatOrdinalDate } from "@/utils/dates";

type Phase = "brief" | "form" | "desk" | "done";

const props = defineProps<{ scenario: Scenario }>();
const emit = defineEmits<{ finished: [outcome: CustomerOutcome] }>();

const setup = useGameSetupStore();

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
    formFeedback.value = `Please fill in: ${check.missing.join(", ")}.`;
  } else if (check.wrong.length > 0) {
    formFeedback.value = `Read your trip notes again. These do not match: ${check.wrong.join(", ")}.`;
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
    feedback.value = option.feedback ?? {
      en: "Not quite. Try again.",
      fa: "درست نیست. دوباره تلاش کنید.",
    };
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

function onTyped(attempt: AnswerAttempt) {
  typedInputs.value.push(attempt);
  if (attempt.status === "complete") {
    log.value.push({ speaker: "You", text: { en: attempt.text } });
    advance();
  } else {
    stepMistakes.value++;
  }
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
  background: var(--bevel-light);
  border: 2px solid var(--bevel-dark);
  overflow-y: auto;
}

.guest__line p,
.guest__feedback p {
  margin: 0 0 4px;
}

.guest__speaker {
  font-weight: bold;
}

.guest__feedback {
  color: var(--color-accent);
}

.guest__fa {
  display: block;
}
</style>
