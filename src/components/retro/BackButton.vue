<template>
  <RetroButton class="back-button" @click="goBack">← {{ label }}</RetroButton>
</template>

<script lang="ts" setup>
import { useRouter } from "vue-router";
import RetroButton from "@/components/retro/RetroButton.vue";

const props = withDefaults(
  defineProps<{ label?: string; fallback?: string }>(),
  { label: "Back", fallback: "/" },
);

const router = useRouter();

function goBack() {
  // If the page was opened directly (no history), go to the fallback instead
  if (window.history.state?.back) router.back();
  else router.push(props.fallback);
}
</script>
