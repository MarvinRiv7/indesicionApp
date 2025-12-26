import { computed, ref } from 'vue'



export const useCOunter = (initialValue: number = 7) => {
  const counter = ref(initialValue)
  const squareCounter = computed(() => counter.value * counter.value)

  return {
    counter,
    squareCounter,
  }
}
