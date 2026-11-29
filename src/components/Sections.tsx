import { useRef } from 'react'
import { m, useScroll, useTransform, type MotionValue } from 'motion/react'
import { certs, contactLine, experience, gates, leadership, philosophy, profile, skills } from '../data/content'
import { EASE, Reveal, SectionHead } from './motion'

/* ------------------------------ Governance ------------------------------ */
export function Governance() {
  const ref = useRef<HTMLOListElement>(null)
  // The connecting line draws itself as the steps scroll through the viewport
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })

  return (
    <section id='governance' aria-labelledby='gov-h' className='py-24 sm:py-32'>
      <div className='mx-auto max-w-[1180px] px-5 sm:px-8'>
        <SectionHead
          id='gov-h'
          label='Governance'
          title='How I govern'
          intro='Governance works when teams know the bar before they design, not after. This is the path a design takes through review.'
        />
        <ol ref={ref} className='relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8'>
          <span className='bg-line absolute top-[15px] right-0 left-0 hidden h-px md:block' />
          <m.span
            style={{ scaleX: scrollYProgress }}
            className='bg-amber absolute top-[15px] right-0 left-0 hidden h-px origin-left md:block'
          />
          {gates.map((g, i) => (
            <m.li
              key={g.title}
              className='relative'
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
            >
              <span className='border-amber bg-bg text-amber relative grid size-[31px] place-items-center rounded-full border text-sm font-bold'>
                {i + 1}
              </span>
              <h3 className='semiwide mt-5 text-[1.1rem] font-bold'>{g.title}</h3>
              <p className='text-muted mt-2 leading-relaxed'>{g.text}</p>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------ Leadership ------------------------------ */
export function Leadership() {
  return (
    <section aria-labelledby='lead-h' className='bg-bg-2 border-line border-y py-24 sm:py-32'>
      <div className='mx-auto max-w-[1180px] px-5 sm:px-8'>
        <SectionHead id='lead-h' label='Leadership' title='Building architects' />
        <div className='mt-14 grid gap-10 md:grid-cols-3'>
          {leadership.map((l, i) => (
            <Reveal key={l.title} delay={i * 0.08}>
              <div className='border-teal border-t-2 pt-6'>
                <h3 className='semiwide text-[1.1rem] font-bold'>{l.title}</h3>
                <p className='text-muted mt-2 leading-relaxed'>{l.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Experience ------------------------------ */
export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <section id='experience' aria-labelledby='exp-h' className='py-24 sm:py-32'>
      <div className='mx-auto max-w-[1180px] px-5 sm:px-8'>
        <SectionHead id='exp-h' label='Experience' title='From code to enterprise strategy' />
        <ol ref={ref} className='relative mt-14 ml-1.5'>
          <span className='bg-line absolute top-2 bottom-2 left-0 w-px' />
          <m.span style={{ scaleY: scrollYProgress }} className='bg-teal absolute top-2 bottom-2 left-0 w-px origin-top' />
          {experience.map((e, i) => (
            <m.li
              key={e.when}
              className='relative grid gap-1 pb-10 pl-8 last:pb-0 md:grid-cols-[10rem_1fr] md:gap-8'
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -12% 0px' }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <span
                className={`absolute top-1.5 left-[-5px] size-[11px] rounded-full border-2 ${
                  i === 0 ? 'border-teal bg-teal' : 'border-ink/60 bg-bg'
                }`}
              />
              <p className='text-muted pt-0.5 text-sm font-semibold'>{e.when}</p>
              <div>
                <h3 className='semiwide text-[1.1rem] font-bold'>{e.role}</h3>
                <p className='text-teal-ink mt-0.5 text-[15px] font-medium'>{e.org}</p>
                <p className='text-muted mt-2 max-w-[62ch] leading-relaxed'>{e.text}</p>
              </div>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------ Skills ------------------------------ */
export function Skills() {
  return (
    <section aria-labelledby='skills-h' className='bg-bg-2 border-line border-y py-24 sm:py-32'>
      <div className='mx-auto max-w-[1180px] px-5 sm:px-8'>
        <SectionHead id='skills-h' label='Skills' title='Skills and credentials' />
        <div className='mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2'>
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.06}>
              <h3 className='semiwide font-bold'>{s.title}</h3>
              <p className='text-muted mt-2 leading-relaxed'>{s.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className='mt-12'>
          <ul aria-label='Certifications and education' className='flex flex-wrap gap-2'>
            {certs.map(c => (
              <li key={c} className='border-line rounded-full border px-4 py-2 text-sm font-medium'>
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------ Philosophy ------------------------------ */
function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <m.span style={{ opacity }} className='mr-[0.25em] inline-block'>
      {word}
    </m.span>
  )
}

export function Philosophy() {
  const ref = useRef<HTMLParagraphElement>(null)
  // Words light up one by one as the line scrolls through the middle of the screen
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = philosophy.split(' ')

  return (
    <section aria-label='My approach' className='py-28 sm:py-40'>
      <div className='mx-auto max-w-[1180px] px-5 sm:px-8'>
        <p ref={ref} className='wide max-w-[22ch] text-[clamp(2rem,5vw,3.9rem)] leading-[1.08] font-extrabold tracking-[-0.025em]'>
          <span className='sr-only'>{philosophy}</span>
          <span aria-hidden>
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </span>
        </p>
      </div>
    </section>
  )
}

/* ------------------------------ Contact ------------------------------ */
export function Contact() {
  return (
    <section id='contact' aria-labelledby='contact-h' className='glow border-line border-t py-24 sm:py-32'>
      <div className='mx-auto max-w-[1180px] px-5 sm:px-8'>
        <Reveal>
          <h2 id='contact-h' className='wide text-[clamp(2.4rem,6vw,4.6rem)] leading-[1] font-black tracking-[-0.03em]'>
            Let's talk architecture
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className='text-muted mt-6 max-w-[52ch] text-lg leading-relaxed'>{contactLine}</p>
        </Reveal>
        <Reveal delay={0.14} className='mt-9 flex flex-wrap gap-3'>
          <m.a
            href={`mailto:${profile.email}`}
            className='bg-teal rounded-full px-7 py-3.5 font-semibold text-[#06222a]'
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Email me
          </m.a>
          <m.a
            href={profile.linkedin}
            rel='noopener'
            className='border-line hover:border-ink/40 rounded-full border px-7 py-3.5 font-semibold transition-colors'
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            LinkedIn
          </m.a>
        </Reveal>
        <p className='text-muted mt-6 text-sm'>{profile.email}, Hyderabad, India</p>
      </div>
      <footer className='text-muted mx-auto mt-24 max-w-[1180px] px-5 text-sm sm:px-8'>
        <p className='border-line border-t pt-6'>© {new Date().getFullYear()} Jeffy Madari</p>
      </footer>
    </section>
  )
}
