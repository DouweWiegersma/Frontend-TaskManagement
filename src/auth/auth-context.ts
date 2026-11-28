import { createContext, useContext } from 'react'
import type { User } from '../types/api.ts'

export type AuthState = {
  ready: boolean
  authenticated: boolean
  profile: User | null
  username: string
  error: string | null
  profileError: string | null
  login: () => void
  logout: () => void
}

export const AuthContext = createContext<AuthState | null>(null)

export function useAuth(): AuthState {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth buiten AuthProvider')
  return value
}
