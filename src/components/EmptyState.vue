<script setup lang="ts">
defineProps<{
  title: string
  message: string
}>()
</script>

<template>
  <div class="rounded-[1.75rem] border border-dashed border-slate-300 bg-white/70 p-10 text-center dark:border-white/15 dark:bg-slate-900/50">
    <p class="font-serif text-2xl font-semibold text-slate-900 dark:text-white">{{ title }}</p>
    <p class="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
      {{ message }}
    </p>
  </div>
</template>
