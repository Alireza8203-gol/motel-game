<template>
  <article aria-label="Shift report" class="report">
    <h3 class="report__title">Shift report</h3>

    <p class="report__total">
      Right the first time: <strong>{{ firstTryCount }}</strong> of
      {{ rows.length }}
    </p>

    <ul class="report__list">
      <li v-for="row in rows" :key="row.id" class="report__row">
        <p class="report__name">
          <span aria-hidden="true">{{ row.firstTry ? "✅" : "🔁" }}</span>
          {{ row.name }}
          <span v-if="row.pattern" class="report__pattern">
            · {{ row.pattern }}
          </span>
        </p>
        <p v-for="note in row.notes" :key="note" class="report__note">
          {{ note }}
        </p>
      </li>
    </ul>

    <section v-if="usedWords.length" class="report__section">
      <h4 class="report__heading">Words you used</h4>
      <p class="report__note">{{ usedWords.join(", ") }}</p>
    </section>

    <section v-if="scrambleReview.length" class="report__section">
      <h4 class="report__heading">Sentences to review</h4>
      <ul class="report__list">
        <li v-for="s in scrambleReview" :key="s.exerciseId" class="report__row">
          <p class="report__note">You wrote: “{{ s.wrongAnswers[0] }}”</p>
          <p class="report__name">Correct: {{ s.targetSentence }}</p>
          <p class="report__note">{{ s.explanation.en }}</p>
        </li>
      </ul>
    </section>

    <section v-if="review.length" class="report__section">
      <h4 class="report__heading">Answers to review</h4>
      <ul class="report__list">
        <li v-for="item in review" :key="item.key" class="report__row">
          <p class="report__name">“{{ item.text }}”</p>
          <p class="report__note">{{ item.reason }}</p>
        </li>
      </ul>
      <p v-if="hasUnrecognized" class="report__fineprint">
        “Not recognized” does not always mean your English is wrong. The game
        only knows a limited list of words.
      </p>
    </section>

    <p v-if="totalHints" class="report__total">
      Hints used: <strong>{{ totalHints }}</strong>
    </p>
    <p class="report__total">
      Short answers typed: <strong>{{ attempts.length }}</strong>
    </p>
  </article>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { wasFirstTry } from "@/features/campaign/outcomes";
import {
  getCustomerById,
  getScenarioById,
} from "@/services/content/contentService";
import type { AnyOutcome } from "@/types/campaign";
import type { RecognitionStatus } from "@/types/language";

const props = defineProps<{ outcomes: AnyOutcome[] }>();

const patternLabels: Record<string, string> = {
  straightforward: "Simple booking",
  unavailable_room: "Room not available",
  information_mismatch: "Details did not match",
  no_suitable_option: "No suitable room",
};

const reviewReasons: Record<Exclude<RecognitionStatus, "complete">, string> = {
  incomplete: "Part of the information was missing.",
  contradictory: "This did not match the booking details.",
  ambiguous: "This was not clear enough for the game to decide.",
  unsupported: "The game did not recognize these words.",
};

// "facility.private_bathroom" -> "private bathroom"
function conceptLabel(id: string): string {
  const dot = id.indexOf(".");
  const name = dot >= 0 ? id.slice(dot + 1) : id;
  return name.replaceAll("_", " ");
}

const rows = computed(() =>
  props.outcomes.map((outcome) => {
    const scenario = getScenarioById(outcome.scenarioId);
    const customer = scenario
      ? getCustomerById(scenario.customerId)
      : undefined;
    const notes: string[] = [];

    if ("decisionAttempts" in outcome) {
      // Receptionist Mode
      notes.push(
        outcome.decisionAttempts === 1
          ? "Decision right the first time"
          : `Decision took ${outcome.decisionAttempts} tries`,
      );
      notes.push(`Questions asked: ${outcome.askedChoiceIds.length}`);
    } else {
      // Customer Mode
      notes.push(
        outcome.formChecks === 1
          ? "Form right the first time"
          : `Form checked ${outcome.formChecks} times`,
      );
      notes.push(
        outcome.stepMistakes === 0
          ? "No mistakes in the conversation"
          : `Conversation mistakes: ${outcome.stepMistakes}`,
      );
    }

    if (outcome.hintsUsed) notes.push(`Hints used: ${outcome.hintsUsed}`);

    return {
      id: outcome.scenarioId,
      name: customer?.displayName ?? "Guest",
      pattern: scenario
        ? (patternLabels[scenario.pattern] ?? scenario.pattern)
        : "",
      firstTry: wasFirstTry(outcome),
      notes,
    };
  }),
);

const firstTryCount = computed(
  () => rows.value.filter((r) => r.firstTry).length,
);

const attempts = computed(() => props.outcomes.flatMap((o) => o.typedInputs));

const totalHints = computed(() =>
  props.outcomes.reduce((sum, o) => sum + (o.hintsUsed ?? 0), 0),
);

const scrambleReview = computed(() =>
  props.outcomes
    .flatMap((o) => ("scrambles" in o ? (o.scrambles ?? []) : []))
    .filter((s) => s.wrongAnswers.length > 0),
);

// Only words from answers that were understood (complete or partly complete)
const usedWords = computed(() => {
  const labels = new Set<string>();
  for (const a of attempts.value) {
    if (a.status !== "complete" && a.status !== "incomplete") continue;
    for (const id of a.conceptIds) labels.add(conceptLabel(id));
  }
  return [...labels].sort();
});

// Typed answers that did not succeed (no repeats, at most 5)
const review = computed(() => {
  const seen = new Set<string>();
  const items: { key: string; text: string; reason: string }[] = [];
  for (const a of attempts.value) {
    if (a.status === "complete") continue;
    const key = `${a.status}|${a.text}`;
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({ key, text: a.text, reason: reviewReasons[a.status] });
  }
  return items.slice(0, 5);
});

const hasUnrecognized = computed(() =>
  attempts.value.some((a) => a.status === "unsupported"),
);
</script>

<style scoped>
.report {
  padding: 12px;
  background: #fffdf5;
  border: 1px solid #c9c2ad;
  box-shadow: 2px 2px 0 #c9c2ad;
}

.report__title {
  margin: 0 0 8px;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.report__total {
  margin: 8px 0;
}

.report__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.report__row {
  padding: 8px 0;
  border-top: 1px dashed #c9c2ad;
}

.report__name {
  margin: 0 0 4px;
  font-weight: bold;
}

.report__pattern {
  font-weight: normal;
  font-size: 0.85rem;
}

.report__note {
  margin: 0 0 2px;
  font-size: 0.9rem;
}

.report__section {
  margin-top: 12px;
  padding-top: 8px;
  border-top: 2px solid #c9c2ad;
}

.report__heading {
  margin: 0 0 4px;
}

.report__fineprint {
  margin: 8px 0 0;
  font-size: 0.8rem;
  font-style: italic;
}
</style>
