import Hero         from '@components/Hero/Hero'
import Features     from '@components/Features/Features'
import AnimatedCards from '@components/Cards/AnimatedCards'
import TimelineSection from '@components/Timeline/Timeline'
import Testimonials  from '@components/Testimonials/Testimonials'
import Contact       from '@components/Contact/Contact'
import PageTransition from '@components/PageTransition/PageTransition'

export default function HomePage() {
  return (
    <PageTransition>
      <Hero />
      <Features />
      <AnimatedCards />
      <TimelineSection />
      <Testimonials />
      <Contact />
    </PageTransition>
  )
}
