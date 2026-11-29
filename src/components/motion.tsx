import { useEffect, useRef, type ReactNode } from 'react'
import { animate, m, useInView, useMotionValue, useTransform, type HTMLMotionProps } from 'motion/react'

// One long, soft ease-out shared by every reveal so the page feels like one sequence
export const EASE = [0.16, 1, 0.3, 1] as const

/** Fades and lifts its children into place the first time they scroll into view */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<'div'>) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </m.div>
  )
}

/** Counts up from zero once the number is on screen */
export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const count = useMotionValue(0)
  const rounded = useTransform(count, v => `${Math.round(v)}${suffix}`)

  useEffect(() => {
    if (!inView) return
    const controls = animate(count, value, { duration: 1.6, ease: EASE })
    return () => controls.stop()
  }, [inView, value, count])

  return (
    <m.span ref={ref} aria-label={`${value}${suffix}`}>
      {rounded}
    </m.span>
  )
}

/** Section heading with a small label, used by every section for a consistent rhythm */
export function SectionHead({ label, title, intro, id }: { label: string; title: string; intro?: string; id: string }) {
  return (
    <header className='max-w-3xl'>
      <Reveal>
        <p className='text-teal-ink text-sm font-semibold'>{label}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 id={id} className='wide mt-3 text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.04] font-extrabold tracking-[-0.02em]'>
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p className='text-muted mt-4 max-w-[60ch] text-lg leading-relaxed'>{intro}</p>
        </Reveal>
      )}
    </header>
  )
}

export function RichText({ parts }: { parts: { text: string; strong?: boolean }[] }) {
  return (
    <>
      {parts.map((p, i) =>
        p.strong ? (
          <strong key={i} className='text-ink font-semibold'>
            {p.text}
          </strong>
        ) : (
          <span key={i}>{p.text}</span>
        )
      )}
    </>
  )
}
