import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  roles: string[]
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: { firstName: string; lastName: string; email: string; password: string; confirmPassword: string }) => Promise<void>
  logout: () => void
}

// Mock users
const MOCK_USERS = [
  { id: '1', firstName: 'Ahmed',  lastName: 'Hassan', email: 'user@coffeestore.com',  password: 'User@123456',  roles: ['User'] },
  { id: '2', firstName: 'Coffee', lastName: 'Admin',  email: 'admin@coffeestore.com', password: 'Admin@123456', roles: ['Admin'] },
]

// In-memory registered users
const registeredUsers: typeof MOCK_USERS = [...MOCK_USERS]

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email, password) => {
        set({ isLoading: true })
        await new Promise(r => setTimeout(r, 600))
        const found = registeredUsers.find(u => u.email === email && u.password === password)
        if (!found) {
          set({ isLoading: false })
          throw new Error('Invalid credentials')
        }
        const { password: _, ...user } = found
        set({ user, token: 'mock-token-' + user.id, isAuthenticated: true, isLoading: false })
      },

      register: async (data) => {
        set({ isLoading: true })
        await new Promise(r => setTimeout(r, 600))
        const exists = registeredUsers.find(u => u.email === data.email)
        if (exists) {
          set({ isLoading: false })
          throw new Error('Email already registered')
        }
        const newUser = {
          id: String(Date.now()),
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: data.password,
          roles: ['User'],
        }
        registeredUsers.push(newUser)
        const { password: _, ...user } = newUser
        set({ user, token: 'mock-token-' + user.id, isAuthenticated: true, isLoading: false })
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false })
      },
    }),
    {
      name: 'auth-store',
      partialize: (state) => ({ token: state.token, user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
)