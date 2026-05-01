<template>
  <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
    <div
      v-for="index in 6"
      :key="index"
      class="overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/75 p-5 shadow-sm dark:border-white/10 dark:bg-slate-900/70"
    >
      <div class="h-64 animate-pulse rounded-[1.2rem] bg-slate-200 dark:bg-slate-800"></div>
      <div class="mt-5 space-y-3">
        <div class="h-3 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
        <div class="h-6 w-4/5 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
        <div class="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
        <div class="h-4 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
      </div>
    </div>
  </div>
</template>
