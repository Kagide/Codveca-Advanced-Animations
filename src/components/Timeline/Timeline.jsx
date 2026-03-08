import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { viewportConfig } from '@animations/variants'
import styles from './Timeline.module.css'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  { num: '01', label: 'Initialize',  detail: 'Setup GSAP context and register plugins' },
  { num: '02', label: 'Build',       detail: 'Construct timeline with easing and stagger' },
  { num: '03', label: 'Trigger',     detail: 'Bind to ScrollTrigger for scroll-sync' },
  { num: '04', label: 'Orchestrate', detail: 'Sequence nested timelines and callbacks' },
  { num: '05', label: 'Optimize',    detail: 'GPU-accelerate with will-change transforms' },
]

export default function TimelineSection() {
  const sectionRef    = useRef(null)
  const progressRef   = useRef(null)
  const stepsRef      = useRef([])
  const counterRef    = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
     
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      })


      tl.to(progressRef.current, { scaleX: 1, ease: 'none' }, 0)


      stepsRef.current.forEach((el, i) => {
        if (!el) return
        const dot   = el.querySelector(`.${styles.stepDot}`)
        const label = el.querySelector(`.${styles.stepLabel}`)
        const detail = el.querySelector(`.${styles.stepDetail}`)

        tl.to(dot,   { scale: 1.5, background: '#e8ff47', borderColor: '#e8ff47', duration: 0.15 },  i * 0.18)
          .to(label,  { color: '#f0f0f8', x: 0, opacity: 1, duration: 0.15 }, i * 0.18)
          .to(detail, { opacity: 1, y: 0, duration: 0.15 }, i * 0.18 + 0.05)
          .to(dot,    { scale: 1, duration: 0.1 }, i * 0.18 + 0.2)
      })

     
      tl.to(counterRef.current, {
        textContent: 100,
        duration: 0.9,
        ease: 'none',
        snap: { textContent: 1 },
        onUpdate() {
          if (counterRef.current) {
            counterRef.current.textContent = Math.round(parseFloat(counterRef.current.textContent)) + '%'
          }
        },
      }, 0)

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={`container ${styles.inner}`}>

       
        <motion.div
          className={styles.left}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            GSAP ScrollTrigger
          </p>
          <h2 className={styles.title}>
            Pinned<br />
            <em className={styles.titleItalic}>Timeline</em>
          </h2>
          <p className={styles.desc}>
            Scroll through this section to watch the GSAP timeline execute step by step.
            The section is pinned while the animation scrubs in sync with your scroll position.
          </p>

         
          <div className={styles.counterWrap}>
            <span ref={counterRef} className={styles.counter}>0%</span>
            <span className={styles.counterLabel}>Timeline progress</span>
          </div>
        </motion.div>

      
        <div className={styles.right}>
       
          <div className={styles.progressTrack}>
            <div
              ref={progressRef}
              className={styles.progressFill}
              style={{ transformOrigin: 'left' }}
            />
          </div>

         
          <div className={styles.steps}>
            {STEPS.map((step, i) => (
              <div
                key={step.num}
                ref={(el) => (stepsRef.current[i] = el)}
                className={styles.step}
              >
                <div className={styles.stepDot} />
                <div className={styles.stepContent}>
                  <div className={styles.stepNum}>{step.num}</div>
                  <div className={styles.stepLabel}>{step.label}</div>
                  <div className={styles.stepDetail}>{step.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
