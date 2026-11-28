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

    <p class="report__total">
      Short answers typed: <strong>{{ typedCount }}</strong>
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

const props = defineProps<{ outcomes: AnyOutcome[] }>();

const patternLabels: Record<string, string> = {
  straightforward: "Simple booking",
  unavailable_room: "Room not available",
  information_mismatch: "Details did not match",
  no_suitable_option: "No suitable room",
};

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
const typedCount = computed(() =>
  props.outcomes.reduce((sum, o) => sum + o.typedInputs.length, 0),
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
</style>
