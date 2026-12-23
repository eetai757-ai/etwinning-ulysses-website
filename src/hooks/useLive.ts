import { useCallback, useEffect, useRef, useState } from 'react'
import { subscribe, type Collection } from '../services/db'

/** Runs an async query and re-runs it whenever one of the collections changes. */
export function useLive<T>(query: () => Promise<T>, collections: Collection[], deps: unknown[] = []) {
  const [data, setData] = useState<T | undefined>(undefined)
  const [error, setError] = useState<unknown>(null)
  const queryRef = useRef(query)
  queryRef.current = query

  const run = useCallback(() => {
    queryRef
      .current()
      .then((d) => {
        setData(d)
        setError(null)
      })
      .catch(setError)
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(run, deps)
  useEffect(() => subscribe(collections, run), [collections.join(','), run]) // eslint-disable-line react-hooks/exhaustive-deps

  return { data, error, loading: data === undefined && !error, refresh: run }
}
