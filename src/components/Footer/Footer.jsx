import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { viewportConfig } from '@animations/variants'
import styles from './Footer.module.css'

const LINKS = [
  { label: 'Home',       href: '/' },
  { label: 'Features',   href: '/features' },
  { label: 'Work',       href: '/work' },
  { label: 'Contact',    href: '/contact' },
]

const SOCIALS = [
  { label: 'GitHub',   href: '#', icon: 'GH' },
  { label: 'Twitter',  href: '#', icon: 'TW' },
  { label: 'Dribbble', href: '#', icon: 'DR' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
       
        <motion.div
          className={styles.wordmark}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.8 }}
          aria-hidden="true"
        >
          KINETIC
        </motion.div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
      
          <nav aria-label="Footer navigation">
            <ul className={styles.navList}>
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportConfig}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                >
                  <Link to={link.href} className={styles.navLink}>{link.label}</Link>
                </motion.li>
              ))}
            </ul>
          </nav>

      
          <motion.p
            className={styles.copy}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            © {year} KINETIC. Built with Framer Motion & GSAP.
          </motion.p>

  
          <div className={styles.socials}>
            {SOCIALS.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                className={styles.socialLink}
                aria-label={s.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewportConfig}
                transition={{ delay: i * 0.08 + 0.2, duration: 0.4 }}
                whileHover={{ y: -3, color: 'var(--clr-accent)' }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
