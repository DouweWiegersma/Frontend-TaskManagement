import type { ReactNode } from 'react'
import { primaryButtonClass } from '../../lib/styles.ts'

export function LoadingBlock({ label }: { label: string }) {
  return (
    <div className="grid gap-3" aria-busy="true" aria-live="polite">
      <p className="text-sm uppercase tracking-[0.16em] text-muted">{label}</p>
      <div className="h-28 animate-pulse rounded-2xl bg-rail" />
      <div className="h-28 animate-pulse rounded-2xl bg-rail" />
    </div>
  )
}

export function ErrorNote({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="rounded-2xl border border-copper/40 bg-copper/10 px-4 py-3 text-sm text-copper-dark" role="alert">
      <p>{message}</p>
      {onRetry ? (
        <button type="button" className={`${primaryButtonClass} mt-3`} onClick={onRetry}>
          Opnieuw
        </button>
      ) : null}
    </div>
  )
}

export function EmptyNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-line bg-panel/70 px-6 py-10">
      <h2 className="font-serif text-3xl">{title}</h2>
      <div className="mt-2 max-w-md text-muted">{children}</div>
    </div>
  )
}
