<template>
  <div
    :aria-label="label"
    :class="['portrait', talking ? 'portrait--talking' : 'portrait--idle']"
    role="img"
  >
    <img
      v-if="src"
      :src="src"
      alt=""
      class="portrait__img"
      decoding="async"
      height="160"
      width="160"
      @error="onError"
    />
    <span v-else aria-hidden="true" class="portrait__emoji">{{
      fallback
    }}</span>
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, ref, watch } from "vue";

type Mood = "neutral" | "happy" | "annoyed" | "confused";

const props = withDefaults(
  defineProps<{
    character: string; // folder name, e.g. "receptionist" or "emma"
    mood?: Mood;
    talking?: boolean;
    emoji?: string; // shown for "neutral" while there is no art
    art?: boolean; // true once the image files exist
    label?: string;
  }>(),
  { mood: "neutral", talking: false, emoji: "🙂", art: false, label: "" },
);

const moodEmoji: Record<Exclude<Mood, "neutral">, string> = {
  happy: "😄",
  annoyed: "😠",
  confused: "😕",
};

const fallback = computed(() =>
  props.mood === "neutral" ? props.emoji : moodEmoji[props.mood],
);

const failed = ref<string[]>([]);
const mouthOpen = ref(false);
let timer: number | undefined;

function path(open: boolean): string {
  return `/assets/characters/${props.character}/${props.mood}${open ? "-talk" : ""}.webp`;
}

const src = computed(() => {
  if (!props.art) return null;
  const base = path(false);
  if (failed.value.includes(base)) return null;
  const talk = path(true);
  if (props.talking && mouthOpen.value && !failed.value.includes(talk)) {
    return talk;
  }
  return base;
});

function onError() {
  if (src.value) failed.value.push(src.value);
}

function stop() {
  if (timer !== undefined) {
    window.clearInterval(timer);
    timer = undefined;
  }
  mouthOpen.value = false;
}

watch(
  () => props.talking,
  (isTalking) => {
    stop();
    if (isTalking && props.art) {
      timer = window.setInterval(() => {
        mouthOpen.value = !mouthOpen.value;
      }, 150);
    }
  },
  { immediate: true },
);

onBeforeUnmount(stop);
</script>

<style scoped>
.portrait {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 160px;
  height: 160px;
}

.portrait__img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.portrait__emoji {
  font-size: 5rem;
  line-height: 1;
}

.portrait--idle {
  animation: portrait-idle 3.2s ease-in-out infinite;
}

.portrait--talking {
  animation: portrait-talk 0.35s ease-in-out infinite;
}

@keyframes portrait-idle {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.03);
  }
}

@keyframes portrait-talk {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .portrait--idle,
  .portrait--talking {
    animation: none;
  }
}
</style>
