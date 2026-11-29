import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router'

/**
 * Scrolls on route changes only. In-page anchor links (#about, …) keep the
 * browser's native smooth scrolling.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const prev = useRef<string | null>(null)

  useLayoutEffect(() => {
    if (prev.current === null || prev.current !== pathname) {
      const el = pathname === '/' && hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      if (el) el.scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    }
    prev.current = pathname
  }, [pathname, hash])

  return null
}
