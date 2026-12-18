import { useId, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from '../lib/router'
import { useLang, type L } from '../lib/i18n'
import { ui } from '../lib/ui'
import { ArrowIcon, ChevronIcon, PlusIcon, InfoIcon } from './Icons'
import { ArcLines, ArcSculpture, EASE, Reveal, SplitWords } from './motion'

type BtnVariant = 'primary' | 'secondary' | 'light' | 'ghost' | 'apricot'

const btnBase =
  'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-semibold transition-[transform,background-color,color,box-shadow] duration-300 ease-[var(--ease-soft)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const btnVariants: Record<BtnVariant, string> = {
  primary: 'bg-iris text-porcelain hover:bg-iris-deep shadow-[0_10px_30px_-12px_rgba(53,44,70,0.6)]',
  secondary: 'border border-iris/25 text-iris hover:border-iris hover:bg-iris hover:text-porcelain',
  light: 'bg-porcelain text-iris hover:bg-mist',
  ghost: 'text-iris hover:bg-mist/60',
  apricot: 'bg-apricot text-iris-deep hover:bg-[#efbfa7]',
}

export const btnClass = (variant: BtnVariant = 'primary', size: 'md' | 'lg' | 'sm' = 'md') =>
  `${btnBase} ${btnVariants[variant]} ${size === 'lg' ? 'h-14 px-8 text-[0.98rem]' : size === 'sm' ? 'h-10 px-5 text-sm' : 'h-12 px-6 text-[0.94rem]'}`

function BtnInner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span className="relative z-10">{children}</span>
      {arrow && (
        <span className="relative z-10 grid h-6 w-6 place-items-center overflow-hidden">
          <ArrowIcon size={18} className="transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
        </span>
      )}
    </>
  )
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  size = 'md',
  arrow = true,
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: BtnVariant
  size?: 'md' | 'lg' | 'sm'
  arrow?: boolean
  className?: string
}) {
  const { lang } = useLang()
  return (
    <Link to={to} lang={lang} className={`${btnClass(variant, size)} ${className}`}>
      <BtnInner arrow={arrow}>{children}</BtnInner>
    </Link>
  )
}

/** Understated inline action with a travelling arrow. */
export function TextLink({ to, children, className = '', tone = 'iris' }: { to: string; children: ReactNode; className?: string; tone?: 'iris' | 'light' }) {
  const { lang } = useLang()
  return (
    <Link
      to={to}
      lang={lang}
      className={`group inline-flex items-center gap-2 font-semibold ${tone === 'light' ? 'text-porcelain' : 'text-iris'} ${className}`}
    >
      <span className="link-underline pb-0.5">{children}</span>
      <ArrowIcon size={16} className="transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </Link>
  )
}

export function Breadcrumbs({ items, tone = 'iris' }: { items: { label: string; to?: string }[]; tone?: 'iris' | 'light' }) {
  const { lang, t } = useLang()
  const all = [{ label: t(ui.nav.home), to: '/' }, ...items]
  return (
    <nav aria-label={t(ui.nav.breadcrumb)} className={`text-[0.8rem] ${tone === 'light' ? 'text-porcelain/70' : 'text-muted'}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {all.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {it.to && i < all.length - 1 ? (
              <Link to={it.to} lang={lang} className={`link-underline ${tone === 'light' ? 'hover:text-porcelain' : 'hover:text-iris'}`}>
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className={tone === 'light' ? 'text-porcelain' : 'text-iris'}>
                {it.label}
              </span>
            )}
            {i < all.length - 1 && <ChevronIcon size={12} className="opacity-50" />}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Eyebrow({ children, className = '', tone = 'iris' }: { children: ReactNode; className?: string; tone?: 'iris' | 'light' | 'apricot' }) {
  const color = tone === 'light' ? 'text-mist' : tone === 'apricot' ? 'text-apricot' : 'text-iris/70'
  return (
    <p className={`eyebrow flex items-center gap-3 ${color} ${className}`}>
      <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-60" />
      {children}
    </p>
  )
}

/** Shared opening composition for inner pages; each page supplies its own aside or media. */
export function PageIntro({
  eyebrow,
  title,
  lede,
  crumbs,
  aside,
  children,
  className = '',
}: {
  eyebrow: string
  title: string
  lede?: string
  crumbs: { label: string; to?: string }[]
  aside?: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <header className={`relative overflow-hidden px-5 pb-14 pt-32 sm:px-8 md:pb-20 md:pt-40 lg:px-14 ${className}`}>
      <div className="mx-auto max-w-[1360px]">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
          <div className={aside ? 'lg:col-span-7' : 'lg:col-span-10'}>
            <Reveal y={12}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
            <h1 className="display mt-6 text-[clamp(2.6rem,6vw,5.6rem)] text-iris">
              <SplitWords text={title} immediate delay={0.1} />
            </h1>
            {lede && (
              <Reveal delay={0.35} y={16}>
                <p className="lede mt-7 max-w-2xl text-graphite/80">{lede}</p>
              </Reveal>
            )}
            {children}
          </div>
          {aside && (
            <Reveal delay={0.4} className="lg:col-span-5">
              {aside}
            </Reveal>
          )}
        </div>
      </div>
    </header>
  )
}

export function Caption({ children, tone = 'iris', className = '' }: { children: ReactNode; tone?: 'iris' | 'light'; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold backdrop-blur-md ${
        tone === 'light' ? 'bg-iris/55 text-porcelain' : 'bg-porcelain/80 text-iris'
      } ${className}`}
    >
      {children}
    </span>
  )
}

