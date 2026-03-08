import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { staggerContainer, fadeInUp, viewportConfig } from '@animations/variants'
import styles from './Features.module.css'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    number: '01',
    title: 'GPU Accelerated',
    desc: 'Every animation runs on the GPU using transform and opacity. Zero layout shifts, buttery 60fps performance guaranteed.',
    icon: '⚡',
    accent: '#e8ff47',
  },
  {
    number: '02',
    title: 'Framer Motion',
    desc: 'Declarative animations with spring physics, gesture recognition, and orchestrated sequences that feel natural.',
    icon: '🌊',
    accent: '#00d4ff',
  },
  {
    number: '03',
    title: 'GSAP Timelines',
    desc: 'Complex multi-step sequences with precise timing control and ScrollTrigger for cinematic scroll experiences.',
    icon: '🎬',
    accent: '#ff4d6d',
  },
  {
    number: '04',
    title: 'Accessible',
    desc: 'Fully respects prefers-reduced-motion. Every animation degrades gracefully. Screen reader compatible.',
    icon: '♿',
    accent: '#a78bfa',
  },
  {
    number: '05',
    title: 'Scroll Driven',
    desc: 'Elements animate in viewport using IntersectionObserver and scroll progress. Parallax, pin, scrub effects.',
    icon: '📜',
    accent: '#34d399',
  },
  {
    number: '06',
    title: 'Micro Interactions',
    desc: 'Magnetic hover effects, button press feedback, cursor tracking. Every interaction feels alive and intentional.',
    icon: '✨',
    accent: '#fb923c',
  },
]

function FeatureCard({ feature, index }) {
  return (
    <motion.article
      className={styles.card}
      variants={fadeInUp}
      whileHover={{ y: -6, borderColor: feature.accent + '44' }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.cardTop}>
        <span className={styles.cardNumber} style={{ color: feature.accent }}>{feature.number}</span>
        <span className={styles.cardIcon} aria-hidden="true">{feature.icon}</span>
      </div>
      <h3 className={styles.cardTitle}>{feature.title}</h3>
      <p className={styles.cardDesc}>{feature.desc}</p>
      <motion.div
        className={styles.cardLine}
        style={{ background: feature.accent }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewportConfig}
        transition={{ duration: 0.6, delay: index * 0.05 + 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.article>
  )
}

export default function Features() {
  const containerRef = useRef(null)
  const marqueeRef   = useRef(null)

 
  useEffect(() => {
    if (!marqueeRef.current) return

    const ctx = gsap.context(() => {
      const items = marqueeRef.current.querySelectorAll('.marquee-item')
      gsap.to(items, {
        xPercent: -100,
        repeat: -1,
        duration: 20,
        ease: 'none',
        modifiers: {
          xPercent: gsap.utils.wrap(-100, 0),
        },
      })
    }, marqueeRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className={styles.features} ref={containerRef}>
    
      <div className={styles.marqueeWrapper} aria-hidden="true">
        <div ref={marqueeRef} className={styles.marquee}>
          {[...Array(6)].map((_, i) => (
            <span key={i} className={`${styles.marqueeItem} marquee-item`}>
              FRAMER MOTION &nbsp;·&nbsp; GSAP &nbsp;·&nbsp; SCROLL TRIGGER &nbsp;·&nbsp; SPRING PHYSICS &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      <div className={`container ${styles.inner}`}>
      
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            What's inside
          </p>
          <h2 className={styles.title}>
            Built for the<br />
            <em className={styles.titleItalic}>modern web</em>
          </h2>
          <p className={styles.subtitle}>
            A carefully crafted collection of animation patterns, each demonstrating
            a different technique from the frontend animation toolkit.
          </p>
        </motion.div>

       
        <motion.div
          className={styles.grid}
          variants={staggerContainer(0.08, 0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.number} feature={f} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
