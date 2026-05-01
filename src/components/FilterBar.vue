<script setup lang="ts">
defineProps<{
  categories: string[]
  searchQuery: string
  selectedCategory: string
  sortBy: string
  recipeCount: number
}>()

const emit = defineEmits<{
  'update:searchQuery': [value: string]
  'update:selectedCategory': [value: string]
  'update:sortBy': [value: string]
}>()
</script>

<template>
  <section class="space-y-4 rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/70">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p class="text-sm font-medium text-slate-700 dark:text-slate-200">Search, filter, and sort</p>
        <p class="text-sm text-slate-500 dark:text-slate-400">{{ recipeCount }} matching recipes</p>
      </div>
      <div class="grid gap-3 md:grid-cols-3 lg:min-w-[44rem]">
        <label class="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Keyword</span>
          <input
            :value="searchQuery"
            type="text"
            placeholder="Search by title, cuisine, tag, or ingredient"
            class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-emerald-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
            @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
          />
        </label>
        <label class="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Category</span>
          <select
            :value="selectedCategory"
            class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
            @change="emit('update:selectedCategory', ($event.target as HTMLSelectElement).value)"
          >
            <option value="all">All categories</option>
            <option v-for="category in categories" :key="category" :value="category">
              {{ category }}
            </option>
          </select>
        </label>
        <label class="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <span>Sort</span>
          <select
            :value="sortBy"
            class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-400 dark:border-white/10 dark:bg-slate-950 dark:text-white"
            @change="emit('update:sortBy', ($event.target as HTMLSelectElement).value)"
          >
            <option value="featured">Featured</option>
            <option value="fastest">Fastest first</option>
            <option value="rating">Highest rated</option>
            <option value="servings">Most servings</option>
          </select>
        </label>
      </div>
    </div>
  </section>
</template>
