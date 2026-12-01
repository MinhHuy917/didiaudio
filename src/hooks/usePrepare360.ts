'use client'

import { useEffect, useRef, useState } from 'react'

/** Prepare once, one screen ahead of scrolling into the product. */
export function usePrepare360(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  const [prepared, setPrepared] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!enabled || !node || prepared) return
    if (!('IntersectionObserver' in window)) {
      setPrepared(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPrepared(true)
          observer.disconnect()
        }
      },
      { rootMargin: `${window.innerHeight}px 0px` },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [enabled, prepared])

  return { ref, prepared }
}
