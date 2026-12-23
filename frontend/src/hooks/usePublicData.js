import { useEffect, useState } from 'react'

const PREFIX = 'pf_cache:'

export const readCache = (key) => {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : undefined
  } catch {
    return undefined
  }
}

export const writeCache = (key, value) => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    /* storage full or disabled: the page still works without the cache */
  }
}

/**
 * Public content that renders immediately and refreshes quietly.
 * First render uses the last copy this browser saw, or the build-time snapshot; then the API
 * result replaces it and is saved for next time. `loading` is only true when there was nothing
 * to show at all.
 */
export function usePublicData(key, fetcher, fallback) {
  const [data, setData] = useState(() => readCache(key) ?? fallback)
  const [loading, setLoading] = useState(() => readCache(key) === undefined && (fallback == null || fallback.length === 0))

  useEffect(() => {
    let active = true
    fetcher()
      .then((res) => {
        if (!active) return
        const value = res.data ?? fallback
        setData(value)
        writeCache(key, value)
      })
      .catch(() => {})
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
    // The fetcher is recreated each render; the key identifies the request.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return [data, loading]
}
