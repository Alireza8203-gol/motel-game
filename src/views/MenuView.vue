<template>
  <main class="screen">
    <RetroPanel title="The Sunshine Motel">
      <div class="stack">
        <p>Welcome! Learn English at the reception desk.</p>
        <RetroButton variant="primary" @click="router.push({ name: 'setup' })">
          Start game
        </RetroButton>
        <RetroButton @click="router.push({ name: 'teacher-login' })">
          I'm a teacher
        </RetroButton>
      </div>
    </RetroPanel>
  </main>
</template>

<script setup lang="ts">
import {useRouter} from 'vue-router'
import RetroButton from '@/components/retro/RetroButton.vue'
import RetroPanel from '@/components/retro/RetroPanel.vue'

const router = useRouter()
</script>