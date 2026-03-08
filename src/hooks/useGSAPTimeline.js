import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Hook: useGSAPTimeline
 * Manages a GSAP timeline lifecycle tied to a component.
 * Returns a ref to attach to the root element and a timeline ref.
 */
export function useGSAPTimeline(buildTimeline, deps = []) {
  const containerRef = useRef(null)
  const timelineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      timelineRef.current = buildTimeline(containerRef)
    }, containerRef)

    return () => {
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { containerRef, timelineRef }
}
