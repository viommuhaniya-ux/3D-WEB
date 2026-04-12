import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Custom hook to create a GSAP ScrollTrigger animation.
 * Handles cleanup automatically on unmount.
 */
export function useGsapScrollTrigger(
  callback: (ctx: gsap.Context) => void,
  deps: React.DependencyList = []
) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      callback(ctx)
    }, containerRef)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return containerRef
}

/**
 * Refresh ScrollTrigger — useful after dynamic content loads.
 */
export function refreshScrollTrigger() {
  ScrollTrigger.refresh()
}

export { gsap, ScrollTrigger }
