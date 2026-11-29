import { useEffect } from 'react'
import { domMax, LazyMotion, MotionConfig, m, useScroll, useSpring } from 'motion/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Practice from './components/Practice'
import Work from './components/Work'
import { Contact, Experience, Governance, Leadership, Philosophy, Skills } from './components/Sections'

/** A hairline at the very top that fills as the page is read */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  return <m.div aria-hidden style={{ scaleX }} className='bg-teal fixed inset-x-0 top-0 z-[60] h-[2px] origin-left' />
}

export default function App() {

  // Visitors who prefer reduced motion get the diagrams in their final, still state
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.mini animate, .mini animateMotion').forEach(a => a.remove())
    }
  }, [])

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion='user'>
        <a href='#main' className='bg-teal sr-only z-[70] rounded px-4 py-2 text-[#06222a] focus:not-sr-only focus:fixed focus:top-3 focus:left-3'>
          Skip to main content
        </a>
        <ScrollProgress />
        <Nav />
        <main id='main'>
          <Hero />
          <Practice />
          <Work />
          <Governance />
          <Leadership />
          <Experience />
          <Skills />
          <Philosophy />
          <Contact />
        </main>
      </MotionConfig>
    </LazyMotion>
  )
}
