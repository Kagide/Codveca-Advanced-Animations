import { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { staggerContainer, fadeInUp, viewportConfig } from '@animations/variants'
import { useMagneticEffect } from '@hooks/useMagneticEffect'
import styles from './AnimatedCards.module.css'

const PROJECTS = [
  {
    id: 1,
    tag: 'Scroll Animation',
    title: 'Parallax Depth',
    year: '2024',
    desc: 'Multi-layer parallax with different scroll speeds creating an illusion of depth and immersion.',
    gradient: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    accent: '#e8ff47',
  },
  {
    id: 2,
    tag: 'Page Transition',
    title: 'Curtain Reveal',
    year: '2024',
    desc: 'Cinematic page transitions using clip-path animations and coordinated element entries.',
    gradient: 'linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)',
    accent: '#00d4ff',
  },
  {
    id: 3,
    tag: 'Micro Interaction',
    title: 'Magnetic Pull',
    year: '2024',
    desc: 'Cursor-tracking magnetic effects that attract UI elements toward the pointer position.',
    gradient: 'linear-gradient(135deg, #1f0035, #3d0066, #6a0dad)',
    accent: '#a78bfa',
  },
  {
    id: 4,
    tag: 'Timeline',
    title: 'Sequenced Entry',
    year: '2024',
    desc: 'GSAP timeline orchestrating complex multi-element sequences with perfect timing control.',
    gradient: 'linear-gradient(135deg, #0d1b2a, #1b2a3b, #263544)',
    accent: '#ff4d6d',
  },
]

function TiltCard({ project }) {
  const cardRef   = useRef(null)
  const mouseX    = useMotionValue(0.5)
  const mouseY    = useMotionValue(0.5)

  const rotateX = useTransform(mouseY, [0, 1], [8, -8])
  const rotateY = useTransform(mouseX, [0, 1], [-8, 8])
  const glareX  = useTransform(mouseX, [0, 1], ['0%', '100%'])
  const glareY  = useTransform(mouseY, [0, 1], ['0%', '100%'])

  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  function handleMouseMove(e) {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }

  function handleMouseLeave() {
    mouseX.set(0.5)
    mouseY.set(0.5)
  }

  return (
    <motion.div
      ref={cardRef}
      variants={fadeInUp}
      className={styles.tiltWrap}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
    >
      <motion.article
        className={styles.card}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
      
        <div className={styles.cardBg} style={{ background: project.gradient }} />

       
        <motion.div
          className={styles.glare}
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.08) 0%, transparent 60%)`,
          }}
        />

        <div className={styles.cardContent}>
          <div className={styles.cardMeta}>
            <span className={styles.cardTag} style={{ color: project.accent, borderColor: project.accent + '33' }}>
              {project.tag}
            </span>
            <span className={styles.cardYear}>{project.year}</span>
          </div>

          <h3 className={styles.cardTitle}>{project.title}</h3>
          <p className={styles.cardDesc}>{project.desc}</p>

          <motion.div
            className={styles.cardAction}
            initial={{ opacity: 0, x: -10 }}
            whileHover={{ opacity: 1, x: 0 }}
            style={{ color: project.accent }}
          >
            Explore →
          </motion.div>
        </div>

    
        <div className={styles.cornerAccent} style={{ background: project.accent }} />
      </motion.article>
    </motion.div>
  )
}

function MagneticButton() {
  const { ref, position, handleMouseMove, handleMouseLeave } = useMagneticEffect(0.4)

  return (
    <motion.button
      ref={ref}
      className={styles.magneticBtn}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className={styles.magneticBtnInner}>
        View all projects
        <span aria-hidden="true">↗</span>
      </span>
    </motion.button>
  )
}

export default function AnimatedCards() {
  return (
    <section className={styles.section}>
      <div className="container">
   
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Animation Showcase
          </p>
          <h2 className={styles.sectionTitle}>
            3D Tilt &<br />
            <em className={styles.titleItalic}>Hover Craft</em>
          </h2>
        </motion.div>

      
        <motion.div
          className={styles.grid}
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {PROJECTS.map((p) => (
            <TiltCard key={p.id} project={p} />
          ))}
        </motion.div>

     
        <motion.div
          className={styles.ctaRow}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportConfig}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <MagneticButton />
        </motion.div>
      </div>
    </section>
  )
}
