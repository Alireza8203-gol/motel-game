import {ref} from 'vue'
import {defineStore} from 'pinia'

export type Mode = 'receptionist' | 'customer'
export type Difficulty = 'easy' | 'normal' | 'hard'

export const useGameSetupStore = defineStore('gameSetup', () => {
  const mode = ref<Mode>('receptionist')
  const difficulty = ref<Difficulty>('easy')
  const showPersian = ref(false)

  return {mode, difficulty, showPersian}
})