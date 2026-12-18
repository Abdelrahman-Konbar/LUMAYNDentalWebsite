import { useRef, type ReactNode, type ElementType } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

export const EASE = [0.22, 1, 0.36, 1] as const
export const EASE_ARC = [0.65, 0, 0.35, 1] as const

/** Soft fade-and-rise as content enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
  once = true,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Headline words rising out of soft masks, staggered like a breath. */
export function SplitWords({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
  immediate = false,
  as = 'span',
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
  immediate?: boolean
  as?: ElementType
}) {
  const Tag = as
  const words = text.split(' ')
  const trigger = immediate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" className="inline" {...trigger} transition={{ staggerChildren: stagger, delayChildren: delay }}>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: '110%', rotate: 2 },
                show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE } },
              }}
            >
              {w}
              {i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Image revealed through a rising mask, settling from a gentle scale. Optional scroll parallax. */
export function MaskImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  parallax = 0,
  delay = 0,
  immediate = false,
  from = 'bottom',
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  parallax?: number
  delay?: number
  immediate?: boolean
  from?: 'bottom' | 'top' | 'side'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`])
  const hidden =
    from === 'bottom' ? 'inset(100% 0% 0% 0%)' : from === 'top' ? 'inset(0% 0% 100% 0%)' : 'inset(0% 50% 0% 50%)'
  const trigger = immediate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } }
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      {...trigger}
      variants={{
        hidden: { clipPath: reduce ? 'inset(0% 0% 0% 0%)' : hidden },
        show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.4, ease: EASE_ARC, delay } },
      }}
    >
      <motion.div className="absolute inset-[-8%]" style={parallax && !reduce ? { y } : undefined}>
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
          variants={{
            hidden: { scale: reduce ? 1 : 1.18 },
            show: { scale: 1, transition: { duration: 1.8, ease: EASE, delay } },
          }}
        />
      </motion.div>
    </motion.div>
  )
}

/** Vertical parallax drift tied to scroll position. */
export function Parallax({ children, amount = 60, className = '' }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount])
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  )
}

function ScrollWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{' '}
    </motion.span>
  )
}

/** A statement that brightens word by word as it scrolls through the reading line. */
export function ScrollWords({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  if (reduce) return <p className={className}>{text}</p>
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <ScrollWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </span>
    </p>
  )
}

/** Two opposing open arcs drawn as fine lines — the Open Arc as a living gesture. */
export function ArcLines({
  className = '',
  tone = 'light',
  delay = 0,
  immediate = false,
}: {
  className?: string
  tone?: 'light' | 'dark'
  delay?: number
  immediate?: boolean
}) {
  const trigger = immediate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true } }
  const upper = tone === 'dark' ? '#E4DFEE' : '#352C46'
  return (
    <motion.svg viewBox="0 0 600 340" fill="none" className={className} aria-hidden="true" {...trigger}>
      <defs>
        <linearGradient id={`arcg-${tone}`} x1="0" x2="1">
          <stop offset="0" stopColor="#8E6A86" />
          <stop offset="1" stopColor="#E8AE92" />
        </linearGradient>
      </defs>
      <motion.path
        d="M40 90 C 110 270, 330 300, 470 150"
        stroke={`url(#arcg-${tone})`}
        strokeWidth="2"
        strokeLinecap="round"
        variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 2, ease: EASE_ARC, delay } } }}
      />
      <motion.path
        d="M300 190 C 380 40, 520 20, 570 190"
        stroke={upper}
        strokeOpacity={tone === 'dark' ? 0.7 : 0.55}
        strokeWidth="2"
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          show: { pathLength: 1, opacity: 1, transition: { duration: 2, ease: EASE_ARC, delay: delay + 0.35 } },
        }}
      />
    </motion.svg>
  )
}

/** Sculptural, softly lit crescents — a dimensional echo of the Open Arc. */
export function ArcSculpture({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotA = useTransform(scrollYProgress, [0, 1], [-10, 8])
  const rotB = useTransform(scrollYProgress, [0, 1], [12, -6])
  const yB = useTransform(scrollYProgress, [0, 1], [30, -30])
  const id = `sc-${tone}`
  return (
    <div ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 300" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8E6A86" />
            <stop offset="0.55" stopColor="#D79C84" />
            <stop offset="1" stopColor="#F1C3AA" />
          </linearGradient>
          <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="1">
            {tone === 'dark' ? (
              <>
                <stop offset="0" stopColor="#F4F1F8" />
                <stop offset="1" stopColor="#BFB5D3" />
              </>
            ) : (
              <>
                <stop offset="0" stopColor="#4A3F5E" />
                <stop offset="1" stopColor="#2A2238" />
              </>
            )}
          </linearGradient>
          <filter id={`${id}-s`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="10" />
            <feOffset dy="14" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.22" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <motion.g style={reduce ? undefined : { rotate: rotA, originX: '40%', originY: '60%' }} filter={`url(#${id}-s)`}>
          <path d="M40 120 C 70 230, 210 250, 290 160 C 200 215, 95 205, 40 120 Z" fill={`url(#${id}-a)`} />
        </motion.g>
        <motion.g style={reduce ? undefined : { rotate: rotB, y: yB, originX: '70%', originY: '40%' }} filter={`url(#${id}-s)`}>
          <path d="M200 170 C 250 70, 340 40, 370 150 C 340 85, 270 95, 200 170 Z" fill={`url(#${id}-b)`} />
        </motion.g>
      </svg>
    </div>
  )
}

/** Section edge shaped like a soft open arc, used to transition between contrasting surfaces. */
export function ArcEdge({ fill, flip = false, className = '' }: { fill: string; flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block h-[48px] w-full md:h-[110px] ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <path d="M0 120 L0 70 C 360 -10, 1080 -10, 1440 70 L1440 120 Z" fill={fill} />
    </svg>
  )
}
