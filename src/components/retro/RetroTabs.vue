<template>
  <div class="retro-tabs" role="tablist">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      :aria-selected="tab.id === modelValue"
      :class="{ 'retro-tabs__tab--active': tab.id === modelValue }"
      class="retro-tabs__tab"
      role="tab"
      type="button"
      @click="emit('update:modelValue', tab.id)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  tabs: { id: string; label: string }[];
  modelValue: string;
}>();

const emit = defineEmits<{ "update:modelValue": [id: string] }>();
</script>

<style scoped>
.retro-tabs {
  display: flex;
  gap: 2px;
}

.retro-tabs__tab {
  flex: 1;
  min-height: var(--tap-size);
  padding: 0 8px;
  font: inherit;
  color: var(--color-ink);
  background: var(--color-surface);
  border: 2px solid;
  border-color: var(--bevel-light) var(--bevel-dark) transparent
    var(--bevel-light);
  cursor: pointer;
}

.retro-tabs__tab--active {
  background: var(--bevel-light);
  font-weight: bold;
}

.retro-tabs__tab:focus-visible {
  outline: 3px solid var(--color-title);
  outline-offset: -3px;
}
</style>
