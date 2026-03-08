import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { viewportConfig, buttonTap } from '@animations/variants'
import styles from './Contact.module.css'

export default function Contact() {
  const [focused, setFocused]   = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm]         = useState({ name: '', email: '', message: '' })

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className={styles.section} id="contact">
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
            Contact
          </p>
          <h2 className={styles.title}>
            Let's build<br />
            <em className={styles.titleItalic}>something great</em>
          </h2>
          <p className={styles.desc}>
            Have a project in mind? I'd love to hear about it.
            Fill in the form and I'll get back to you within 24 hours.
          </p>

          <div className={styles.contactLinks}>
            {[
              { label: 'Email', value: 'hello@kinetic.dev' },
              { label: 'Twitter', value: '@kinetic_dev' },
              { label: 'GitHub', value: 'github.com/kinetic' },
            ].map((link) => (
              <motion.div
                key={link.label}
                className={styles.contactLink}
                whileHover={{ x: 8 }}
                transition={{ duration: 0.2 }}
              >
                <span className={styles.contactLinkLabel}>{link.label}</span>
                <span className={styles.contactLinkValue}>{link.value}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      
        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.7 }}
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                className={styles.success}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <motion.div
                  className={styles.successIcon}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >✓</motion.div>
                <h3 className={styles.successTitle}>Message sent!</h3>
                <p className={styles.successDesc}>I'll be in touch within 24 hours.</p>
                <button
                  className={styles.resetBtn}
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }}
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className={styles.form}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {[
                  { name: 'name',    label: 'Your name',    type: 'text',  required: true },
                  { name: 'email',   label: 'Email address', type: 'email', required: true },
                ].map((field) => (
                  <div key={field.name} className={styles.field}>
                    <label htmlFor={field.name} className={styles.label}>
                      {field.label}
                    </label>
                    <div className={`${styles.inputWrap} ${focused === field.name ? styles.inputFocused : ''}`}>
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        value={form[field.name]}
                        onChange={handleChange}
                        onFocus={() => setFocused(field.name)}
                        onBlur={() => setFocused(null)}
                        className={styles.input}
                        required={field.required}
                        autoComplete={field.name}
                      />
                      <motion.div
                        className={styles.inputLine}
                        animate={{ scaleX: focused === field.name ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                ))}

                <div className={styles.field}>
                  <label htmlFor="message" className={styles.label}>Message</label>
                  <div className={`${styles.inputWrap} ${focused === 'message' ? styles.inputFocused : ''}`}>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      className={`${styles.input} ${styles.textarea}`}
                      rows={5}
                      required
                    />
                    <motion.div
                      className={styles.inputLine}
                      animate={{ scaleX: focused === 'message' ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                <motion.button
                  type="submit"
                  className={styles.submitBtn}
                  whileTap={buttonTap}
                  whileHover={{ gap: '16px' }}
                >
                  <span>Send message</span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                    aria-hidden="true"
                  >→</motion.span>
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}
