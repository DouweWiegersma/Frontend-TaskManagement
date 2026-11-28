import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { createUser, getMe } from '../api/users.ts'
import type { User } from '../types/api.ts'
import { AuthContext, type AuthState } from './auth-context.ts'
import { initAuth, keycloakConfigError, login, logout, preferredUsername } from './keycloak.ts'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(() => Boolean(keycloakConfigError))
  const [authenticated, setAuthenticated] = useState(false)
  const [profile, setProfile] = useState<User | null>(null)
  const [error, setError] = useState<string | null>(keycloakConfigError)
  const [profileError, setProfileError] = useState<string | null>(null)

  useEffect(() => {
    if (keycloakConfigError) return
    let active = true
    initAuth()
      .then((isAuthenticated) => {
        if (!active) return
        setAuthenticated(isAuthenticated)
        setReady(true)
      })
      .catch(() => {
        if (!active) return
        setError('Keycloak is niet bereikbaar. Controleer de URL, realm en client in frontend/.env.')
        setReady(true)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!ready || !authenticated) return
    let active = true
    createUser()
      .then(() => getMe())
      .then((user) => {
        if (active) setProfile(user)
      })
      .catch((err: unknown) => {
        if (!active) return
        setProfileError(err instanceof Error ? err.message : 'Profiel ophalen mislukte.')
      })
    return () => {
      active = false
    }
  }, [ready, authenticated])

  const value = useMemo<AuthState>(() => {
    const tokenName = preferredUsername()
    return {
      ready,
      authenticated,
      profile,
      username: profile?.userName || tokenName,
      error,
      profileError,
      login,
      logout,
    }
  }, [authenticated, error, profile, profileError, ready])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
