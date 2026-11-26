<template>
  <main class="desk">
    <section aria-label="Customer" class="desk__scene">
      <div
        aria-label="Customer portrait (placeholder)"
        class="desk__portrait"
        role="img"
      >
        🧑
      </div>
    </section>

    <section aria-live="polite" class="desk__dialogue">
      <div v-for="(line, i) in log" :key="i" class="desk__line">
        <p class="desk__speaker">{{ line.speaker }}</p>
        <p>{{ line.text.en }}</p>
        <p v-if="setup.showPersian && line.text.fa" dir="rtl">
          {{ line.text.fa }}
        </p>
      </div>

      <div v-if="remainingChoices.length" class="desk__choices">
        <RetroButton
          v-for="choice in remainingChoices"
          :key="choice.id"
          @click="ask(choice)"
        >
          {{ choice.label.en }}
          <span
            v-if="setup.showPersian && choice.label.fa"
            class="desk__fa"
            dir="rtl"
          >
            {{ choice.label.fa }}
          </span>
        </RetroButton>
      </div>
    </section>

    <nav aria-label="Desk tools" class="desk__toolbar">
      <RetroButton
        v-for="tool in tools"
        :key="tool.id"
        class="desk__tool"
        @click="activeToolId = tool.id"
      >
        <span aria-hidden="true" class="desk__icon">{{ tool.icon }}</span>
        {{ tool.label }}
      </RetroButton>
    </nav>

    <RetroButton variant="primary" @click="deciding = true"
      >Make a decision</RetroButton
    >

    <RetroSheet
      v-if="activeTool"
      :title="activeTool.title"
      @close="activeToolId = null"
    >
      <DocumentCard v-if="activeTool.id === 'id'" :fields="idFields" />
      <DocumentCard v-else-if="activeTool.id === 'form'" :fields="formFields" />
      <ShortAnswerInput
        v-else-if="activeTool.id === 'note'"
        :expectation="requestExpectation"
        prompt="Write down what the guest needs. Use short words."
        @submitted="typedInputs.push($event)"
      />
      <MotelComputer
        v-else
        :reservations="scenario.reservations"
        :rooms="scenarioRooms"
      />
    </RetroSheet>

    <RetroSheet v-if="deciding" title="Your decision" @close="closeDecision">
      <div v-if="!result" class="stack">
        <h3>What will you do?</h3>
        <RetroButton
          v-for="d in decisions"
          :key="d.value"
          :pressed="chosenDecision === d.value"
          @click="chosenDecision = d.value"
        >
          {{ d.label }}
        </RetroButton>

        <template v-if="needsRoom">
          <h3>Which room?</h3>
          <RetroButton
            v-for="room in scenarioRooms"
            :key="room.id"
            :pressed="chosenRoomId === room.id"
            @click="chosenRoomId = room.id"
          >
            Room {{ room.roomNumber }}
          </RetroButton>
        </template>

        <RetroButton :disabled="!canConfirm" variant="primary" @click="confirm">
          Confirm
        </RetroButton>
      </div>

      <div v-else class="stack">
        <p v-if="result.correct">✅ Good decision! The guest is happy.</p>
        <template v-else>
          <p>❌ Not quite.</p>
          <ul v-if="roomIssues.length">
            <li v-for="reason in roomIssues" :key="reason">
              {{ rejectionMessages[reason] }}
            </li>
          </ul>
        </template>
        <RetroButton v-if="!result.correct" @click="resetDecision"
          >Try again</RetroButton
        >
        <RetroButton
          v-else
          variant="primary"
          @click="router.push({ name: 'menu' })"
        >
          Back to menu
        </RetroButton>
      </div>
    </RetroSheet>
  </main>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import RetroButton from "@/components/retro/RetroButton.vue";
import RetroSheet from "@/components/retro/RetroSheet.vue";
import DocumentCard from "@/features/documents/DocumentCard.vue";
import MotelComputer from "@/features/motel-computer/MotelComputer.vue";
import ShortAnswerInput from "@/features/language/ShortAnswerInput.vue";
import { evaluateDecision } from "@/features/receptionist/evaluateDecision";
import { checkRoom, rejectionMessages } from "@/features/booking/bookingRules";
import { buildRequestExpectation } from "@/features/receptionist/requestExpectation";
import type { AnswerAttempt } from "@/types/language";
import {
  getCustomerById,
  getRoomById,
  getScenarioById,
} from "@/services/content/contentService";
import { useGameSetupStore } from "@/stores/gameSetup";
import type {
  Decision,
  DialogueChoice,
  LocalizedText,
  Room,
} from "@/types/content";

const router = useRouter();
const setup = useGameSetupStore();

const scenario = getScenarioById("straightforward-01");
if (!scenario) throw new Error("Scenario not found");
const customer = getCustomerById(scenario.customerId);

type ToolId = "id" | "form" | "computer" | "note";

