import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { cases, earlier, filters, type PillarKey } from '../data/content'
import diagrams from '../data/diagrams.json'
import { EASE, Reveal, RichText, SectionHead } from './motion'

const DOMAIN: Record<PillarKey, { label: string; cls: string }> = {
  ea: { label: 'Enterprise architecture', cls: 'bg-white/[0.06] text-ink' },
  ai: { label: 'AI systems', cls: 'bg-teal/15 text-teal-ink' },
  ds: { label: 'Distributed systems', cls: 'bg-peri/15 text-peri' },
  gov: { label: 'Governance', cls: 'bg-amber/15 text-amber' }
}

const svgFor = (title: string) => diagrams.find(d => d.title === title)?.svg ?? ''

export default function Work() {
  const [filter, setFilter] = useState<'all' | PillarKey>('all')
  const shown = cases.filter(c => filter === 'all' || c.tags.includes(filter))

  // Re-rendered diagrams bring their animations back, so strip them again for reduced-motion visitors
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('#work .mini animate, #work .mini animateMotion').forEach(a => a.remove())
    }
  }, [filter])

  return (
    <section id='work' aria-labelledby='work-h' className='bg-bg-2 border-line border-y py-24 sm:py-32'>
      <div className='mx-auto max-w-[1180px] px-5 sm:px-8'>
        <SectionHead
          id='work-h'
          label='Case studies'
          title="Systems I've architected and delivered"
          intro='Each card shows the outcome, a sketch of the architecture and the stack. Filter by discipline.'
        />

        <Reveal delay={0.1}>
          <div role='group' aria-label='Filter case studies' className='mt-10 flex flex-wrap gap-2'>
            {filters.map(f => (
              <button
                key={f.key}
                type='button'
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  filter === f.key ? 'text-[#06222a]' : 'text-muted hover:text-ink'
                }`}
              >
                {filter === f.key && (
                  <m.span
                    layoutId='filter-pill'
                    className='bg-teal absolute inset-0 rounded-full'
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className='relative'>{f.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <m.div layout className='mt-8 grid gap-5 md:grid-cols-2'>
          <AnimatePresence mode='popLayout' initial={false}>
            {shown.map(c => (
              <m.article
                key={c.title}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                transition={{ duration: 0.6, ease: EASE }}
                whileHover={{ y: -4 }}
                className='bg-card border-line flex flex-col gap-5 rounded-3xl border p-6 sm:p-7'
              >
                <div className='flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]'>
                  <span className={`rounded-md px-2.5 py-1 font-semibold ${DOMAIN[c.domain].cls}`}>{DOMAIN[c.domain].label}</span>
                  <span className='text-muted'>{c.meta}</span>
                </div>
                <div>
                  <h3 className='semiwide text-[1.35rem] leading-tight font-bold tracking-tight'>{c.title}</h3>
                  <p className='text-muted mt-3 leading-relaxed'>
                    <RichText parts={c.desc} />
                  </p>
                </div>
                <ul className='grid grid-cols-2 gap-3'>
                  {c.metrics.map(mt => (
                    <li key={mt.label} className='rounded-2xl bg-white/[0.03] px-4 py-3'>
                      <p className={`semiwide leading-tight font-extrabold ${mt.value.length > 7 ? 'text-[1.05rem]' : 'text-[1.5rem]'}`}>
                        {mt.trend && <span className='text-teal mr-1'>{mt.trend === 'up' ? '↑' : '↓'}</span>}
                        {mt.value}
                      </p>
                      <p className='text-muted mt-1 text-[13px] leading-snug'>{mt.label}</p>
                    </li>
                  ))}
                </ul>
                {/* Animated architecture sketch (SVG with built-in, reduced-motion-aware animation) */}
                <figure className='mini mt-auto rounded-2xl bg-[#0c1626] p-4' dangerouslySetInnerHTML={{ __html: svgFor(c.title) }} />
                <ul className='flex flex-wrap gap-1.5'>
                  {c.stack.map(s => (
                    <li key={s} className='border-line text-muted rounded-md border px-2 py-0.5 text-[12px]'>
                      {s}
                    </li>
                  ))}
                </ul>
              </m.article>
            ))}
          </AnimatePresence>
        </m.div>

        <Reveal className='mt-16'>
          <h3 className='semiwide text-lg font-bold'>Earlier patterns in practice</h3>
          <ul className='mt-5 grid gap-x-10 gap-y-3 md:grid-cols-2'>
            {earlier.map(e => (
              <li key={e} className='text-muted flex gap-3 leading-relaxed'>
                <span className='bg-teal mt-2.5 size-1.5 shrink-0 rounded-full' />
                {e}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
