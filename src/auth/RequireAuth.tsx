import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from './auth-context.ts'

export function RequireAuth() {
  const { ready, authenticated } = useAuth()

  if (!ready) {
    return (
      <div className="grid min-h-screen place-items-center px-6">
        <p className="font-serif text-3xl">Sessie controleren</p>
      </div>
    )
  }

  if (!authenticated) return <Navigate to="/login" replace />
  return <Outlet />
}
