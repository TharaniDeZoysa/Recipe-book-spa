import type { Recipe, RecipeListResponse } from '../types/recipe'

const BASE_URL = 'https://dummyjson.com/recipes'

function mapRecipe(raw: Record<string, unknown>): Recipe {
  return {
    id: raw.id as number,
    slug: String(raw.name ?? '').toLowerCase().replace(/\s+/g, '-'),
    title: raw.name as string,
    description: `${raw.cuisine} ${(raw.mealType as string[])?.[0] ?? ''} — ${(raw.tags as string[])?.join(', ')}`,
    summary: `A ${raw.difficulty?.toString().toLowerCase()} recipe ready in ${raw.prepTimeMinutes} + ${raw.cookTimeMinutes} minutes.`,
    category: ((raw.mealType as string[])?.[0] ?? 'other').toLowerCase(),
    cuisine: raw.cuisine as string,
    difficulty: raw.difficulty as Recipe['difficulty'],
    prepMinutes: raw.prepTimeMinutes as number,
    cookMinutes: raw.cookTimeMinutes as number,
    servings: raw.servings as number,
    rating: raw.rating as number,
    featuredRank: raw.id as number,
    mealType: ((raw.mealType as string[])?.[0] ?? 'Any'),
    author: raw.userId ? `Chef #${raw.userId}` : 'DummyJSON',
    tags: (raw.tags as string[]) ?? [],
    ingredients: (raw.ingredients as string[]) ?? [],
    steps: (raw.instructions as string[]) ?? [],
    chefNote: `Calories per serving: ${raw.caloriesPerServing}. Enjoy this ${raw.cuisine} classic!`,
    nutrition: {
      calories: raw.caloriesPerServing as number,
      protein: '—',
      carbs: '—',
      fat: '—',
    },
    thumbnail: (raw.image as string) ?? '',
    images: [
      raw.image as string,
      raw.image as string,
      raw.image as string,
    ].filter(Boolean),
    reviews: ((raw.reviewCount as number) > 0
      ? [
          {
            rating: raw.rating as number,
            comment: `Rated ${raw.rating} stars by the community.`,
            date: new Date().toISOString().split('T')[0],
            reviewerName: 'DummyJSON Community',
          },
        ]
      : []),
  }
}

export const recipeService = {
  async getRecipes(): Promise<RecipeListResponse> {
    const response = await fetch(`${BASE_URL}?limit=50`)
    if (!response.ok) throw new Error('Failed to load recipes from DummyJSON.')
    const data = await response.json() as { recipes: Record<string, unknown>[]; total: number }
    return {
      recipes: data.recipes.map(mapRecipe),
      total: data.total,
    }
  },

  async getCategories(): Promise<string[]> {
    const response = await fetch(`${BASE_URL}?limit=50`)
    if (!response.ok) throw new Error('Failed to load categories.')
    const data = await response.json() as { recipes: Record<string, unknown>[] }
    const all = data.recipes.flatMap((r) => (r.mealType as string[]) ?? [])
    return [...new Set(all.map((c) => c.toLowerCase()))]
  },

  async getRecipe(id: number): Promise<Recipe> {
    const response = await fetch(`${BASE_URL}/${id}`)
    if (!response.ok) throw new Error('The selected recipe could not be found.')
    const raw = await response.json() as Record<string, unknown>
    return mapRecipe(raw)
  },
}
