import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { staggerContainer, fadeInUp, viewportConfig } from '@animations/variants'
import styles from './Testimonials.module.css'

const TESTIMONIALS = [
  {
    id: 1,
    quote: "The animations on this site are the most fluid I've seen in production. Every interaction feels intentional and polished. This is what modern web should feel like.",
    author: 'Aria Chen',
    role: 'Creative Director, Studio Flux',
    avatar: 'AC',
    accent: '#e8ff47',
  },
  {
    id: 2,
    quote: "Technically impressive — 60fps across all devices, fully accessible, and the GSAP timeline work is masterful. Rare to see animation and performance done right together.",
    author: 'Marcus Webb',
    role: 'Frontend Architect, TechCorp',
    avatar: 'MW',
    accent: '#00d4ff',
  },
  {
    id: 3,
    quote: "I've studied dozens of animation portfolios. This one stands out because it demonstrates real understanding of motion design principles, not just technical tricks.",
    author: 'Yuki Tanaka',
    role: 'Motion Designer, Framelab',
    avatar: 'YT',
    accent: '#ff4d6d',
  },
]

function TestimonialCard({ testimonial, index }) {
  const cardRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40 * (index % 2 === 0 ? 1 : -1), -40 * (index % 2 === 0 ? 1 : -1)])

  return (
    <motion.div ref={cardRef} style={{ y }} variants={fadeInUp}>
      <article className={styles.card}>
       
        <div className={styles.quoteMark} style={{ color: testimonial.accent }} aria-hidden="true">"</div>

        <blockquote className={styles.quote}>
          {testimonial.quote}
        </blockquote>

        <footer className={styles.cardFooter}>
          <div className={styles.avatar} style={{ background: testimonial.accent + '22', color: testimonial.accent }}>
            {testimonial.avatar}
          </div>
          <div className={styles.authorInfo}>
            <cite className={styles.author}>{testimonial.author}</cite>
            <span className={styles.role}>{testimonial.role}</span>
          </div>
        </footer>

     
        <motion.div
          className={styles.accentBar}
          style={{ background: testimonial.accent }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewportConfig}
          transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
        />
      </article>
    </motion.div>
  )
}

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
       
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Testimonials
          </p>
          <h2 className={styles.title}>
            What people<br />
            <em className={styles.titleItalic}>are saying</em>
          </h2>
        </motion.div>

      
        <motion.div
          className={styles.grid}
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
