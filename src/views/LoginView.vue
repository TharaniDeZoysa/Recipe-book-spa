<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { login, loading, error } = useAuth()

const username = ref('')
const password = ref('')

async function handleLogin(): Promise<void> {
  const success = await login(username.value, password.value)
  if (success) {
    await router.push('/')
  }
}
</script>

<template>
  <div class="flex min-h-[80vh] items-center justify-center px-4">
    <div class="w-full max-w-md">
      <!-- Card -->
      <div class="overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-900/80">
        <!-- Header -->
        <div class="bg-slate-900 px-8 py-8 text-center dark:bg-emerald-400">
          <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-3xl font-bold text-white dark:text-slate-950">
            T
          </div>
          <h1 class="font-serif text-2xl font-bold text-white dark:text-slate-950">Welcome Back</h1>
          <p class="mt-1 text-sm text-white/70 dark:text-slate-800">Sign in to Tharani's Recipe Book</p>
        </div>

        <!-- Form -->
        <div class="space-y-5 px-8 py-8">
          <!-- Demo hint -->
          <div class="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm dark:border-emerald-400/20 dark:bg-emerald-400/10">
            <p class="font-semibold text-emerald-800 dark:text-emerald-300">Demo credentials</p>
            <p class="mt-0.5 text-emerald-700 dark:text-emerald-400">Username: <code class="font-mono">tharani</code> &nbsp; Password: <code class="font-mono">tharani123</code></p>
            <p class="mt-1 text-emerald-600 dark:text-emerald-500">Also try: <code class="font-mono">admin</code> / <code class="font-mono">admin123</code> &nbsp;|&nbsp; <code class="font-mono">guest</code> / <code class="font-mono">guest123</code></p>
          </div>

          <!-- Error -->
          <div
            v-if="error"
            class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300"
          >
            {{ error }}
          </div>

          <div class="space-y-4">
            <div class="space-y-1.5">
              <label class="text-sm font-semibold text-slate-700 dark:text-slate-200" for="username">
                Username
              </label>
              <input
                id="username"
                v-model="username"
                type="text"
                placeholder="e.g. emilys"
                autocomplete="username"
                class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400"
                @keyup.enter="handleLogin"
              />
            </div>

            <div class="space-y-1.5">
              <label class="text-sm font-semibold text-slate-700 dark:text-slate-200" for="password">
                Password
              </label>
              <input
                id="password"
                v-model="password"
                type="password"
                placeholder="Your password"
                autocomplete="current-password"
                class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 dark:border-white/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-emerald-400"
                @keyup.enter="handleLogin"
              />
            </div>
          </div>

          <button
            :disabled="loading || !username || !password"
            class="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
            @click="handleLogin"
          >
            <span v-if="loading">Signing in…</span>
            <span v-else>Sign In</span>
          </button>

          <p class="text-center text-xs text-slate-500 dark:text-slate-400">
            Authentication is handled locally — no external services required.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
