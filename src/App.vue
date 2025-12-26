<template>
  <main class="min-h-screen bg-slate-50 py-10 px-4">
    <header class="max-w-3xl mx-auto mb-8 text-center">
      <h1 class="text-3xl font-bold text-slate-800">
        Hello <span class="text-blue-600">World</span> 👋
      </h1>
      <p class="mt-2 text-slate-500">Vue 3 + Vite + Tailwind CSS 4</p>
    </header>

    <section class="max-w-3xl mx-auto space-y-6">
      <MyCounter :value="1" />
    </section>
  </main>
</template>

<script lang="ts" setup>
import MyCounter from './components/MyCounter.vue'
</script>
