import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useReducedMotion } from '@hooks/useReducedMotion'
import { fadeIn, buttonTap } from '@animations/variants'
import styles from './Hero.module.css'

try { gsap.registerPlugin(SplitText) } catch(_) {}

const STATS = [
  { value: '60', unit: 'FPS', label: 'Buttery smooth' },
  { value: '12+', unit: '',   label: 'Animation types' },
  { value: '100', unit: '%',  label: 'GPU accelerated' },
]

export default function Hero() {
  const prefersReduced = useReducedMotion()
  const heroRef        = useRef(null)
  const headlineRef    = useRef(null)
  const timelineRef    = useRef(null)

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const yParallax = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity   = useTransform(scrollYProgress, [0, 0.6], [1, 0])


  useEffect(() => {
    if (prefersReduced || !headlineRef.current) return

    const lines = headlineRef.current.querySelectorAll('.hero-line')
    timelineRef.current = gsap.timeline({ delay: 0.2 })

    timelineRef.current
      .set(lines, { yPercent: 110, opacity: 0 })
      .to(lines, {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.12,
      })

    return () => { timelineRef.current?.kill() }
  }, [prefersReduced])

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Hero">
     
      <div className={styles.gridBg} aria-hidden="true" />

  
      <div className={styles.blobs} aria-hidden="true">
        <motion.div
          className={`${styles.blob} ${styles.blob1}`}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className={`${styles.blob} ${styles.blob2}`}
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <motion.div
        className={`container ${styles.content}`}
        style={{ y: prefersReduced ? 0 : yParallax, opacity }}
      >
  
        <motion.div
          className={styles.eyebrow}
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
        >
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <span className={styles.eyebrowText}>Advanced Web Animations</span>
          <span className={styles.eyebrowLine} aria-hidden="true" />
        </motion.div>

        <h1 ref={headlineRef} className={styles.headline} aria-label="Motion is the new language">
          <span className={styles.lineWrap}>
            <span className={`${styles.line} hero-line`}>MOTION</span>
          </span>
          <span className={styles.lineWrap}>
            <span className={`${styles.line} ${styles.lineItalic} hero-line`}>is the new</span>
          </span>
          <span className={styles.lineWrap}>
            <span className={`${styles.line} ${styles.lineAccent} hero-line`}>LANGUAGE</span>
          </span>
        </h1>

  
        <motion.p
          className={styles.sub}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          Pushing the boundaries of what's possible in the browser.<br />
          Silky 60fps animations, GPU-accelerated, fully accessible.
        </motion.p>


        <motion.div
          className={styles.ctas}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div whileTap={buttonTap}>
            <Link to="/features" className={styles.btnPrimary}>
              <span>Explore animations</span>
              <motion.span
                className={styles.btnArrow}
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                aria-hidden="true"
              >→</motion.span>
            </Link>
          </motion.div>
          <motion.div whileTap={buttonTap}>
            <Link to="/work" className={styles.btnSecondary}>
              View showcase
            </Link>
          </motion.div>
        </motion.div>

       
        <motion.div
          className={styles.stats}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
        >
          {STATS.map((s, i) => (
            <div key={i} className={styles.stat}>
              <span className={styles.statValue}>
                {s.value}
                <span className={styles.statUnit}>{s.unit}</span>
              </span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

     
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        aria-hidden="true"
      >
        <motion.div
          className={styles.scrollLine}
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut', delay: 0.5 }}
        />
        <span className={styles.scrollText}>Scroll</span>
      </motion.div>
    </section>
  )
}
