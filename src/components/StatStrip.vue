<script setup lang="ts">
interface StatCard {
  label: string
  value: string
}

defineProps<{
  stats: StatCard[]
}>()
</script>

<template>
  <section class="grid gap-4 md:grid-cols-4">
    <article
      v-for="stat in stats"
      :key="stat.label"
      class="rounded-[1.5rem] border border-white/70 bg-white/75 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/60"
    >
      <p class="text-xs uppercase tracking-[0.24em] text-slate-400">{{ stat.label }}</p>
      <p class="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{{ stat.value }}</p>
    </article>
  </section>
</template>
