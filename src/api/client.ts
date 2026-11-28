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
  // #region agent log
  fetch('http://127.0.0.1:7521/ingest/e15d7e41-4d5a-409d-8114-fde84331ac9b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'dc6f79'},body:JSON.stringify({sessionId:'dc6f79',runId:'post-fix',hypothesisId:'A',location:'client.ts:api:entry',message:'api call start',data:{apiUrl,path,url,method:options.method||'GET',hasBody:Boolean(options.body)},timestamp:Date.now()})}).catch(()=>{});
  // #endregion
  let token: string
  try {
    token = await getAccessToken()
    // #region agent log
    let claims: Record<string, unknown> = {}
    try {
      const payload = JSON.parse(atob(token.split('.')[1]!.replace(/-/g, '+').replace(/_/g, '/'))) as Record<string, unknown>
      claims = { iss: payload.iss, aud: payload.aud, azp: payload.azp, typ: payload.typ, exp: payload.exp }
    } catch {
      claims = { parseError: true }
    }
    fetch('http://127.0.0.1:7521/ingest/e15d7e41-4d5a-409d-8114-fde84331ac9b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'dc6f79'},body:JSON.stringify({sessionId:'dc6f79',runId:'claims',hypothesisId:'F',location:'client.ts:api:token',message:'token claims',data:{tokenLength:token.length,claims},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
  } catch (err) {
    // #region agent log
    fetch('http://127.0.0.1:7521/ingest/e15d7e41-4d5a-409d-8114-fde84331ac9b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'dc6f79'},body:JSON.stringify({sessionId:'dc6f79',runId:'post-fix',hypothesisId:'D',location:'client.ts:api:tokenError',message:'getAccessToken failed',data:{errorName:err instanceof Error?err.name:'unknown',errorMessage:err instanceof Error?err.message:String(err)},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    throw err
  }
  const headers = new Headers(options.headers)
  headers.set('Authorization', `Bearer ${token}`)
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  let response: Response
  try {
    response = await fetch(url, { ...options, headers })
  } catch (err) {
    // #region agent log
    fetch('http://127.0.0.1:7521/ingest/e15d7e41-4d5a-409d-8114-fde84331ac9b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'dc6f79'},body:JSON.stringify({sessionId:'dc6f79',runId:'post-fix',hypothesisId:'A',location:'client.ts:api:fetchError',message:'fetch threw network error',data:{url,method:options.method||'GET',errorName:err instanceof Error?err.name:'unknown',errorMessage:err instanceof Error?err.message:String(err)},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    throw err
  }

  // #region agent log
  fetch('http://127.0.0.1:7521/ingest/e15d7e41-4d5a-409d-8114-fde84331ac9b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'dc6f79'},body:JSON.stringify({sessionId:'dc6f79',runId:'post-fix',hypothesisId:'B',location:'client.ts:api:response',message:'fetch got response',data:{url,status:response.status,ok:response.ok,type:response.type},timestamp:Date.now()})}).catch(()=>{});
  // #endregion

  if (response.status === 401) {
    // #region agent log
    fetch('http://127.0.0.1:7521/ingest/e15d7e41-4d5a-409d-8114-fde84331ac9b',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'dc6f79'},body:JSON.stringify({sessionId:'dc6f79',runId:'claims',hypothesisId:'F',location:'client.ts:api:401',message:'API returned 401 with bearer token present',data:{url,status:401},timestamp:Date.now()})}).catch(()=>{});
    // #endregion
    throw new ApiError(401, 'Token geweigerd door de API (401). Controleer audience/issuer in Keycloak.')
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readError(response))
  }

  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}
