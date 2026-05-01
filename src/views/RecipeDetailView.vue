<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import EmptyState from '../components/EmptyState.vue'
import { useRecipeBox } from '../composables/useRecipeBox'
import { recipeService } from '../services/recipeService'
import type { Recipe } from '../types/recipe'
import { formatCategoryLabel, formatDuration, formatServingLabel, totalTime } from '../utils/format'

const props = defineProps<{
  id: string
}>()

const { addRecipe, openDrawer } = useRecipeBox()

const recipe = ref<Recipe | null>(null)
const selectedImage = ref('')
const loading = ref(true)
const error = ref('')

const heroImage = computed(() => selectedImage.value || recipe.value?.thumbnail || '')
const totalRecipeTime = computed(() => (recipe.value ? totalTime(recipe.value) : 0))

async function loadRecipe(recipeId: string): Promise<void> {
  loading.value = true
  error.value = ''

  const numericId = Number(recipeId)
  if (Number.isNaN(numericId)) {
    error.value = 'This recipe ID is not valid.'
    loading.value = false
    return
  }

  try {
    const response = await recipeService.getRecipe(numericId)
    recipe.value = response
    selectedImage.value = response.images[0] ?? response.thumbnail
  } catch (loadError) {
    error.value = loadError instanceof Error ? loadError.message : 'Unable to load the recipe.'
  } finally {
    loading.value = false
  }
}

function handleAddToPlan(): void {
  if (!recipe.value) {
    return
  }

  addRecipe(recipe.value)
  openDrawer()
}

watch(
  () => props.id,
  (recipeId) => {
    void loadRecipe(recipeId)
  },
  { immediate: true },
)
</script>

