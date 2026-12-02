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
      <p class="desk__name">{{ customer?.displayName }}</p>
    </section>

    <section aria-live="polite" class="desk__dialogue">
      <div class="desk__log">
        <div
          v-for="(line, i) in log"
          :key="i"
          :class="[
            'desk__line',
            line.speaker === 'You' ? 'desk__line--you' : 'desk__line--guest',
          ]"
        >
          <p class="desk__speaker">{{ line.speaker }}</p>
          <p>{{ line.text.en }}</p>
          <p v-if="setup.showPersian && line.text.fa" dir="rtl">
            {{ line.text.fa }}
          </p>
        </div>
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
      <DocumentCard
        v-else-if="activeTool.id === 'confirmation'"
        :fields="confirmationFields"
      />
      <ShortAnswerInput
        v-else-if="activeTool.id === 'note'"
        :expectation="requestExpectation"
        prompt="Write down what the guest needs. Use short words."
        @submitted="typedInputs.push($event)"
      />
      <HintPanel
        v-else-if="activeTool.id === 'hint'"
        :hints="scenario.hints"
        :limit="hintCap"
        :used="hintsUsed"
        @reveal="hintsUsed++"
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
          <template v-if="detail === 'full'">
            <ul v-if="roomIssues.length">
              <li v-for="reason in roomIssues" :key="reason">
                {{ rejectionMessages[reason] }}
              </li>
            </ul>
            <p v-if="typeHint">{{ typeHint }}</p>
          </template>
          <p v-else-if="detail === 'general'">
            Check the room on the computer and read the guest's request again.
          </p>
        </template>
        <RetroButton v-if="!result.correct" @click="resetDecision"
          >Try again</RetroButton
        >
        <RetroButton v-else variant="primary" @click="finish"
          >Continue</RetroButton
        >
      </div>
    </RetroSheet>
  </main>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";
import HintPanel from "@/features/hints/HintPanel.vue";
import { hintLimit } from "@/features/hints/hintRules";
import RetroSheet from "@/components/retro/RetroSheet.vue";
import RetroButton from "@/components/retro/RetroButton.vue";
import DocumentCard from "@/features/documents/DocumentCard.vue";
import ShortAnswerInput from "@/features/language/ShortAnswerInput.vue";
import MotelComputer from "@/features/motel-computer/MotelComputer.vue";
import { evaluateDecision } from "@/features/receptionist/evaluateDecision";
import { feedbackDetail } from "@/features/difficulty/difficultyRules";
import { checkRoom, rejectionMessages } from "@/features/booking/bookingRules";
import { buildRequestExpectation } from "@/features/receptionist/requestExpectation";
import {
  getCustomerById,
  getRoomById,
} from "@/services/content/contentService";
import { useGameSetupStore } from "@/stores/gameSetup";
import type { CaseOutcome } from "@/types/campaign";
import type {
  Decision,
  DialogueChoice,
  FormFieldKey,
  LocalizedText,
  Room,
  Scenario,
} from "@/types/content";
import type { AnswerAttempt } from "@/types/language";

type ToolId = "id" | "form" | "confirmation" | "computer" | "note" | "hint";

const props = defineProps<{ scenario: Scenario }>();
const emit = defineEmits<{ finished: [outcome: CaseOutcome] }>();

const setup = useGameSetupStore();
const detail = feedbackDetail(setup.difficulty);

// The parent gives every customer a fresh copy of this component (using :key),
// so reading the prop once here is safe.
const scenario = props.scenario;
const customer = getCustomerById(scenario.customerId);
const scenarioRooms = scenario.roomIds
  .map(getRoomById)
  .filter((room): room is Room => room !== undefined);

// --- Tools ---
const tools: { id: ToolId; label: string; icon: string; title: string }[] = [
  { id: "id", label: "ID", icon: "🪪", title: "Guest ID" },
  { id: "form", label: "Form", icon: "📋", title: "Request form" },
  ...(scenario.confirmation
    ? [
        {
          id: "confirmation" as const,
          label: "Booking",
          icon: "📄",
          title: "Reservation confirmation",
        },
      ]
    : []),
  { id: "computer", label: "Computer", icon: "🖥️", title: "Motel computer" },
  // Not for mismatch cases: the guest count is disputed, so there is nothing certain to write down
  ...(scenario.pattern !== "information_mismatch"
    ? [
        {
          id: "note" as const,
          label: "Note",
          icon: "📝",
          title: "Booking note",
        },
      ]
    : []),
  { id: "hint", label: "Hint", icon: "💡", title: "Hint" },
];

const activeToolId = ref<ToolId | null>(null);
const activeTool = computed(
  () => tools.find((t) => t.id === activeToolId.value) ?? null,
);

const idFields = customer
  ? [
      { label: "Name", value: customer.idDocument.fullName },
      { label: "Document no.", value: customer.idDocument.documentNumber },
      { label: "Nationality", value: customer.idDocument.nationality },
      { label: "Date of birth", value: customer.idDocument.dateOfBirth },
    ]
  : [];

