<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useRecipeBox } from '../composables/useRecipeBox'

const { openDrawer } = useRecipeBox()
</script>

<template>
  <section class="grid gap-8 overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.5)] backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
    <div class="relative space-y-6">
      <div class="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200">
        RESPONSIVE WEB EXPERIENCE
      </div>
      <div class="space-y-4">
        <h1 class="max-w-2xl font-serif text-4xl font-bold leading-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
          Explore a colourful
          <span class="text-emerald-600 dark:text-emerald-300">recipe book</span>
          filled with delicious recipes.
        </h1>
        <p class="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
          This recipe book uses Vue 3, TypeScript, Tailwind CSS, reusable components, dynamic detail pages, dark mode, and a persistent meal-plan drawer.
        </p>
      </div>
      <div class="flex flex-wrap gap-3">
        <RouterLink to="/#recipes" class="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300">
          Browse recipes
        </RouterLink>
        <RouterLink to="/about" class="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-emerald-300 dark:hover:text-emerald-200">
          View contact info
        </RouterLink>
        <button class="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-emerald-300 dark:hover:text-emerald-200" @click="openDrawer">
          Open meal plan
        </button>
      </div>
      <div class="grid gap-3 sm:grid-cols-3">
        <div class="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-800/70">
          <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Stack</p>
          <p class="mt-2 text-sm font-semibold text-slate-900 dark:text-white">Vue 3 + TS + Tailwind</p>
        </div>
        <div class="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-800/70">
          <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Data</p>
          <p class="mt-2 text-sm font-semibold text-slate-900 dark:text-white">Curated recipes</p>
        </div>
        <div class="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-slate-800/70">
          <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Bonus</p>
          <p class="mt-2 text-sm font-semibold text-slate-900 dark:text-white">Dark mode + meal plan</p>
        </div>
      </div>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <article class="rounded-[1.75rem] bg-gradient-to-br from-emerald-500 via-lime-500 to-orange-400 p-5 text-white shadow-xl sm:col-span-2">
        <div class="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/80">
          <span>Created by Tharani</span>
          <span>Responsive layout</span>
        </div>
        <p class="mt-6 max-w-sm font-serif text-3xl font-bold">Discover curated recipes, rich detail pages, and a clean, scalable interface.</p>
        <div class="mt-6 space-y-1 text-sm text-white/90">
          <p>Phone: +94764754216</p>
          <p>Email: tharanidezoysa@gmail.com</p>
        </div>
      </article>
      <article class="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5 dark:border-white/10 dark:bg-slate-800">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">Detail route</p>
        <p class="mt-4 text-lg font-semibold text-slate-900 dark:text-white">/recipes/:id</p>
        <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Each recipe opens a dedicated view with ingredients, steps, reviews, and image variations.</p>
      </article>
      <article class="rounded-[1.75rem] border border-slate-200/80 bg-slate-50 p-5 dark:border-white/10 dark:bg-slate-800">
        <p class="text-xs uppercase tracking-[0.25em] text-slate-400">State</p>
        <p class="mt-4 text-lg font-semibold text-slate-900 dark:text-white">Persistent drawer</p>
        <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">The meal plan and theme preference stay saved in localStorage across reloads.</p>
      </article>
    </div>
  </section>
</template>
