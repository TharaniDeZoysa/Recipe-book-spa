<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionTitle from '../components/SectionTitle.vue'

const features = [
  'Responsive recipe experience built with Vue 3 and Vite.',
  'Curated recipe collection with rich detail pages.',
  'Dynamic detail page for each recipe.',
  'Responsive Tailwind CSS layout with reusable components.',
  'Persistent meal-plan drawer stored in localStorage.',
  'Dark mode toggle for an improved viewing experience.',
]

const stack = ['Vue 3', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vue Router', 'Local SVG assets']
</script>

<template>
  <div class="space-y-8">
    <section class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <article class="space-y-6 rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:p-8">
        <SectionTitle
          kicker="About this recipe book"
          title="Tharani's Recipe Book"
          subtitle="A colourful recipe-book experience with delicious recipes and a custom contact section."
        />

        <p class="text-sm leading-8 text-slate-600 dark:text-slate-300">
          Browse recipes, filter categories, open a dedicated detail page, and save dishes into a persistent meal-plan drawer.
        </p>

        <div class="flex flex-wrap gap-3">
          <RouterLink to="/#recipes" class="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300">
            Browse recipes
          </RouterLink>
          <a href="mailto:tharanidezoysa@gmail.com" class="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-emerald-300 dark:hover:text-emerald-200">
            Email Tharani
          </a>
        </div>
      </article>

      <article class="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:p-8">
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-300">Contact details</p>
        <div class="mt-5 grid gap-4 sm:grid-cols-3">
          <div class="rounded-[1.5rem] bg-slate-50 p-4 dark:bg-slate-800/80">
            <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Name</p>
            <p class="mt-3 font-semibold text-slate-900 dark:text-white">Tharani</p>
          </div>
          <div class="rounded-[1.5rem] bg-slate-50 p-4 dark:bg-slate-800/80">
            <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Phone</p>
            <p class="mt-3 font-semibold text-slate-900 dark:text-white">0764754216</p>
          </div>
          <div class="rounded-[1.5rem] bg-slate-50 p-4 dark:bg-slate-800/80">
            <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Email</p>
            <p class="mt-3 break-all font-semibold text-slate-900 dark:text-white">tharanidezoysa@gmail.com</p>
          </div>
        </div>

              </article>
    </section>

    <section class="grid gap-6 lg:grid-cols-2">
      <article class="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:p-8">
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-300">Features</p>
        <ul class="mt-5 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
          <li v-for="feature in features" :key="feature" class="flex gap-3">
            <span class="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
            <span>{{ feature }}</span>
          </li>
        </ul>
      </article>

      <article class="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:p-8">
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-300">Tech stack</p>
        <div class="mt-5 flex flex-wrap gap-3">
          <span
            v-for="item in stack"
            :key="item"
            class="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200"
          >
            {{ item }}
          </span>
        </div>
      </article>
    </section>
  </div>
</template>
