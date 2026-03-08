import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '@components/PageTransition/PageTransition'
import { staggerContainer, fadeInUp, viewportConfig } from '@animations/variants'
import styles from './Work.module.css'

const WORKS = [
  { id: 1, title: 'Parallax Hero',    cat: 'Scroll',  year: '2024', accent: '#e8ff47', bg: '#0f1923' },
  { id: 2, title: 'Card Tilt 3D',     cat: 'Hover',   year: '2024', accent: '#00d4ff', bg: '#0d1b2a' },
  { id: 3, title: 'Text Morphing',    cat: 'Text',    year: '2024', accent: '#ff4d6d', bg: '#1a0010' },
  { id: 4, title: 'GSAP Timeline',    cat: 'Scroll',  year: '2024', accent: '#34d399', bg: '#071a12' },
  { id: 5, title: 'Spring Menus',     cat: 'UI',      year: '2024', accent: '#a78bfa', bg: '#0e0618' },
  { id: 6, title: 'Magnetic Cursor',  cat: 'Hover',   year: '2024', accent: '#fb923c', bg: '#1a0e00' },
  { id: 7, title: 'Loader Sequence',  cat: 'UI',      year: '2024', accent: '#f472b6', bg: '#1a001a' },
  { id: 8, title: 'Page Transitions', cat: 'Nav',     year: '2024', accent: '#e8ff47', bg: '#111100' },
]

const CATS = ['All', 'Scroll', 'Hover', 'Text', 'UI', 'Nav']

export default function WorkPage() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? WORKS : WORKS.filter(w => w.cat === active)

  return (
    <PageTransition>
      <div className={styles.page}>
        {/* Header */}
        <section className={styles.hero}>
          <div className="container">
            <motion.p
              className={styles.eyebrow}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.eyebrowDot} />
              Showcase
            </motion.p>
            <motion.h1
              className={styles.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              SELECTED<br />
              <em className={styles.titleItalic}>work</em>
            </motion.h1>

            {/* Filter tabs */}
            <motion.div
              className={styles.filters}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              role="tablist"
              aria-label="Filter by category"
            >
              {CATS.map((cat) => (
                <motion.button
                  key={cat}
                  role="tab"
                  aria-selected={active === cat}
                  className={`${styles.filterBtn} ${active === cat ? styles.filterActive : ''}`}
                  onClick={() => setActive(cat)}
                  whileTap={{ scale: 0.95 }}
                >
                  {cat}
                  {active === cat && (
                    <motion.span
                      className={styles.filterPill}
                      layoutId="filter-pill"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Grid */}
        <section className={styles.gridSection}>
          <div className="container">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className={styles.grid}
                variants={staggerContainer(0.07)}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                {filtered.map((work) => (
                  <motion.article
                    key={work.id}
                    className={styles.workCard}
                    variants={fadeInUp}
                    style={{ background: work.bg }}
                    whileHover={{ scale: 1.02, borderColor: work.accent + '44' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={styles.workTop}>
                      <span className={styles.workCat} style={{ color: work.accent, borderColor: work.accent + '33' }}>
                        {work.cat}
                      </span>
                      <span className={styles.workYear}>{work.year}</span>
                    </div>
                    <h2 className={styles.workTitle}>{work.title}</h2>
                    <motion.div
                      className={styles.workLine}
                      style={{ background: work.accent }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={viewportConfig}
                      transition={{ duration: 0.6 }}
                    />
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
