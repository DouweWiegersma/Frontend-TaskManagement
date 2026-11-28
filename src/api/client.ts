import { getAccessToken } from '../auth/keycloak.ts'

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:9090'

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function fallbackMessage(status: number): string {
  if (status === 400) return 'De invoer is niet geldig.'
  if (status === 401) return 'Opnieuw inloggen vereist.'
  if (status === 404) return 'Niet gevonden.'
  if (status >= 500) return 'De server kon dit verzoek niet verwerken.'
  return 'Verzoek mislukt.'
}

async function readError(response: Response): Promise<string> {
  const fallback = fallbackMessage(response.status)
  const text = await response.text()
  if (!text) return fallback
  try {
    const body = JSON.parse(text) as { message?: string; detail?: string; error?: string }
    const message = body.message || body.detail || body.error
    if (!message || message === 'No message available') return fallback
    return message
  } catch {
    return text
  }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${apiUrl}${path}`
  const token = await getAccessToken()
  const headers = new Headers(options.headers)
  headers.set('Authorization', `Bearer ${token}`)
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await fetch(url, { ...options, headers })

  if (response.status === 401) {
    throw new ApiError(401, 'Token geweigerd door de API (401). Controleer audience/issuer in Keycloak.')
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readError(response))
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}
