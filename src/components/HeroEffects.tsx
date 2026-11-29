import { m, useReducedMotion } from 'motion/react'
import { EASE } from './motion'

/* ------------------------------------------------------------------ */
/* B. Aurora: slow drifting light                                     */
/* ------------------------------------------------------------------ */
export function Aurora() {
  const reduce = useReducedMotion()
  const blob = (cls: string, path: { x: string[]; y: string[]; scale: number[] }, dur: number) => (
    <m.div
      className={`absolute rounded-full blur-[90px] ${cls}`}
      animate={reduce ? undefined : path}
      transition={{ duration: dur, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
    />
  )
  return (
    <div aria-hidden className='pointer-events-none absolute inset-0 overflow-hidden'>
      {blob('top-[-20%] right-[-10%] h-[max(60vw,420px)] max-h-[780px] w-[max(60vw,420px)] max-w-[780px] bg-[#2bb3bc]/25', { x: ['0%', '-12%', '6%'], y: ['0%', '10%', '-6%'], scale: [1, 1.15, 0.95] }, 18)}
      {blob('top-[25%] left-[-15%] h-[max(50vw,380px)] max-h-[640px] w-[max(50vw,380px)] max-w-[640px] bg-[#8b9bf0]/20', { x: ['0%', '14%', '-4%'], y: ['0%', '-12%', '8%'], scale: [1, 0.9, 1.1] }, 22)}
      {blob('bottom-[-30%] right-[20%] h-[max(45vw,340px)] max-h-[560px] w-[max(45vw,340px)] max-w-[560px] bg-[#0b7a83]/30', { x: ['0%', '-10%', '10%'], y: ['0%', '-8%', '4%'], scale: [1, 1.2, 1] }, 20)}
      {/* Fine grain keeps the gradient from banding */}
      <div className='absolute inset-0 opacity-[0.06] mix-blend-overlay [background-image:url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27140%27 height=%27140%27><filter id=%27n%27><feTurbulence baseFrequency=%270.9%27 numOctaves=%272%27/></filter><rect width=%27140%27 height=%27140%27 filter=%27url(%23n)%27/></svg>")]' />
    </div>
  )
}

/** Words arrive from a soft blur, one after another. Accepts plain text or rich parts (bold phrases) */
export function BlurIn({
  text,
  parts,
  delay = 0,
  className,
  step = 0.035
}: {
  text?: string
  parts?: { text: string; strong?: boolean }[]
  delay?: number
  className?: string
  step?: number
}) {
  const source = parts ?? [{ text: text ?? '' }]
  let n = 0
  return (
    <span className={className}>
      {source.map((p, pi) =>
        p.text.split(/(\s+)/).map((tok, ti) => {
          if (!tok) return null
          if (/^\s+$/.test(tok)) return <span key={`${pi}-${ti}`}> </span>
          const i = n++
          return (
            <m.span
              key={`${pi}-${ti}`}
              className={`inline-block ${p.strong ? 'text-ink font-semibold' : ''}`}
              initial={{ opacity: 0, filter: 'blur(10px)', y: 6 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{ duration: 0.7, delay: delay + i * step, ease: EASE }}
            >
              {tok}
            </m.span>
          )
        })
      )}
    </span>
  )
}