<template>
  <div v-if="loading" class="space-y-6">
    <div class="h-8 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
    <div class="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div class="h-[32rem] animate-pulse rounded-[2rem] bg-slate-200 dark:bg-slate-800"></div>
      <div class="space-y-4">
        <div class="h-8 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
        <div class="h-4 w-full animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
        <div class="h-4 w-4/5 animate-pulse rounded bg-slate-200 dark:bg-slate-800"></div>
      </div>
    </div>
  </div>

  <EmptyState v-else-if="error" title="Recipe unavailable" :message="error" />

  <div v-else-if="recipe" class="space-y-8">
    <RouterLink
      to="/"
      class="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/15 dark:text-slate-100 dark:hover:border-emerald-300 dark:hover:text-emerald-200"
    >
      ← Back to recipes
    </RouterLink>

    <section class="grid gap-8 rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:grid-cols-[1.05fr_0.95fr] lg:p-8">
      <div class="space-y-4">
        <div class="overflow-hidden rounded-[2rem] bg-slate-100 dark:bg-slate-800">
          <img :src="heroImage" :alt="recipe.title" class="h-[32rem] w-full object-cover" />
        </div>
        <div class="grid grid-cols-3 gap-3">
          <button
            v-for="image in recipe.images"
            :key="image"
            class="overflow-hidden rounded-2xl border transition"
            :class="image === heroImage ? 'border-emerald-400 ring-2 ring-emerald-200 dark:ring-emerald-400/20' : 'border-slate-200 dark:border-white/10'"
            @click="selectedImage = image"
          >
            <img :src="image" :alt="recipe.title" class="h-24 w-full object-cover" />
          </button>
        </div>
      </div>

      <div class="space-y-6">
        <div class="space-y-4">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-300">
            {{ formatCategoryLabel(recipe.category) }}
          </p>
          <h1 class="font-serif text-4xl font-bold text-slate-900 dark:text-white">{{ recipe.title }}</h1>
          <div class="flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
            <span>{{ recipe.cuisine }}</span>
            <span>{{ recipe.difficulty }}</span>
            <span>{{ formatServingLabel(recipe.servings) }}</span>
            <span>Total: {{ formatDuration(totalRecipeTime) }}</span>
            <span>★ {{ recipe.rating.toFixed(1) }}</span>
          </div>
          <p class="text-base leading-8 text-slate-600 dark:text-slate-300">{{ recipe.description }}</p>
        </div>

        <div class="rounded-[1.75rem] bg-slate-50 p-5 dark:bg-slate-800/80">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-3xl font-semibold text-slate-900 dark:text-white">{{ recipe.mealType }}</p>
              <p class="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                Prep {{ recipe.prepMinutes }} min • Cook {{ recipe.cookMinutes }} min
              </p>
            </div>
            <button
              class="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
              @click="handleAddToPlan"
            >
              Add to meal plan
            </button>
          </div>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <article class="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-slate-950">
            <p class="text-xs uppercase tracking-[0.22em] text-slate-400">Nutrition</p>
            <p class="mt-3 text-sm font-semibold text-slate-900 dark:text-white">{{ recipe.nutrition.calories }} kcal per serving</p>
            <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Protein {{ recipe.nutrition.protein }} • Carbs {{ recipe.nutrition.carbs }} • Fat {{ recipe.nutrition.fat }}
            </p>
          </article>
          <article class="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-slate-950">
            <p class="text-xs uppercase tracking-[0.22em] text-slate-400">Author</p>
            <p class="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Curated by Tharani</p>
            <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
              Enjoy this recipe with ingredients, simple steps, and helpful serving details.
            </p>
          </article>
        </div>

        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in recipe.tags"
            :key="tag"
            class="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </section>

    <section class="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <article class="space-y-5 rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:p-8">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-300">Ingredients</p>
          <h2 class="font-serif text-3xl font-bold text-slate-900 dark:text-white">Shopping list</h2>
        </div>
        <ul class="space-y-3">
          <li
            v-for="ingredient in recipe.ingredients"
            :key="ingredient"
            class="flex gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
          >
            <span class="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
            <span>{{ ingredient }}</span>
          </li>
        </ul>
      </article>

      <article class="space-y-5 rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:p-8">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-300">Method</p>
          <h2 class="font-serif text-3xl font-bold text-slate-900 dark:text-white">Cooking steps</h2>
        </div>
        <ol class="space-y-4">
          <li
            v-for="(step, index) in recipe.steps"
            :key="step"
            class="flex gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-950"
          >
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-bold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200">
              {{ index + 1 }}
            </div>
            <p class="text-sm leading-7 text-slate-600 dark:text-slate-300">{{ step }}</p>
          </li>
        </ol>
      </article>
    </section>

    <section class="space-y-5 rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:p-8">
      <div class="space-y-2">
        <p class="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-300">Kitchen note</p>
        <h2 class="font-serif text-3xl font-bold text-slate-900 dark:text-white">Chef tip</h2>
      </div>
      <p class="rounded-[1.5rem] bg-slate-50 p-5 text-sm leading-8 text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
        {{ recipe.chefNote }}
      </p>
    </section>

    <section class="space-y-5 rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70 lg:p-8">
      <div class="space-y-2">
        <p class="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-300">Reader feedback</p>
        <h2 class="font-serif text-3xl font-bold text-slate-900 dark:text-white">Reviews</h2>
      </div>

      <div v-if="recipe.reviews.length" class="grid gap-4 lg:grid-cols-2">
        <article
          v-for="review in recipe.reviews"
          :key="`${review.reviewerName}-${review.date}`"
          class="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 dark:border-white/10 dark:bg-slate-800/80"
        >
          <div class="flex items-center justify-between gap-3">
            <p class="font-semibold text-slate-900 dark:text-white">{{ review.reviewerName }}</p>
            <p class="text-sm font-medium text-emerald-600 dark:text-emerald-300">★ {{ review.rating }}/5</p>
          </div>
          <p class="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{{ review.comment }}</p>
          <p class="mt-3 text-xs uppercase tracking-[0.2em] text-slate-400">{{ new Date(review.date).toLocaleDateString() }}</p>
        </article>
      </div>

      <EmptyState
        v-else
        title="No reviews yet"
        message="This recipe does not currently have comment data in the local dataset."
      />
    </section>
  </div>
</template>
