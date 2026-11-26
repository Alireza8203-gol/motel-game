<template>
  <button
    class="retro-button"
    :class="[`retro-button--${variant}`, { 'retro-button--pressed': pressed }]"
    :aria-pressed="pressed"
    type="button"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "default" | "primary";
    pressed?: boolean;
  }>(),
  { variant: "default", pressed: undefined },
);
</script>

<style scoped>
.retro-button {
  min-height: var(--tap-size);
  padding: 0 16px;
  font: inherit;
  color: var(--color-ink);
  background: var(--color-surface);
  border: 2px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark)
    var(--bevel-light);
  cursor: pointer;
}

.retro-button--primary {
  background: var(--color-accent);
  color: var(--bevel-light);
}

.retro-button:active,
.retro-button--pressed {
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light)
    var(--bevel-dark);
}

.retro-button--pressed {
  background: var(--bevel-dark);
  color: var(--bevel-light);
}

.retro-button:focus-visible {
  outline: 3px solid var(--color-title);
  outline-offset: 2px;
}

.retro-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>