export function Notice({ children, tone = 'mist', className = '' }: { children: ReactNode; tone?: 'mist' | 'stone' | 'dark'; className?: string }) {
  const tones = {
    mist: 'bg-mist/70 text-iris',
    stone: 'bg-stone text-graphite',
    dark: 'bg-porcelain/10 text-porcelain',
  }
  return (
    <div className={`flex gap-3 rounded-2xl p-4 text-sm leading-relaxed ${tones[tone]} ${className}`}>
      <InfoIcon size={18} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  )
}

export function Accordion({ items, tone = 'light' }: { items: { q: string; a: ReactNode }[]; tone?: 'light' | 'dark' }) {
  const [open, setOpen] = useState<number | null>(null)
  const base = useId()
  return (
    <div className={`divide-y ${tone === 'dark' ? 'divide-porcelain/15 border-y border-porcelain/15' : 'divide-iris/12 border-y border-iris/12'}`}>
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={i}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${base}-${i}`}
                id={`${base}-b-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-start text-[1.08rem] font-semibold"
              >
                <span>{it.q}</span>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-soft)] ${
                    isOpen ? 'rotate-45 border-transparent bg-iris text-porcelain' : tone === 'dark' ? 'border-porcelain/30' : 'border-iris/20'
                  }`}
                >
                  <PlusIcon size={16} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-${i}`}
                  role="region"
                  aria-labelledby={`${base}-b-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className={`max-w-3xl pb-7 pe-12 leading-relaxed ${tone === 'dark' ? 'text-porcelain/75' : 'text-graphite/80'}`}>{it.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

/** Closing invitation used across pages — always offers the general consultation path. */
export function CtaBand({ title, text }: { title?: L; text?: L }) {
  const { t } = useLang()
  return (
    <section className="on-dark relative overflow-hidden bg-iris px-5 py-24 text-porcelain sm:px-8 md:py-32 lg:px-14">
      <div aria-hidden="true" className="absolute -top-40 start-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(232,174,146,0.22),transparent)] rtl:translate-x-1/2" />
      <ArcSculpture tone="dark" className="absolute -bottom-10 end-[-6%] hidden h-[340px] w-[460px] opacity-90 md:block" />
      <div className="relative mx-auto max-w-[1360px]">
        <Eyebrow tone="apricot">{t(ui.common.promise)}</Eyebrow>
        <h2 className="display mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,5rem)]">
          <SplitWords text={t(title ?? { en: 'When you are ready, we will be here.', ar: 'حين تكون مستعداً، سنكون هنا.' })} />
        </h2>
        <Reveal delay={0.2}>
          <p className="lede mt-6 max-w-xl text-porcelain/75">
            {t(
              text ?? {
                en: 'Request a visit in three calm steps. Choose a treatment or simply ask for a general consultation, no doctor selection needed.',
                ar: 'اطلب زيارتك في ثلاث خطوات هادئة. اختر علاجاً أو اطلب استشارة عامة ببساطة، دون الحاجة لاختيار طبيب.',
              },
            )}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink to="/appointment" variant="apricot" size="lg">
              {t(ui.nav.request)}
            </ButtonLink>
            <ButtonLink to="/appointment?service=general-consultation" variant="secondary" size="lg" className="!border-porcelain/30 !text-porcelain hover:!bg-porcelain hover:!text-iris">
              {t(ui.common.requestGeneral)}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
      <ArcLines tone="dark" className="pointer-events-none absolute -bottom-24 start-[-8%] w-[620px] opacity-40" />
    </section>
  )
}

export function SectionHead({ eyebrow, title, text, tone = 'iris', className = '' }: { eyebrow: string; title: string; text?: string; tone?: 'iris' | 'light'; className?: string }) {
  return (
    <div className={className}>
      <Reveal y={12}>
        <Eyebrow tone={tone === 'light' ? 'apricot' : 'iris'}>{eyebrow}</Eyebrow>
      </Reveal>
      <h2 className={`h-section mt-5 text-[clamp(2rem,4vw,3.6rem)] ${tone === 'light' ? 'text-porcelain' : 'text-iris'}`}>
        <SplitWords text={title} />
      </h2>
      {text && (
        <Reveal delay={0.15}>
          <p className={`lede mt-5 max-w-2xl ${tone === 'light' ? 'text-porcelain/75' : 'text-graphite/75'}`}>{text}</p>
        </Reveal>
      )}
    </div>
  )
}
