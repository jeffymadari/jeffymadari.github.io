import { m } from 'motion/react'
import { pillars, type PillarKey } from '../data/content'
import { EASE, SectionHead } from './motion'

const ACCENT: Record<PillarKey, string> = {
  ea: 'bg-amber',
  ai: 'bg-teal',
  ds: 'bg-peri',
  gov: 'bg-amber'
}

export default function Practice() {
  return (
    <section id='practice' aria-labelledby='practice-h' className='py-24 sm:py-32'>
      <div className='mx-auto max-w-[1180px] px-5 sm:px-8'>
        <SectionHead
          id='practice-h'
          label='What I do'
          title='Four disciplines, one stack'
          intro='Strategy sets the direction, AI and distributed platforms deliver it, and governance keeps it sound.'
        />

        <div className='border-line mt-14 grid border-t sm:grid-cols-2'>
          {pillars.map((p, i) => (
            <m.article
              key={p.key}
              className={`group border-line relative border-b py-9 sm:px-8 ${i % 2 === 0 ? 'sm:border-r sm:pl-0' : 'sm:pr-0'}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.9, delay: (i % 2) * 0.08, ease: EASE }}
            >
              {/* A short accent bar that stretches across on hover */}
              <span
                className={`${ACCENT[p.key]} absolute top-0 left-0 h-[2px] w-10 origin-left transition-all duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:w-full ${
                  i % 2 === 1 ? 'sm:left-8' : ''
                }`}
              />
              <h3 className='semiwide text-[1.4rem] font-bold tracking-tight'>{p.title}</h3>
              <p className={`mt-3 max-w-[52ch] leading-relaxed ${p.key === 'ea' ? 'text-ink text-[1.08rem]' : 'text-muted'}`}>{p.lead}</p>
              <ul className='mt-5 flex flex-wrap gap-2'>
                {p.chips.map(c => (
                  <li key={c} className='border-line text-muted rounded-full border px-3 py-1 text-[13px]'>
                    {c}
                  </li>
                ))}
              </ul>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}
