import Contact from '@components/Contact/Contact'
import PageTransition from '@components/PageTransition/PageTransition'
import { motion } from 'framer-motion'
import styles from './ContactPage.module.css'

export default function ContactPage() {
  return (
    <PageTransition>
      <div className={styles.page}>
        <div className={styles.spacer}>
          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            SAY<br />
            <em className={styles.titleItalic}>hello</em>
          </motion.h1>
        </div>
        <Contact />
      </div>
    </PageTransition>
  )
}
