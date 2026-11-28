import Keycloak from 'keycloak-js'

const url = import.meta.env.VITE_KEYCLOAK_URL
const realm = import.meta.env.VITE_KEYCLOAK_REALM
const clientId = import.meta.env.VITE_KEYCLOAK_CLIENT_ID

export const keycloakConfigError =
  !url || !realm || !clientId
    ? 'Keycloak staat nog niet in frontend/.env. Vul VITE_KEYCLOAK_URL, VITE_KEYCLOAK_REALM en VITE_KEYCLOAK_CLIENT_ID in. Gebruik een public client met PKCE en redirect http://localhost:3000/*.'
    : null

export const keycloak = keycloakConfigError
  ? null
  : new Keycloak({ url, realm, clientId })

let initPromise: Promise<boolean> | null = null

export function initAuth(): Promise<boolean> {
  if (!keycloak) return Promise.resolve(false)
  if (!initPromise) {
    initPromise = keycloak
      .init({
        onLoad: 'check-sso',
        pkceMethod: 'S256',
        checkLoginIframe: false,
        silentCheckSsoRedirectUri: `${window.location.origin}/silent-check-sso.html`,
      })
      .catch((error: unknown) => {
        initPromise = null
        throw error
      })
  }
  return initPromise
}

export function login(): void {
  void keycloak?.login({ redirectUri: `${window.location.origin}/` })
}

export function logout(): void {
  void keycloak?.logout({ redirectUri: `${window.location.origin}/login` })
}

export async function getAccessToken(): Promise<string> {
  if (!keycloak?.authenticated || !keycloak.token) {
    throw new Error('Je bent niet ingelogd.')
  }
  try {
    await keycloak.updateToken(30)
  } catch {
    login()
    throw new Error('Opnieuw inloggen vereist.')
  }
  if (!keycloak.token) throw new Error('Geen toegangstoken.')
  return keycloak.token
}

export function preferredUsername(): string {
  const username = keycloak?.tokenParsed?.preferred_username
  return typeof username === 'string' ? username : ''
}
