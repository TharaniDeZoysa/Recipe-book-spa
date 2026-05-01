import { computed, reactive } from 'vue'

const storageKey = 'tharani-recipe-theme'

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') {
    return false
  }

  const saved = window.localStorage.getItem(storageKey)
  if (saved === 'dark') {
    return true
  }
  if (saved === 'light') {
    return false
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

const state = reactive({
  isDark: getInitialTheme(),
})

function applyTheme(): void {
  if (typeof document === 'undefined') {
    return
  }

  document.documentElement.classList.toggle('dark', state.isDark)
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(storageKey, state.isDark ? 'dark' : 'light')
  }
}

applyTheme()

function toggleTheme(): void {
  state.isDark = !state.isDark
  applyTheme()
}

export function useTheme() {
  return {
    isDark: computed(() => state.isDark),
    toggleTheme,
  }
}
