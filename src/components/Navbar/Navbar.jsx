import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { navItemVariant } from '@animations/variants'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Home',        href: '/' },
  { label: 'Features',    href: '/features' },
  { label: 'Work',        href: '/work' },
  { label: 'Contact',     href: '/contact' },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const { scrollY }                 = useScroll()
  const location                    = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

 
  useEffect(() => setMenuOpen(false), [location.pathname])

  return (
    <motion.header
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`container ${styles.inner}`}>
        
        <Link to="/" className={styles.logo} aria-label="KINETIC home">
          <motion.span
            className={styles.logoText}
            whileHover={{ letterSpacing: '0.15em' }}
            transition={{ duration: 0.3 }}
          >
            KINETIC
          </motion.span>
          <span className={styles.logoDot} aria-hidden="true" />
        </Link>

      
        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <motion.ul
            className={styles.navList}
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.li key={link.href} custom={i} variants={navItemVariant}>
                <Link
                  to={link.href}
                  className={`${styles.navLink} ${location.pathname === link.href ? styles.active : ''}`}
                >
                  {link.label}
                  <span className={styles.underline} />
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </nav>

      
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          className={styles.ctaWrapper}
        >
          <Link to="/contact" className={styles.ctaButton}>
            <span>Get in touch</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </motion.div>

       
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.barOpen : ''}`} />
        </button>
      </div>

     
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Mobile navigation">
              <ul className={styles.mobileList}>
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07, duration: 0.4 }}
                  >
                    <Link to={link.href} className={styles.mobileLink}>
                      <span className={styles.mobileIndex}>0{i+1}</span>
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
