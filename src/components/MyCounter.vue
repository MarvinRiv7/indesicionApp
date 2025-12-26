<template>
  <section
    class="max-w-sm mx-auto mt-10 p-6 rounded-2xl bg-white shadow-lg border border-slate-200"
  >
    <h3 class="text-xl font-semibold text-slate-800">
      Counter: <span class="font-bold">{{ counter }}</span>
    </h3>

    <h3 class="mt-1 text-slate-500">
      Square:
      <span class="font-semibold text-slate-700">
        {{ squareCounter }}
      </span>
    </h3>

    <div class="mt-6 flex gap-3">
      <button
        @click="counter++"
        class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
      >
        <span class="text-lg leading-none">+</span>
        Increment
      </button>

      <button
        @click="counter--"
        class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-200 active:scale-95"
      >
        <span class="text-lg leading-none">−</span>
        Decrement
      </button>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { useCOunter } from '@/composables/useCounter'
interface Props {
  value: number
}

const props = defineProps<Props>()
const { counter, squareCounter } = useCOunter(props.value)
// import { computed, ref } from 'vue'

// const counter = ref(props.value)
// const squareCounter = computed(() => counter.value * counter.value)
</script>
