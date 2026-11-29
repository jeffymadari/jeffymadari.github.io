import { useState, type PointerEvent } from 'react'
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { facts, profile, stats } from '../data/content'
import { Counter, EASE } from './motion'
import portrait from '../assets/jeffy-portrait.jpg'
import { Aurora, BlurIn } from './HeroEffects'

/** Each letter rises out of its own mask, one after another */
function MaskedWord({ text, delay, className }: { text: string; delay: number; className?: string }) {
  return (
    <span aria-hidden className={`inline-flex overflow-hidden pb-[0.06em] ${className ?? ''}`} data-text={text}>
      {[...text].map((ch, i) => (
        <m.span
          key={i}
          className='inline-block'
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 1.05, delay: delay + i * 0.05, ease: EASE }}
        >
          {ch}
        </m.span>
      ))}
    </span>
  )
}

const DEPTH = { stiffness: 60, damping: 18, mass: 0.9 }

export default function Hero() {
  const reduce = useReducedMotion()
  const [showFacts, setShowFacts] = useState(false)

  // Gentle depth: the portrait and the name drift a few pixels apart as the cursor moves
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, DEPTH)
  const sy = useSpring(py, DEPTH)
  const nameX = useTransform(sx, v => v * -8)
  const portraitX = useTransform(sx, v => v * 12)
  const portraitY = useTransform(sy, v => v * 8)

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    px.set((e.clientX / window.innerWidth) * 2 - 1)
    py.set((e.clientY / window.innerHeight) * 2 - 1)
  }

  return (
    <section
      id='top'
      aria-label={`${profile.name.first} ${profile.name.last}`}
      className='relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36'
      onPointerMove={onMove}
      onPointerLeave={() => {
        px.set(0)
        py.set(0)
      }}
    >
      <div className='absolute inset-0 -z-10'>
        <Aurora />
      </div>
      <div className='mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.85fr] lg:gap-16'>
        <div>
          <m.p
            className='text-muted flex items-center gap-2.5 text-sm'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className='bg-teal size-2 rounded-full shadow-[0_0_0_4px_rgb(43_179_188/0.18)]' />
            {profile.status}
          </m.p>

          <h1 className='mt-6'>
            <span className='sr-only'>{`${profile.name.first} ${profile.name.last}, ${profile.title}`}</span>
            <m.span style={{ x: nameX }} className='wide block text-[clamp(3.4rem,10.5vw,8.4rem)] leading-[0.86] font-black tracking-[-0.035em] uppercase'>
              <MaskedWord text={profile.name.first} delay={0.15} className='shimmer shimmer-teal' />
              <br />
              <MaskedWord text={profile.name.last} delay={0.35} className='shimmer' />
            </m.span>
          </h1>

          <m.p
            className='semiwide mt-7 text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold tracking-tight'
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
          >
            {profile.title}
            <span className='text-muted block font-light'>
              <BlurIn text={profile.tagline} delay={1.05} />
            </span>
          </m.p>

          <m.p
            className='text-muted mt-5 max-w-[56ch] text-lg leading-relaxed'
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
          >
            <span className='sr-only'>{profile.bio.map(p => p.text).join('')}</span>
            <span aria-hidden>
              <BlurIn parts={profile.bio} delay={1.0} step={0.025} />
            </span>
          </m.p>

          <m.div
            className='mt-8 flex flex-wrap items-center gap-3'
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
          >
            <m.a
              href='#work'
              className='bg-teal rounded-full px-6 py-3 text-[15px] font-semibold text-[#06222a]'
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              See my work
            </m.a>
            <m.a
              href='#contact'
              className='border-line hover:border-ink/40 rounded-full border px-6 py-3 text-[15px] font-semibold transition-colors'
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Get in touch
            </m.a>
            <a href={profile.linkedin} rel='noopener' className='text-muted hover:text-ink ml-2 text-sm underline-offset-4 hover:underline'>
              LinkedIn
            </a>
          </m.div>
        </div>

        {/* Portrait: revealed upward from its bottom edge, its dark backdrop melting into the page */}
        <m.figure className='relative mx-auto w-full max-w-[340px] sm:max-w-[420px] lg:mx-0 lg:justify-self-end' style={{ x: portraitX, y: portraitY }}>
          <m.div
            className='relative aspect-[4/4.6] overflow-hidden rounded-[28px] bg-black'
            initial={{ clipPath: 'inset(100% 0% 0% 0% round 28px)', scale: 1.04 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', scale: 1 }}
            transition={{ duration: 1.3, delay: 0.4, ease: EASE }}
          >
            <img
              src={portrait}
              alt='Portrait of Jeffy Madari'
              width={720}
              height={648}
              fetchPriority='high'
              decoding='async'
              className='h-full w-full object-cover object-[60%_30%]'
            />
            <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1424] via-transparent to-transparent' />

            {/* Tap-to-reveal facts, cross-faded over the portrait */}
            <AnimatePresence>
              {showFacts && (
                <m.div
                  key='facts'
                  className='absolute inset-0 flex flex-col justify-end bg-[rgb(8_14_26/0.86)] p-7 backdrop-blur-sm'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className='wide text-lg font-bold'>In short</p>
                  <ul className='mt-4 space-y-3'>
                    {facts.map((f, i) => (
                      <m.li
                        key={f}
                        className='text-ink/85 flex gap-3 text-[15px]'
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: EASE }}
                      >
                        <span className='bg-amber mt-2 size-1.5 shrink-0 rounded-full' />
                        {f}
                      </m.li>
                    ))}
                  </ul>
                </m.div>
              )}
            </AnimatePresence>
          </m.div>

          <figcaption className='mt-4 flex items-start justify-between gap-4'>
            <div>
              <p className='font-semibold'>
                {profile.name.first} {profile.name.last}
              </p>
              <p className='text-muted text-sm'>{profile.role}</p>
            </div>
            <button
              type='button'
              aria-pressed={showFacts}
              onClick={() => setShowFacts(v => !v)}
              className='text-teal-ink shrink-0 text-sm font-semibold underline-offset-4 hover:underline'
            >
              {showFacts ? 'Back to photo' : 'More about me'}
            </button>
          </figcaption>
        </m.figure>
      </div>

      <div className='mx-auto mt-16 max-w-[1180px] px-5 sm:px-8'>
        <ul className='border-line grid gap-8 border-t pt-8 sm:grid-cols-3'>
          {stats.map((s, i) => (
            <m.li
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 + i * 0.08, ease: EASE }}
            >
              <p className='wide text-[clamp(2.4rem,4vw,3.2rem)] leading-none font-black tracking-[-0.02em]'>
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className='text-muted mt-2 max-w-[30ch] text-[15px]'>{s.label}</p>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
