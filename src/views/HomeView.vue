<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import EmptyState from '../components/EmptyState.vue'
import FilterBar from '../components/FilterBar.vue'
import HeroBanner from '../components/HeroBanner.vue'
import LoadingState from '../components/LoadingState.vue'
import RecipeGrid from '../components/RecipeGrid.vue'
import SectionTitle from '../components/SectionTitle.vue'
import StatStrip from '../components/StatStrip.vue'
import { recipeService } from '../services/recipeService'
import type { Recipe } from '../types/recipe'
import { formatCompactNumber, totalTime } from '../utils/format'

const recipes = ref<Recipe[]>([])
const categories = ref<string[]>([])
const loading = ref(true)
const error = ref('')

const searchQuery = ref('')
const selectedCategory = ref('all')
const sortBy = ref('featured')

const filteredRecipes = computed(() => {
  const normalizedQuery = searchQuery.value.trim().toLowerCase()

  const matches = recipes.value.filter((recipe) => {
    const matchesCategory = selectedCategory.value === 'all' || recipe.category === selectedCategory.value

    const searchableFields = [
      recipe.title,
      recipe.description,
      recipe.cuisine,
      recipe.category,
      ...recipe.tags,
      ...recipe.ingredients,
    ]

    const matchesSearch =
      normalizedQuery.length === 0 ||
      searchableFields.some((field) => field.toLowerCase().includes(normalizedQuery))

    return matchesCategory && matchesSearch
  })

  return [...matches].sort((left, right) => {
    switch (sortBy.value) {
      case 'fastest':
        return totalTime(left) - totalTime(right)
      case 'rating':
        return right.rating - left.rating
      case 'servings':
        return right.servings - left.servings
      default:
        return left.featuredRank - right.featuredRank
    }
  })
})

const stats = computed(() => {
  const averageRating =
    recipes.value.reduce((sum, recipe) => sum + recipe.rating, 0) /
    Math.max(recipes.value.length, 1)

  return [
    { label: 'Recipes', value: formatCompactNumber(recipes.value.length) },
    { label: 'Categories', value: formatCompactNumber(categories.value.length) },
    { label: 'Average rating', value: averageRating.toFixed(1) },
    {
      label: 'Quick meals',
      value: formatCompactNumber(recipes.value.filter((recipe) => totalTime(recipe) <= 30).length),
    },
  ]
})

async function loadRecipes(): Promise<void> {
  loading.value = true
  error.value = ''

  try {
    const [recipeResponse, categoryResponse] = await Promise.all([
      recipeService.getRecipes(),
      recipeService.getCategories(),
    ])
    recipes.value = recipeResponse.recipes
    categories.value = categoryResponse
  } catch (loadError) {
    error.value = loadError instanceof Error ? loadError.message : 'Unable to load the recipe catalog right now.'
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  void loadRecipes()
})
</script>

<template>
  <div class="space-y-10">
    <HeroBanner />
    <StatStrip :stats="stats" />

    <section id="recipes" class="space-y-6 scroll-mt-28">
      <SectionTitle
        kicker="Recipe catalog"
        title="Filter recipes and open detailed cooking pages"
        subtitle="Explore recipes, search by category, and open detailed cooking pages organised into reusable Vue components."
      />

      <FilterBar
        :categories="categories"
        :search-query="searchQuery"
        :selected-category="selectedCategory"
        :sort-by="sortBy"
        :recipe-count="filteredRecipes.length"
        @update:search-query="searchQuery = $event"
        @update:selected-category="selectedCategory = $event"
        @update:sort-by="sortBy = $event"
      />

      <div v-if="loading">
        <LoadingState />
      </div>
      <EmptyState v-else-if="error" title="Recipes unavailable" :message="error" />
      <EmptyState
        v-else-if="!filteredRecipes.length"
        title="No matching recipes"
        message="Try a broader keyword, switch categories, or change the sort order to discover more recipes."
      />
      <RecipeGrid v-else :recipes="filteredRecipes" />
    </section>
  </div>
</template>
