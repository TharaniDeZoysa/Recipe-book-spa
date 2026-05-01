<script setup lang="ts">
import type { Recipe } from '../types/recipe'
import RecipeCard from './RecipeCard.vue'

defineProps<{
  recipes: Recipe[]
}>()
</script>

<template>
  <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
    <RecipeCard v-for="recipe in recipes" :key="recipe.id" :recipe="recipe" />
  </div>
</template>
