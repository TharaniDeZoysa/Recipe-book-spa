export interface RecipeReview {
  rating: number
  comment: string
  date: string
  reviewerName: string
}

export interface RecipeNutrition {
  calories: number
  protein: string
  carbs: string
  fat: string
}

export interface Recipe {
  id: number
  slug: string
  title: string
  description: string
  summary: string
  category: string
  cuisine: string
  difficulty: 'Easy' | 'Medium' | 'Advanced'
  prepMinutes: number
  cookMinutes: number
  servings: number
  rating: number
  featuredRank: number
  mealType: string
  author: string
  tags: string[]
  ingredients: string[]
  steps: string[]
  chefNote: string
  nutrition: RecipeNutrition
  thumbnail: string
  images: string[]
  reviews: RecipeReview[]
}

export interface RecipeListResponse {
  recipes: Recipe[]
  total: number
}
