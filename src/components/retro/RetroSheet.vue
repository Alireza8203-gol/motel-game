<template>
  <div class="retro-sheet__backdrop" @click.self="emit('close')">
    <section
      ref="sheet"
      class="retro-sheet"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      tabindex="-1"
      @keydown.esc="emit('close')"
    >
      <header class="retro-sheet__bar">
        <h2 class="retro-sheet__title">{{ title }}</h2>
        <RetroButton
          class="retro-sheet__close"
          aria-label="Close"
          @click="emit('close')"
        >
          ✕
        </RetroButton>
      </header>
      <div class="retro-sheet__body">
        <slot />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import RetroButton from "@/components/retro/RetroButton.vue";

defineProps<{ title: string }>();
const emit = defineEmits<{ close: [] }>();

const sheet = ref<HTMLElement | null>(null);
onMounted(() => sheet.value?.focus());
</script>

<style scoped>
.retro-sheet__backdrop {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgb(0 0 0 / 0.45);
}

.retro-sheet {
  width: 100%;
  max-width: 480px;
  max-height: 90dvh;
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 2px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark)
    var(--bevel-light);
}

.retro-sheet:focus {
  outline: none;
}

.retro-sheet__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 4px 4px 10px;
  background: var(--color-title);
  color: var(--bevel-light);
}

.retro-sheet__title {
  margin: 0;
  font-size: 1rem;
}

.retro-sheet__close {
  min-width: var(--tap-size);
  padding: 0;
}

.retro-sheet__body {
  padding: 12px;
  overflow-y: auto;
}
</style>
