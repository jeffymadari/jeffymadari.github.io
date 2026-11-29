import { useEffect, useState } from 'react'
import { m, useMotionValueEvent, useScroll } from 'motion/react'
import { EASE } from './motion'

const LINKS = [
  { id: 'practice', label: 'Practice' },
  { id: 'work', label: 'Work' },
  { id: 'governance', label: 'Governance' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' }
]

/**
 * Sticky bar that tucks away while reading down and returns on the first scroll up.
 * The pill behind the current section's link glides between links (shared layout).
 */
export default function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')

  useMotionValueEvent(scrollY, 'change', y => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 240)
    setScrolled(y > 12)
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    )
    LINKS.forEach(l => {
      const el = document.getElementById(l.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <m.header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-line border-b bg-[rgb(11_20_36/0.72)] backdrop-blur-xl' : 'border-b border-transparent'
      }`}
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div className='mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8'>
        <a href='#top' className='wide shrink-0 text-[15px] font-bold tracking-tight whitespace-nowrap'>
          Jeffy Madari
        </a>
        <nav aria-label='Primary' className='-mr-3 min-w-0 overflow-x-auto [mask-image:linear-gradient(to_right,transparent,#000_12px,#000_calc(100%-16px),transparent)] [scrollbar-width:none] sm:[mask-image:none]'>
          <ul className='flex items-center gap-1 whitespace-nowrap'>
            {LINKS.map(l => (
              <li key={l.id} className='relative'>
                {active === l.id && (
                  <m.span
                    layoutId='nav-pill'
                    className='absolute inset-0 rounded-full bg-white/[0.07]'
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <a
                  href={`#${l.id}`}
                  className={`relative block rounded-full px-3 py-1.5 text-sm transition-colors ${
                    active === l.id ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </m.header>
  )
}
