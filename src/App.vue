<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import RecipeBoxDrawer from './components/RecipeBoxDrawer.vue'
</script>

<template>
  <div class="min-h-screen text-slate-900 dark:text-slate-100">
    <div class="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.18),_transparent_42%),radial-gradient(circle_at_top_right,_rgba(251,146,60,0.18),_transparent_34%),radial-gradient(circle_at_center,_rgba(236,72,153,0.12),_transparent_48%)]"></div>
    <AppHeader />
    <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <RouterView />
    </main>
    <footer class="border-t border-white/60 bg-white/75 backdrop-blur dark:border-white/10 dark:bg-slate-950/75">
      <div class="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-slate-500 dark:text-slate-400 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div>
          <p class="font-medium text-slate-700 dark:text-slate-200">Tharani's Recipe Book - curated recipes with rich detail pages.</p>
          <p class="mt-1 max-w-2xl leading-7">
            Built with Vue 3, TypeScript, Vite, Tailwind CSS, dynamic recipe routes, dark mode, and a persistent meal-plan drawer.
          </p>
        </div>
        <div class="space-y-1 text-sm leading-7">
          <p><span class="font-semibold text-slate-700 dark:text-slate-200">Name:</span> Tharani</p>
          <p>
            <span class="font-semibold text-slate-700 dark:text-slate-200">Phone:</span>
            <a class="transition hover:text-emerald-600 dark:hover:text-emerald-300" href="tel:+94764754216">+94764754216</a>
          </p>
          <p>
            <span class="font-semibold text-slate-700 dark:text-slate-200">Email:</span>
            <a class="transition hover:text-emerald-600 dark:hover:text-emerald-300" href="mailto:tharanidezoysa@gmail.com">tharanidezoysa@gmail.com</a>
          </p>
        </div>
      </div>
    </footer>
    <RecipeBoxDrawer />
  </div>
</template>
