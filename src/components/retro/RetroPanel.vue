<template>
  <section class="retro-panel">
    <h2 class="retro-panel__title">{{ title }}</h2>
    <div class="retro-panel__body">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<style scoped>
.retro-panel {
  background: var(--color-surface);
  border: 2px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
}

.retro-panel__title {
  margin: 0;
  padding: 6px 10px;
  font-size: 1rem;
  background: var(--color-title);
  color: var(--bevel-light);
}

.retro-panel__body {
  padding: 12px;
}
</style>