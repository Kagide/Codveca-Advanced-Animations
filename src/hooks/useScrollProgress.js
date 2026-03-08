import { useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * Hook: useScrollProgress
 * Returns scroll-based transform values for an element ref.
 * @param {object} options - { inputRange, outputRange, property }
 */
export function useScrollProgress(options = {}) {
  const ref = useRef(null)
  const {
    inputRange = [0, 1],
    outputRange = [0, 1],
  } = options

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const progress = useTransform(scrollYProgress, inputRange, outputRange)

  return { ref, scrollYProgress, progress }
}