const blanks = new Set<FormFieldKey>(scenario.blankFormFields ?? []);
const field = (key: FormFieldKey, label: string, value: string) => ({
  label,
  value: blanks.has(key) ? "(blank)" : value,
});

const r = scenario.request;
const formFields = [
  field("guestCount", "Guests", String(r.guestCount)),
  field("checkIn", "Check-in", r.checkIn),
  field("checkOut", "Check-out", r.checkOut),
  field("numberOfNights", "Nights", String(r.numberOfNights)),
  { label: "Room type", value: r.preferredRoomType },
  field(
    "requiredFacilities",
    "Needs",
    r.requiredFacilities.map((f) => f.replaceAll("_", " ")).join(", ") ||
      "None",
  ),
  field("budgetPerNight", "Budget", `$${r.budgetPerNight} per night`),
  { label: "Special requests", value: r.specialRequests.join(", ") || "None" },
];

const confirmationFields = scenario.confirmation
  ? [
      { label: "Reference", value: scenario.confirmation.reference },
      { label: "Name", value: scenario.confirmation.guestName },
      {
        label: "Room",
        value: getRoomById(scenario.confirmation.roomId)?.roomNumber ?? "?",
      },
      { label: "Guests", value: String(scenario.confirmation.guestCount) },
      { label: "Check-in", value: scenario.confirmation.checkIn },
      { label: "Check-out", value: scenario.confirmation.checkOut },
    ]
  : [];

// --- Booking note (typed answer) ---
const requestExpectation = buildRequestExpectation(scenario.request);
const typedInputs = ref<AnswerAttempt[]>([]);

// --- Hints ---
const hintsUsed = ref(0);
const hintCap = hintLimit(setup.difficulty);

// --- Dialogue ---
const log = ref<{ speaker: string; text: LocalizedText }[]>([
  { speaker: "Guest", text: scenario.openingLine },
]);
const askedIds = ref<string[]>([]);
const remainingChoices = computed(() =>
  scenario.dialogue.filter((c) => !askedIds.value.includes(c.id)),
);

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

const deciding = ref(false);
const chosenDecision = ref<Decision | null>(null);
const chosenRoomId = ref<string | null>(null);
const result = ref<{ correct: boolean } | null>(null);
const decisionAttempts = ref(0);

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

const chosenRoom = computed(() =>
  scenarioRooms.find((room) => room.id === chosenRoomId.value),
);

const roomIssues = computed(() =>
  chosenRoom.value
    ? checkRoom(chosenRoom.value, scenario.request, scenario.reservations)
        .reasons
    : [],
);

// The room works, but the decision type is wrong (approve vs alternative)
const typeHint = computed(() => {
  const room = chosenRoom.value;
  if (!room || roomIssues.value.length > 0) return "";
  const sameType = room.roomType === scenario.request.preferredRoomType;
  if (chosenDecision.value === "approve" && !sameType) {
    return "That room is not the type the guest asked for. Try offering it as an alternative.";
  }
  if (chosenDecision.value === "alternative" && sameType) {
    return "That is the room type the guest asked for, so you can approve it.";
  }
  return "";
});

function confirm() {
  if (!chosenDecision.value) return;
  decisionAttempts.value++;
  result.value = evaluateDecision(
    scenario,
    chosenDecision.value,
    chosenRoomId.value ?? undefined,
  );
}

function resetDecision() {
  result.value = null;
  chosenDecision.value = null;
  chosenRoomId.value = null;
}

function closeDecision() {
  deciding.value = false;
  if (!result.value?.correct) resetDecision();
}

function finish() {
  emit("finished", {
    scenarioId: scenario.id,
    decisionAttempts: decisionAttempts.value,
    askedChoiceIds: askedIds.value,
    typedInputs: typedInputs.value,
    hintsUsed: hintsUsed.value,
  });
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
  flex-direction: column;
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

.desk__name {
  margin: 0 0 8px;
  font-weight: bold;
}

.desk__dialogue {
  padding: 12px;
  max-height: 50dvh;
  background: var(--bevel-light);
  border: 2px solid var(--bevel-dark);
  overflow-y: auto;
}

.desk__log {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.desk__line {
  max-width: 85%;
  padding: 6px 10px;
  border: 2px solid var(--bevel-dark);
}

.desk__line p {
  margin: 0 0 4px;
}

.desk__line p:last-child {
  margin-bottom: 0;
}

.desk__speaker {
  font-size: 0.8rem;
  font-weight: bold;
}

/* Guest: left, light paper */
.desk__line--guest {
  align-self: flex-start;
  background: #fffdf5;
}

/* You: right, tinted, slides in from the right */
.desk__line--you {
  align-self: flex-end;
  background: #cfe0c3;
  text-align: right;
  animation: desk-slide-in 0.2s ease-out;
}

@keyframes desk-slide-in {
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
  .desk__line--you {
    animation: none;
  }
}

.desk__choices {
  display: grid;
  gap: 8px;
  margin-top: 8px;
}

.desk__fa {
  display: block;
}

.desk__toolbar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(64px, 1fr));
  gap: 8px;
}

.desk__tool {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 2px;
  font-size: 0.8rem;
}

.desk__icon {
  font-size: 1.5rem;
}
</style>
