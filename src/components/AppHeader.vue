<script setup lang="ts">
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useRecipeBox } from '../composables/useRecipeBox'
import { useTheme } from '../composables/useTheme'
import { useAuth } from '../composables/useAuth'

const route = useRoute()
const router = useRouter()
const { itemCount, openDrawer } = useRecipeBox()
const { isDark, toggleTheme } = useTheme()
const { isLoggedIn, user, logout } = useAuth()

const navigation = [
  { label: 'Recipes', to: '/' },
  { label: 'About', to: '/about' },
] as const

function isActive(path: string): boolean {
  if (path === '/') {
    return route.path === '/' || route.path.startsWith('/recipes')
  }
  return route.path === path
}

function handleLogout(): void {
  logout()
  void router.push('/login')
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/60 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-slate-950/75">
    <div class="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
      <div class="flex items-center justify-between gap-4">
        <RouterLink to="/" class="flex items-center gap-3">
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-lg font-bold text-white dark:bg-emerald-400 dark:text-slate-950">
            T
          </div>
          <div>
            <p class="font-serif text-xl font-bold text-slate-900 dark:text-white">Tharani's Recipe Book</p>
            <p class="text-xs uppercase tracking-[0.22em] text-slate-400">Curated recipe collection</p>
          </div>
        </RouterLink>

        <button
          class="rounded-full border border-slate-300 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/15 dark:text-slate-300 dark:hover:border-emerald-300 dark:hover:text-emerald-200 lg:hidden"
          @click="toggleTheme"
        >
          {{ isDark ? 'Light' : 'Dark' }}
        </button>
      </div>

      <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
        <nav class="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          <RouterLink
            v-for="item in navigation"
            :key="item.to"
            :to="item.to"
            class="rounded-full px-4 py-2 transition"
            :class="isActive(item.to) ? 'bg-slate-900 text-white dark:bg-emerald-400 dark:text-slate-950' : 'hover:bg-slate-100 dark:hover:bg-slate-800'"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <div class="flex flex-wrap items-center gap-3">
          <!-- Dark mode toggle (desktop) -->
          <button
            class="hidden rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/15 dark:text-slate-200 dark:hover:border-emerald-300 dark:hover:text-emerald-200 lg:inline-flex"
            @click="toggleTheme"
          >
            {{ isDark ? 'Light mode' : 'Dark mode' }}
          </button>

          <!-- Meal plan button -->
          <button
            class="relative inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
            @click="openDrawer"
          >
            Meal plan
            <span class="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs dark:bg-slate-950/20">{{ itemCount }}</span>
          </button>

          <!-- Logged in: user avatar + logout -->
          <template v-if="isLoggedIn">
            <div class="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-slate-900">
              <img
                v-if="user?.image"
                :src="user.image"
                :alt="user.firstName"
                class="h-6 w-6 rounded-full object-cover"
              />
              <p class="font-semibold text-slate-900 dark:text-white">{{ user?.firstName }}</p>
            </div>
            <button
              class="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-red-400 hover:text-red-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-red-400 dark:hover:text-red-400"
              @click="handleLogout"
            >
              Log out
            </button>
          </template>

          <!-- Not logged in: login button -->
          <template v-else>
            <RouterLink
              to="/login"
              class="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/15 dark:text-slate-200 dark:hover:border-emerald-300 dark:hover:text-emerald-200"
            >
              Log in
            </RouterLink>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>
