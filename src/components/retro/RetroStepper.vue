<template>
  <div class="stepper">
    <span class="stepper__label">{{ label }}</span>
    <div class="stepper__controls">
      <RetroButton
        :aria-label="`Decrease ${label}`"
        :disabled="modelValue - step < min"
        class="stepper__button"
        @click="emit('update:modelValue', modelValue - step)"
      >
        −
      </RetroButton>
      <output class="stepper__value"
        >{{ prefix }}{{ modelValue }}{{ suffix }}</output
      >
      <RetroButton
        :aria-label="`Increase ${label}`"
        :disabled="modelValue + step > max"
        class="stepper__button"
        @click="emit('update:modelValue', modelValue + step)"
      >
        +
      </RetroButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import RetroButton from "@/components/retro/RetroButton.vue";

withDefaults(
  defineProps<{
    label: string;
    modelValue: number;
    min?: number;
    max?: number;
    step?: number;
    prefix?: string;
    suffix?: string;
  }>(),
  { min: 1, max: 99, step: 1, prefix: "", suffix: "" },
);

const emit = defineEmits<{ "update:modelValue": [value: number] }>();
</script>

<style scoped>
.stepper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.stepper__label {
  font-weight: bold;
}

.stepper__controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stepper__value {
  min-width: 9ch;
  text-align: center;
}

.stepper__button {
  min-width: var(--tap-size);
  padding: 0;
}
</style>
