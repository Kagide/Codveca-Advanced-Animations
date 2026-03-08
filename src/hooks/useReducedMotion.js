import { useReducedMotion as useFramerReducedMotion } from 'framer-motion'

/**
 * Hook: useReducedMotion
 * Returns true when the user has enabled "prefer-reduced-motion".
 * Use this to conditionally skip or simplify animations.
 */
export function useReducedMotion() {
  return useFramerReducedMotion() ?? false
}
