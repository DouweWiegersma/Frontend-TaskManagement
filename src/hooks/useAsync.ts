import { useCallback, useEffect, useState } from 'react'

export function useAsync<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)
  const [trackedLoader, setTrackedLoader] = useState(() => loader)

  if (trackedLoader !== loader) {
    setTrackedLoader(loader)
    setData(null)
    setLoading(true)
    setError(null)
  }

  const reload = useCallback(() => {
    setTick((value) => value + 1)
  }, [])

  useEffect(() => {
    let active = true
    loader()
      .then((value) => {
        if (!active) return
        setData(value)
        setError(null)
      })
      .catch((err: unknown) => {
        if (!active) return
        setError(err instanceof Error ? err.message : 'Er ging iets mis')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [loader, tick])

  return { data, loading, error, reload }
}
