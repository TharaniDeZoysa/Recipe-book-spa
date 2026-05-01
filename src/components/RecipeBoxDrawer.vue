<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRecipeBox } from '../composables/useRecipeBox'
import { formatDuration, formatServingLabel, totalTime } from '../utils/format'

const {
  state,
  itemCount,
  totalMinutes,
  totalServings,
  increaseQuantity,
  decreaseQuantity,
  removeRecipe,
  clearRecipes,
  closeDrawer,
} = useRecipeBox()

const feedback = ref('')
const uniqueRecipes = computed(() => state.items.length)

function handlePlan(): void {
  if (!state.items.length) {
    return
  }

  feedback.value = `Meal plan ready for Tharani. ${uniqueRecipes.value} recipe${uniqueRecipes.value === 1 ? '' : 's'} scheduled.`
  window.setTimeout(() => {
    feedback.value = ''
    closeDrawer()
  }, 1800)
}
</script>

<template>
  <Teleport to="body">
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="state.drawerOpen" class="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm" @click="closeDrawer"></div>
    </transition>

    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-x-0"
      leave-to-class="translate-x-full"
    >
      <aside
        v-if="state.drawerOpen"
        class="fixed right-0 top-0 z-[60] flex h-full w-full max-w-md flex-col border-l border-white/10 bg-white p-6 shadow-2xl dark:bg-slate-950"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="font-serif text-2xl font-bold text-slate-900 dark:text-white">My meal plan</p>
            <p class="text-sm text-slate-500 dark:text-slate-400">Saved locally after every page refresh</p>
          </div>
          <button
            class="rounded-full border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-rose-400 hover:text-rose-600 dark:border-white/10 dark:text-slate-300"
            @click="closeDrawer"
          >
            Close
          </button>
        </div>

        <div v-if="feedback" class="mt-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          {{ feedback }}
        </div>

        <div v-if="!state.items.length" class="flex flex-1 items-center justify-center">
          <div class="space-y-3 text-center">
            <p class="font-serif text-2xl font-semibold text-slate-900 dark:text-white">No recipes added yet</p>
            <p class="text-sm leading-7 text-slate-500 dark:text-slate-400">
              Add a few recipes from the catalog to build a simple weekly meal plan.
            </p>
          </div>
        </div>

        <div v-else class="mt-6 flex-1 space-y-4 overflow-y-auto pr-1">
          <article
            v-for="item in state.items"
            :key="item.recipe.id"
            class="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-slate-900"
          >
            <div class="flex gap-4">
              <img :src="item.recipe.thumbnail" :alt="item.recipe.title" class="h-24 w-20 rounded-2xl object-cover" />
              <div class="min-w-0 flex-1 space-y-2">
                <p class="line-clamp-2 font-semibold text-slate-900 dark:text-white">{{ item.recipe.title }}</p>
                <p class="text-sm text-slate-500 dark:text-slate-400">{{ item.recipe.cuisine }} • {{ item.recipe.difficulty }}</p>
                <p class="text-sm font-semibold text-slate-900 dark:text-white">
                  {{ formatDuration(totalTime(item.recipe) * item.quantity) }} total time
                </p>
                <p class="text-xs text-slate-500 dark:text-slate-400">{{ formatServingLabel(item.recipe.servings) }} each</p>
              </div>
            </div>
            <div class="mt-4 flex items-center justify-between">
              <div class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-slate-950">
                <button class="text-sm font-bold text-slate-700 dark:text-slate-200" @click="decreaseQuantity(item.recipe.id)">-</button>
                <span class="min-w-6 text-center text-sm font-semibold text-slate-900 dark:text-white">{{ item.quantity }}</span>
                <button class="text-sm font-bold text-slate-700 dark:text-slate-200" @click="increaseQuantity(item.recipe.id)">+</button>
              </div>
              <button class="text-sm font-semibold text-rose-600 transition hover:text-rose-500" @click="removeRecipe(item.recipe.id)">
                Remove
              </button>
            </div>
          </article>
        </div>

        <div class="mt-6 space-y-4 border-t border-slate-200 pt-5 dark:border-white/10">
          <div class="grid gap-3 sm:grid-cols-3">
            <div class="rounded-2xl bg-slate-50 p-3 text-sm dark:bg-slate-900">
              <p class="text-xs uppercase tracking-[0.18em] text-slate-400">Recipes</p>
              <p class="mt-2 font-semibold text-slate-900 dark:text-white">{{ uniqueRecipes }}</p>
            </div>
            <div class="rounded-2xl bg-slate-50 p-3 text-sm dark:bg-slate-900">
              <p class="text-xs uppercase tracking-[0.18em] text-slate-400">Planned dishes</p>
              <p class="mt-2 font-semibold text-slate-900 dark:text-white">{{ itemCount }}</p>
            </div>
            <div class="rounded-2xl bg-slate-50 p-3 text-sm dark:bg-slate-900">
              <p class="text-xs uppercase tracking-[0.18em] text-slate-400">Servings</p>
              <p class="mt-2 font-semibold text-slate-900 dark:text-white">{{ totalServings }}</p>
            </div>
          </div>
          <div class="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
            <span>Total cooking time</span>
            <span class="text-lg font-semibold text-slate-900 dark:text-white">{{ formatDuration(totalMinutes) }}</span>
          </div>
          <p class="text-xs leading-6 text-slate-500 dark:text-slate-400">
            This drawer is a lightweight planning feature and remains saved in localStorage.
          </p>
          <div class="grid gap-3 sm:grid-cols-2">
            <button
              class="w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
              :disabled="!state.items.length"
              @click="handlePlan"
            >
              Finish plan
            </button>
            <button
              class="w-full rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-rose-400 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/15 dark:text-slate-100"
              :disabled="!state.items.length"
              @click="clearRecipes"
            >
              Clear plan
            </button>
          </div>
        </div>
      </aside>
    </transition>
  </Teleport>
</template>
