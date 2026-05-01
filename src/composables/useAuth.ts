import { computed, reactive } from 'vue'

export interface AuthUser {
  id: number
  username: string
  email: string
  firstName: string
  lastName: string
  image: string
  token: string
}

interface AuthState {
  user: AuthUser | null
  loading: boolean
  error: string
}

// ---------------------------------------------------------------------------
// Local credential store — no external API required
// ---------------------------------------------------------------------------
interface LocalCredential {
  username: string
  password: string
  user: Omit<AuthUser, 'token'>
}

const LOCAL_USERS: LocalCredential[] = [
  {
    username: 'tharani',
    password: 'tharani123',
    user: {
      id: 1,
      username: 'tharani',
      email: 'tharani@recipebook.com',
      firstName: 'Tharani',
      lastName: 'Chef',
      image: 'https://ui-avatars.com/api/?name=Tharani+Chef&background=0f172a&color=ffffff&size=128&bold=true&rounded=true',
    },
  },
  {
    username: 'admin',
    password: 'admin123',
    user: {
      id: 2,
      username: 'admin',
      email: 'admin@recipebook.com',
      firstName: 'Admin',
      lastName: 'User',
      image: 'https://ui-avatars.com/api/?name=Admin+User&background=34d399&color=0f172a&size=128&bold=true&rounded=true',
    },
  },
  {
    username: 'guest',
    password: 'guest123',
    user: {
      id: 3,
      username: 'guest',
      email: 'guest@recipebook.com',
      firstName: 'Guest',
      lastName: '',
      image: 'https://ui-avatars.com/api/?name=Guest&background=64748b&color=ffffff&size=128&bold=true&rounded=true',
    },
  },
]

function generateToken(username: string): string {
  const payload = btoa(JSON.stringify({ sub: username, iat: Date.now() }))
  return `local.${payload}.sig`
}

// ---------------------------------------------------------------------------
// Persistent state
// ---------------------------------------------------------------------------
const storageKey = 'tharani-recipe-auth'

function loadStoredUser(): AuthUser | null {
  try {
    const stored = window.localStorage.getItem(storageKey)
    if (stored) {
      return JSON.parse(stored) as AuthUser
    }
  } catch {
    // ignore
  }
  return null
}

const state = reactive<AuthState>({
  user: loadStoredUser(),
  loading: false,
  error: '',
})

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------
async function login(username: string, password: string): Promise<boolean> {
  state.loading = true
  state.error = ''

  // Small artificial delay to simulate async work
  await new Promise<void>((resolve) => window.setTimeout(resolve, 350))

  const match = LOCAL_USERS.find(
    (c) => c.username === username.trim() && c.password === password,
  )

  if (!match) {
    state.error = 'Invalid username or password.'
    state.loading = false
    return false
  }

  const authUser: AuthUser = {
    ...match.user,
    token: generateToken(match.username),
  }

  state.user = authUser
  window.localStorage.setItem(storageKey, JSON.stringify(authUser))
  state.loading = false
  return true
}

function logout(): void {
  state.user = null
  window.localStorage.removeItem(storageKey)
}

export function useAuth() {
  return {
    user: computed(() => state.user),
    isLoggedIn: computed(() => state.user !== null),
    loading: computed(() => state.loading),
    error: computed(() => state.error),
    login,
    logout,
  }
}
