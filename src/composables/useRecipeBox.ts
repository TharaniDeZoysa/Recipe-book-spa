import { computed, reactive, watch } from 'vue'
import type { Recipe } from '../types/recipe'
import { totalTime } from '../utils/format'

export interface RecipeBoxItem {
  recipe: Recipe
  quantity: number
}

interface RecipeBoxState {
  items: RecipeBoxItem[]
  drawerOpen: boolean
}

const storageKey = 'tharani-recipe-box'

function isRecipe(value: unknown): value is Recipe {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const candidate = value as Partial<Recipe>
  return (
    typeof candidate.id === 'number' &&
    typeof candidate.title === 'string' &&
    typeof candidate.thumbnail === 'string' &&
    Array.isArray(candidate.images)
  )
}

function isRecipeBoxItem(value: unknown): value is RecipeBoxItem {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const candidate = value as Partial<RecipeBoxItem>
  return typeof candidate.quantity === 'number' && isRecipe(candidate.recipe)
}

function loadRecipeItems(): RecipeBoxItem[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const raw = window.localStorage.getItem(storageKey)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.filter(isRecipeBoxItem)
  } catch {
    return []
  }
}

const state = reactive<RecipeBoxState>({
  items: loadRecipeItems(),
  drawerOpen: false,
})

watch(
  () => state.items,
  (items) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(storageKey, JSON.stringify(items))
    }
  },
  { deep: true },
)

const itemCount = computed(() => state.items.reduce((total, item) => total + item.quantity, 0))
const totalMinutes = computed(() =>
  state.items.reduce((total, item) => total + totalTime(item.recipe) * item.quantity, 0),
)
const totalServings = computed(() =>
  state.items.reduce((total, item) => total + item.recipe.servings * item.quantity, 0),
)

function addRecipe(recipe: Recipe): void {
  const existing = state.items.find((item) => item.recipe.id === recipe.id)

  if (existing) {
    existing.quantity += 1
    return
  }

  state.items.unshift({ recipe, quantity: 1 })
}

function increaseQuantity(recipeId: number): void {
  const item = state.items.find((entry) => entry.recipe.id === recipeId)
  if (item) {
    item.quantity += 1
  }
}

function decreaseQuantity(recipeId: number): void {
  const item = state.items.find((entry) => entry.recipe.id === recipeId)
  if (!item) {
    return
  }

  if (item.quantity === 1) {
    removeRecipe(recipeId)
    return
  }

  item.quantity -= 1
}

function removeRecipe(recipeId: number): void {
  state.items = state.items.filter((item) => item.recipe.id !== recipeId)
}

function clearRecipes(): void {
  state.items = []
}

function openDrawer(): void {
  state.drawerOpen = true
}

function closeDrawer(): void {
  state.drawerOpen = false
}

export function useRecipeBox() {
  return {
    state,
    itemCount,
    totalMinutes,
    totalServings,
    addRecipe,
    increaseQuantity,
    decreaseQuantity,
    removeRecipe,
    clearRecipes,
    openDrawer,
    closeDrawer,
  }
}
