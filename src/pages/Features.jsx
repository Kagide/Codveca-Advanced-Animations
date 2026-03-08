import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '@components/PageTransition/PageTransition'
import { staggerContainer, fadeInUp, viewportConfig } from '@animations/variants'
import styles from './Features.module.css'

gsap.registerPlugin(ScrollTrigger)

const ANIMATION_TYPES = [
  { name: 'Fade In Up',      css: 'fade',    desc: 'Elements rise and fade into view as you scroll.',    library: 'Framer Motion' },
  { name: 'Scale Bounce',    css: 'scale',   desc: 'Spring physics create natural, bouncy scale reveals.',library: 'Framer Motion' },
  { name: 'Clip Path Wipe',  css: 'clip',    desc: 'Cinematic clip-path reveals with directional control.',library: 'Framer Motion' },
  { name: 'GSAP Scrub',      css: 'scrub',   desc: 'Scrub-linked animations tied precisely to scroll.',  library: 'GSAP' },
  { name: 'Stagger Grid',    css: 'stagger', desc: 'Children animate in sequence with adjustable delay.', library: 'Framer Motion' },
  { name: 'Spring Physics',  css: 'spring',  desc: 'Real spring simulation for organic motion feel.',     library: 'Framer Motion' },
]

const BOX_VARIANTS = {
  fade:    { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } },
  scale:   { hidden: { opacity: 0, scale: 0 }, visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 200 } } },
  clip:    { hidden: { clipPath: 'inset(0 100% 0 0)' }, visible: { clipPath: 'inset(0 0% 0 0)' } },
  scrub:   { hidden: { opacity: 0.2, x: -40 }, visible: { opacity: 1, x: 0 } },
  stagger: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } },
  spring:  { hidden: { opacity: 0, rotate: -15, scale: 0.5 }, visible: { opacity: 1, rotate: 0, scale: 1, transition: { type: 'spring', stiffness: 150 } } },
}

function AnimationDemo({ item }) {
  const variant = BOX_VARIANTS[item.css]

  return (
    <motion.div
      className={styles.demoCard}
      variants={fadeInUp}
      whileHover={{ borderColor: 'rgba(232,255,71,0.3)' }}
    >
      {/* Preview box */}
      <div className={styles.demoPreview}>
        <motion.div
          className={styles.demoBox}
          variants={variant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '0px 0px -20px 0px' }}
          transition={{ duration: 0.6 }}
        />
      </div>

      {/* Info */}
      <div className={styles.demoInfo}>
        <span className={`${styles.demoLib} ${item.library === 'GSAP' ? styles.gsap : styles.framer}`}>
          {item.library}
        </span>
        <h3 className={styles.demoName}>{item.name}</h3>
        <p className={styles.demoDesc}>{item.desc}</p>
      </div>
    </motion.div>
  )
}

export default function FeaturesPage() {
  const marqueeRef = useRef(null)

  useEffect(() => {
    if (!marqueeRef.current) return
    const ctx = gsap.context(() => {
      const track = marqueeRef.current.querySelector(`.${styles.marqueeTrack}`)
      gsap.to(track, { xPercent: -50, duration: 15, ease: 'none', repeat: -1 })
    }, marqueeRef)
    return () => ctx.revert()
  }, [])

  return (
    <PageTransition>
      <div className={styles.page}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className="container">
            <motion.p
              className={styles.eyebrow}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.eyebrowDot} />
              Animation Library
            </motion.p>
            <motion.h1
              className={styles.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              EVERY<br />
              <em className={styles.titleItalic}>technique</em><br />
              EXPLORED
            </motion.h1>
            <motion.p
              className={styles.subtitle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Six animation paradigms, each demonstrated live with real working code.
              Scroll to see them trigger in the viewport.
            </motion.p>
          </div>
        </section>

        {/* Demo grid */}
        <section className={styles.demos}>
          <div className="container">
            <motion.div
              className={styles.grid}
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              {ANIMATION_TYPES.map((item) => (
                <AnimationDemo key={item.name} item={item} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Marquee */}
        <div ref={marqueeRef} className={styles.marqueeWrap} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...Array(4)].map((_, i) => (
              <span key={i} className={styles.marqueeItem}>
                FRAMER MOTION &nbsp;·&nbsp; GSAP SCROLLTRIGGER &nbsp;·&nbsp; SPRING PHYSICS &nbsp;·&nbsp; GPU ACCELERATED &nbsp;·&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
