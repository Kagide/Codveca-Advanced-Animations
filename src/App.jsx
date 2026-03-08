import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar      from '@components/Navbar/Navbar'
import Footer      from '@components/Footer/Footer'
import HomePage    from '@pages/Home'
import FeaturesPage from '@pages/Features'
import WorkPage    from '@pages/Work'
import ContactPage from '@pages/ContactPage'

export default function App() {
  const location = useLocation()

  return (
    <>
      {/* Grain overlay for texture */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar />

      <main id="main-content">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"        element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/work"    element={<WorkPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </>
  )
}
