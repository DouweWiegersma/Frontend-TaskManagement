import type { ReactNode } from 'react'

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-sm text-copper-dark">{error}</span> : null}
    </label>
  )
}
