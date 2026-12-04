<template>
  <div :class="['bubble', `bubble--${kind}`]" @click="skip">
    <p aria-hidden="true" class="bubble__speaker">{{ label }}</p>
    <p class="sr-only">{{ text.en }}</p>
    <p aria-hidden="true" class="bubble__text">
      <span>{{ shown }}</span><span class="bubble__rest">{{ rest }}</span>
    </p>
    <p v-if="done && setup.showPersian && text.fa" class="bubble__fa" dir="rtl">
      {{ text.fa }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useGameSetupStore } from "@/stores/gameSetup";
import type { LocalizedText } from "@/types/content";
import type { ChatLineKind } from "@/types/dialogue";

// The parent should give each new line a new :key, so a fresh bubble types it.
const props = withDefaults(
  defineProps<{
    speaker: string;
    text: LocalizedText;
    kind?: ChatLineKind;
  }>(),
  { kind: "say" },
);
const emit = defineEmits<{ typing: [active: boolean] }>();

const setup = useGameSetupStore();

const shown = ref("");
const done = ref(false);
let timer: number | undefined;

const rest = computed(() => props.text.en.slice(shown.value.length));
const label = computed(() =>
  props.kind === "hint" ? `💡 ${props.speaker}` : props.speaker,
);

function stop() {
  if (timer !== undefined) {
    window.clearInterval(timer);
    timer = undefined;
  }
}

function finish() {
  stop();
  shown.value = props.text.en;
  done.value = true;
  emit("typing", false);
}

function start() {
  const full = props.text.en;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || full.length === 0) {
    finish();
    return;
  }
  emit("typing", true);
  let i = 0;
  timer = window.setInterval(() => {
    i += 1;
    shown.value = full.slice(0, i);
    if (i >= full.length) finish();
  }, 22);
}

function skip() {
  if (!done.value) finish();
}

onMounted(start);
onBeforeUnmount(stop);
</script>

<style scoped>
.bubble {
  position: relative;
  width: 100%;
  margin-bottom: 20px;
  padding: 8px 12px;
  background: #fffdf5;
  border: 2px solid var(--bevel-dark);
  cursor: pointer;
}

.bubble--hint {
  background: #fff4c2;
}

.bubble--reaction {
  background: #ffe6d9;
}

/* Tail pointing down at the character */
.bubble::before,
.bubble::after {
  content: "";
  position: absolute;
  left: 50%;
  border-style: solid;
  border-color: transparent;
  transform: translateX(-50%);
}

.bubble::before {
  top: calc(100% + 2px);
  border-width: 14px 12px 0;
  border-top-color: var(--bevel-dark);
}

.bubble::after {
  top: 100%;
  border-width: 12px 10px 0;
  border-top-color: #fffdf5;
}

.bubble--hint::after {
  border-top-color: #fff4c2;
}

.bubble--reaction::after {
  border-top-color: #ffe6d9;
}

.bubble__speaker {
  margin: 0 0 4px;
  font-size: 0.8rem;
  font-weight: bold;
}

.bubble__text,
.bubble__fa {
  margin: 0;
}

.bubble__fa {
  margin-top: 4px;
}

.bubble__rest {
  visibility: hidden;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
</style>
