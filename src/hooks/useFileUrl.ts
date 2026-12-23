import { useEffect, useState } from 'react'
import { getFile } from '../services/api'

/** Object URL for a stored file; revoked automatically. */
export function useFileUrl(fileId: string | undefined) {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!fileId) return setUrl(null)
    let objectUrl: string | null = null
    let cancelled = false
    getFile(fileId).then((blob) => {
      if (cancelled || !blob) return
      objectUrl = URL.createObjectURL(blob)
      setUrl(objectUrl)
    })
    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [fileId])
  return url
}
