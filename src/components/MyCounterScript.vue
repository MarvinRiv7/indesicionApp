<template>
  <section>
    <h3>Counter {{ counter }}</h3>
    <h3>Square: {{ squareCounter }}</h3>

    <div>
      <button @click="counter++">+1</button>
      <button @click="counter--">-1</button>
    </div>
  </section>
</template>

<script lang="ts">
import { useCOunter } from '@/composables/useCounter'
// import { computed, defineComponent, ref } from 'vue'
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    value: { type: Number, required: true },
  },
  setup(props) {
    // const counter = ref(props.value)
    // const squareCounter = computed(() => counter.value * counter.value)
    const { counter, squareCounter } = useCOunter(props.value)
    return {
      counter,
      squareCounter,
    }
  },
})
</script>
