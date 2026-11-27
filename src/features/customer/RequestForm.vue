<template>
  <div class="form">
    <RetroStepper v-model="form.guestCount" :max="8" :min="1" label="Guests" />

    <div class="form__field">
      <label :for="dateId" class="form__label">Check-in date</label>
      <input
        :id="dateId"
        v-model="form.checkIn"
        class="form__input"
        type="date"
      />
    </div>

    <RetroStepper
      v-model="form.numberOfNights"
      :max="14"
      :min="1"
      label="Nights"
    />
    <p class="form__note">Check-out: {{ checkOut || "—" }}</p>

    <fieldset class="form__field">
      <legend class="form__label">Room type</legend>
      <div class="form__options">
        <RetroButton
          v-for="type in roomTypes"
          :key="type"
          :pressed="form.preferredRoomType === type"
          @click="form.preferredRoomType = type"
        >
          {{ type }}
        </RetroButton>
      </div>
    </fieldset>

    <fieldset class="form__field">
      <legend class="form__label">Extras you need</legend>
      <div class="form__options">
        <RetroButton
          v-for="facility in facilities"
          :key="facility"
          :pressed="form.requiredFacilities.includes(facility)"
          @click="toggleFacility(facility)"
        >
          {{ facility.replaceAll("_", " ") }}
        </RetroButton>
      </div>
    </fieldset>

    <RetroStepper
      v-model="form.budgetPerNight"
      :max="200"
      :min="30"
      :step="10"
      label="Budget"
      prefix="$"
      suffix=" per night"
    />

    <p v-if="feedback" class="form__feedback" role="alert">{{ feedback }}</p>
    <RetroButton variant="primary" @click="submit">Check form</RetroButton>
  </div>
</template>

<script lang="ts" setup>
import { computed, reactive, useId } from "vue";
import RetroButton from "@/components/retro/RetroButton.vue";
import RetroStepper from "@/components/retro/RetroStepper.vue";
import {
  createEmptyForm,
  type RequestFormValues,
} from "@/features/customer/formRules";
import type { Facility, RoomType } from "@/types/content";
import { addDays } from "@/utils/dates";

defineProps<{ feedback?: string }>();
const emit = defineEmits<{ submit: [form: RequestFormValues] }>();

const roomTypes: RoomType[] = ["single", "double", "twin", "family", "suite"];
const facilities: Facility[] = [
  "private_bathroom",
  "air_conditioning",
  "wifi",
  "breakfast",
  "tv",
  "parking",
];

const dateId = useId();
const form = reactive<RequestFormValues>(createEmptyForm());

const checkOut = computed(() =>
  form.checkIn ? addDays(form.checkIn, form.numberOfNights) : "",
);

function toggleFacility(facility: Facility) {
  const index = form.requiredFacilities.indexOf(facility);
  if (index === -1) form.requiredFacilities.push(facility);
  else form.requiredFacilities.splice(index, 1);
}

function submit() {
  emit("submit", { ...form, requiredFacilities: [...form.requiredFacilities] });
}
</script>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  border: none;
}

.form__label {
  padding: 0;
  font-weight: bold;
}

.form__input {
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

.form__input:focus-visible {
  outline: 3px solid var(--color-title);
  outline-offset: 2px;
}

.form__options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.form__note,
.form__feedback {
  margin: 0;
}
</style>
