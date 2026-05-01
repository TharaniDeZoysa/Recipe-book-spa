# Tharani's Recipe Book

This recipe book web application features curated recipes, detailed cooking pages, and a responsive interface built with Vue 3.

## Student details

- Name: **Tharani**
- Phone: **+94764754216**
- Email: **tharanidezoysa@gmail.com**

## Stack

- Vue 3 (Composition API)
- TypeScript
- Vite
- Tailwind CSS
- Local recipe data and locally generated SVG artwork

## Included features

- [x] Vue 3 application using Vite
- [x] TypeScript interfaces for recipe data
- [x] Responsive Tailwind CSS layout
- [x] Reusable component architecture
- [x] Search, category filtering, and sorting
- [x] Dynamic recipe detail route (`/recipes/:id`)
- [x] Persistent meal-plan drawer saved in localStorage
- [x] Dark mode toggle
- [x] About page with Tharani's contact details

## Folder structure

```text
src/
  components/
    AppHeader.vue
    EmptyState.vue
    FilterBar.vue
    HeroBanner.vue
    LoadingState.vue
    RecipeBoxDrawer.vue
    RecipeCard.vue
    RecipeGrid.vue
    SectionTitle.vue
    StatStrip.vue
  composables/
    useRecipeBox.ts
    useTheme.ts
  data/
    recipes.ts
  router/
    index.ts
  services/
    recipeService.ts
  types/
    recipe.ts
  utils/
    format.ts
  views/
    AboutView.vue
    HomeView.vue
    RecipeDetailView.vue
public/
  recipe-images/
```

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Notes

- Recipe images are local SVG visuals, so the app can run without depending on an external image API.
- The meal-plan drawer and theme preference are stored in localStorage.
