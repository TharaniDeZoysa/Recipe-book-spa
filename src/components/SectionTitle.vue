<script setup lang="ts">
defineProps<{
  kicker: string
  title: string
  subtitle: string
}>()
</script>

<template>
  <div class="max-w-3xl space-y-3">
    <p class="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-300">
      {{ kicker }}
    </p>
    <h2 class="font-serif text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
      {{ title }}
    </h2>
    <p class="text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
      {{ subtitle }}
    </p>
  </div>
</template>
