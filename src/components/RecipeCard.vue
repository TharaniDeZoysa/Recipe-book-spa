<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useRecipeBox } from '../composables/useRecipeBox'
import type { Recipe } from '../types/recipe'
import { formatCategoryLabel, formatDuration, formatServingLabel, totalTime } from '../utils/format'

const props = defineProps<{
  recipe: Recipe
}>()

const { addRecipe, openDrawer } = useRecipeBox()

function handleAddRecipe(): void {
  addRecipe(props.recipe)
  openDrawer()
}
</script>

<template>
  <article class="group overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/85 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/70">
    <RouterLink :to="`/recipes/${recipe.id}`" class="block overflow-hidden bg-slate-100 dark:bg-slate-800">
      <img
        :src="recipe.thumbnail"
        :alt="recipe.title"
        class="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
      />
    </RouterLink>

    <div class="space-y-4 p-5">
      <div class="flex items-start justify-between gap-3">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-300">
            {{ formatCategoryLabel(recipe.category) }}
          </p>
          <RouterLink
            :to="`/recipes/${recipe.id}`"
            class="line-clamp-2 block text-lg font-semibold text-slate-900 transition hover:text-emerald-700 dark:text-white dark:hover:text-emerald-200"
          >
            {{ recipe.title }}
          </RouterLink>
          <p class="text-sm text-slate-500 dark:text-slate-400">{{ recipe.cuisine }} • {{ recipe.difficulty }}</p>
        </div>
        <div class="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200">
          ★ {{ recipe.rating.toFixed(1) }}
        </div>
      </div>

      <p class="line-clamp-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
        {{ recipe.description }}
      </p>

      <div class="flex flex-wrap gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <span class="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">{{ formatDuration(totalTime(recipe)) }}</span>
        <span class="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">{{ formatServingLabel(recipe.servings) }}</span>
        <span class="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">{{ recipe.mealType }}</span>
      </div>

      <div class="flex items-end justify-between gap-3">
        <div>
          <p class="text-base font-semibold text-slate-900 dark:text-white">By {{ recipe.author }}</p>
          <p class="text-sm text-emerald-600 dark:text-emerald-400">
            {{ recipe.tags.slice(0, 2).join(' • ') }}
          </p>
        </div>
        <button
          class="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
          @click="handleAddRecipe"
        >
          Plan it
        </button>
      </div>
    </div>
  </article>
</template>
