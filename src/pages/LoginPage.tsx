import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth/auth-context.ts'
import { primaryButtonClass } from '../lib/styles.ts'

export function LoginPage() {
  const { ready, authenticated, error, login } = useAuth()

  useEffect(() => {
    document.title = 'Inloggen · Werkbord'
  }, [])

  if (ready && authenticated) return <Navigate to="/" replace />

  return (
    <div className="grid min-h-screen md:grid-cols-[1.15fr_0.85fr]">
      <section className="flex flex-col justify-between px-6 py-10 md:px-14 md:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-copper">Taskmanagement</p>
        <div className="my-10">
          <h1 className="max-w-xl font-serif text-6xl leading-[0.92] text-ink md:text-7xl">Werkbord</h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            Log in, open een project, maak een taak aan en schuif die van gepland naar archief.
          </p>
          <div className="mt-8 flex gap-2" aria-hidden="true">
            <span className="h-2.5 w-10 rounded-full bg-copper" />
            <span className="h-2.5 w-10 rounded-full bg-accent-3" />
            <span className="h-2.5 w-10 rounded-full bg-accent-2" />
            <span className="h-2.5 w-10 rounded-full bg-warn" />
          </div>
        </div>
        <ul className="grid gap-3 text-sm">
          <li className="border-t border-line pt-3">Projecten met een begin- en einddatum</li>
          <li className="border-t border-line pt-3">Status en prioriteit, één stap tegelijk</li>
          <li className="border-t border-line pt-3">Een reactie bij elke taak</li>
        </ul>
      </section>
      <section className="relative flex items-center overflow-hidden px-6 py-10 md:px-12">
        <div
          className="absolute inset-0 bg-gradient-to-br from-copper/25 via-accent-3/20 to-accent-2/25"
          aria-hidden="true"
        />
        <div className="relative w-full max-w-sm rounded-3xl border border-line bg-panel/95 p-6 shadow-lg shadow-ink/10 backdrop-blur-sm">
          <div className="mb-5 flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 w-6 rounded-full bg-copper" />
            <span className="h-1.5 w-6 rounded-full bg-accent-3" />
            <span className="h-1.5 w-6 rounded-full bg-accent-2" />
          </div>
          <h2 className="font-serif text-3xl">Inloggen</h2>
          <p className="mt-2 text-sm text-muted">Welkom terug op Werkbord.</p>
          {error ? (
            <p className="mt-4 text-sm text-copper-dark" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="button"
            className={`${primaryButtonClass} mt-6 w-full`}
            onClick={login}
            disabled={!ready || Boolean(error)}
          >
            {ready ? 'Doorgaan' : 'Sessie controleren'}
          </button>
        </div>
      </section>
    </div>
  )
}