// --- Tools (ID, form, computer) ---
const tools: { id: ToolId; label: string; icon: string; title: string }[] = [
  { id: "id", label: "ID", icon: "🪪", title: "Guest ID" },
  { id: "form", label: "Form", icon: "📋", title: "Request form" },
  { id: "computer", label: "Computer", icon: "🖥️", title: "Motel computer" },
  { id: "note", label: "Note", icon: "📝", title: "Booking note" },
];
const activeToolId = ref<ToolId | null>(null);
const activeTool = computed(
  () => tools.find((t) => t.id === activeToolId.value) ?? null,
);

const idFields = computed(() => {
  const id = customer?.idDocument;
  if (!id) return [];
  return [
    { label: "Name", value: id.fullName },
    { label: "Document no.", value: id.documentNumber },
    { label: "Nationality", value: id.nationality },
    { label: "Date of birth", value: id.dateOfBirth },
  ];
});

const formFields = computed(() => {
  const r = scenario.request;
  return [
    { label: "Guests", value: String(r.guestCount) },
    { label: "Check-in", value: r.checkIn },
    { label: "Check-out", value: r.checkOut },
    { label: "Nights", value: String(r.numberOfNights) },
    { label: "Room type", value: r.preferredRoomType },
    {
      label: "Needs",
      value:
        r.requiredFacilities.map((f) => f.replaceAll("_", " ")).join(", ") ||
        "None",
    },
    { label: "Budget", value: `$${r.budgetPerNight} per night` },
    {
      label: "Special requests",
      value: r.specialRequests.join(", ") || "None",
    },
  ];
});

// --- Dialogue ---
const log = ref<{ speaker: string; text: LocalizedText }[]>([
  { speaker: "Guest", text: scenario.openingLine },
]);
const askedIds = ref<string[]>([]); // saved now, used by the report later
const remainingChoices = computed(() =>
  scenario.dialogue.filter((c) => !askedIds.value.includes(c.id)),
);
// const visibleLines = computed(() => log.value.slice(-2));

function ask(choice: DialogueChoice) {
  askedIds.value.push(choice.id);
  log.value.push(
    { speaker: "You", text: choice.label },
    { speaker: "Guest", text: choice.reply },
  );
}

// --- Decision ---
const decisions: { value: Decision; label: string }[] = [
  { value: "approve", label: "Approve the room" },
  { value: "alternative", label: "Offer another room" },
  { value: "clarify", label: "Ask the guest to clarify" },
  { value: "reject", label: "Politely reject" },
];

const scenarioRooms = scenario.roomIds
  .map(getRoomById)
  .filter((room): room is Room => room !== undefined);

const deciding = ref(false);
const chosenDecision = ref<Decision | null>(null);
const chosenRoomId = ref<string | null>(null);
const result = ref<{ correct: boolean } | null>(null);

const needsRoom = computed(
  () =>
    chosenDecision.value === "approve" ||
    chosenDecision.value === "alternative",
);
const canConfirm = computed(
  () =>
    chosenDecision.value !== null &&
    (!needsRoom.value || chosenRoomId.value !== null),
);

const requestExpectation = buildRequestExpectation(scenario.request);
const typedInputs = ref<AnswerAttempt[]>([]); // saved now, used by the report later

function confirm() {
  if (!chosenDecision.value) return;
  result.value = evaluateDecision(
    scenario,
    chosenDecision.value,
    chosenRoomId.value ?? undefined,
  );
}

const roomIssues = computed(() => {
  const room = scenarioRooms.find((r) => r.id === chosenRoomId.value);
  return room
    ? checkRoom(room, scenario.request, scenario.reservations).reasons
    : [];
});

function resetDecision() {
  result.value = null;
  chosenDecision.value = null;
  chosenRoomId.value = null;
}

function closeDecision() {
  deciding.value = false;
  if (!result.value?.correct) resetDecision();
}
</script>

<style scoped>
.desk {
  min-height: 100dvh;
  max-width: 480px;
  margin: 0 auto;
  padding: 12px 12px max(12px, env(safe-area-inset-bottom));
  display: grid;
  grid-template-rows: 1fr auto auto auto;
  gap: 12px;
}

.desk__scene {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
  background: var(--color-surface);
  border: 2px solid;
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light)
    var(--bevel-dark);
}

.desk__portrait {
  font-size: 6rem;
}

.desk__dialogue {
  padding: 12px;
  max-height: 50dvh;
  background: var(--bevel-light);
  border: 2px solid var(--bevel-dark);
  overflow: auto;
}

.desk__line p {
  margin: 0 0 4px;
}

.desk__speaker {
  font-weight: bold;
}

.desk__choices {
  display: grid;
  gap: 8px;
  margin-top: 8px;
  max-height: 32dvh;
  overflow-y: auto;
}

.desk__fa {
  display: block;
}

.desk__toolbar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.desk__tool {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 4px;
  font-size: 0.8rem;
}

.desk__icon {
  font-size: 1.5rem;
}
</style>
