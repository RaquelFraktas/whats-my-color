import { useCallback, useEffect, useState } from 'react'

/**
 * Holds one temporary in-memory URL (blob:...) that an <img> can display.
 *
 * Call `setBlob(file)` from an event handler to create a new URL. The effect
 * below revokes the previous URL whenever it is replaced, and the current one
 * when the component unmounts, so the browser can free that image's memory.
 */
export function useObjectUrl() {
  const [url, setUrl] = useState<string | null>(null)

  const setBlob = useCallback((blob: Blob | null) => {
    setUrl(blob ? URL.createObjectURL(blob) : null)
  }, [])

  useEffect(() => {
    if (!url) return
    return () => URL.revokeObjectURL(url)
  }, [url])

  return { url, setBlob }
}
