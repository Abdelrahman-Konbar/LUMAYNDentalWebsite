import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Link, switchLang, useRoute } from '../lib/router'
import { useLang } from '../lib/i18n'
import { ui } from '../lib/ui'
import Logo from './Logo'
import { AlertIcon, ChevronIcon, CloseIcon, GlobeIcon, MenuIcon, ArrowIcon } from './Icons'
import { btnClass } from './ui'
import { EASE, EASE_ARC } from './motion'

const primary = [
  { to: '/treatments', key: 'treatments' },
  { to: '/find-care', key: 'findCare' },
  { to: '/doctors', key: 'doctors' },
  { to: '/pricing', key: 'pricing' },
] as const

const guideLinks = [
  { to: '/guide', key: 'guide' },
  { to: '/guide/first-visit', key: 'firstVisit' },
  { to: '/guide/aftercare', key: 'aftercare' },
  { to: '/insurance', key: 'insurance' },
] as const

export default function Header() {
  const { lang, t } = useLang()
  const route = useRoute()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const guideRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > 320 && y > prev + 4 && !menu)
    if (y < prev - 4) setHidden(false)
  })

  useEffect(() => {
    setMenu(false)
    setGuideOpen(false)
  }, [route.path])

  useEffect(() => {
    document.documentElement.style.overflow = menu ? 'hidden' : ''
    if (!menu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  useEffect(() => {
    if (!guideOpen) return
    const onDown = (e: MouseEvent) => {
      if (!guideRef.current?.contains(e.target as Node)) setGuideOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setGuideOpen(false)
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [guideOpen])

  const isActive = (to: string) => route.path === to || route.path.startsWith(to + '/')
  const guideActive = guideLinks.some((g) => isActive(g.to))

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div
          className={`mx-3 mt-3 flex items-center justify-between rounded-[22px] px-4 py-2.5 transition-all duration-500 ease-[var(--ease-soft)] sm:mx-5 sm:px-6 ${
            scrolled ? 'bg-porcelain/82 shadow-[0_12px_40px_-24px_rgba(53,44,70,0.45)] ring-1 ring-iris/8 backdrop-blur-xl' : 'bg-transparent'
          }`}
        >
          <Link to="/" lang={lang} className="shrink-0" aria-label={t(ui.nav.home)}>
            <Logo className="h-[46px] w-auto sm:h-[52px]" />
          </Link>

          <nav aria-label={t(ui.nav.primary)} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {primary.map((it) => (
                <li key={it.to}>
                  <NavItem to={it.to} active={isActive(it.to)} label={t(ui.nav[it.key])} />
                </li>
              ))}
              <li>
                <div ref={guideRef} className="relative" onMouseEnter={() => setGuideOpen(true)} onMouseLeave={() => setGuideOpen(false)}>
                  <button
                    type="button"
                    aria-expanded={guideOpen}
                    aria-haspopup="true"
                    onClick={() => setGuideOpen((v) => !v)}
                    className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-colors ${
                      guideActive ? 'text-iris' : 'text-graphite/75 hover:text-iris'
                    }`}
                  >
                    {guideActive && <ActivePill />}
                    <span className="relative">{t(ui.nav.guide)}</span>
                    <ChevronIcon size={14} className={`relative transition-transform duration-300 ${guideOpen ? 'rotate-90' : 'rotate-90 opacity-60'}`} />
                  </button>
                  <AnimatePresence>
                    {guideOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="absolute start-0 top-full w-72 pt-3"
                      >
                        <ul className="rounded-2xl bg-porcelain p-2 shadow-[0_24px_60px_-20px_rgba(53,44,70,0.35)] ring-1 ring-iris/10">
                          {guideLinks.map((g) => (
                            <li key={g.to}>
                              <Link
                                to={g.to}
                                lang={lang}
                                className={`group flex items-center justify-between rounded-xl px-4 py-3 text-[0.92rem] font-semibold transition-colors hover:bg-mist/70 ${
                                  isActive(g.to) && route.path === g.to ? 'text-iris' : 'text-graphite/80'
                                }`}
                              >
                                {t(ui.nav[g.key])}
                                <ArrowIcon size={15} className="opacity-0 transition-all duration-300 group-hover:opacity-100" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
              <li>
                <NavItem to="/about" active={isActive('/about')} label={t(ui.nav.about)} />
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              to="/urgent"
              lang={lang}
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-[0.85rem] font-semibold text-apricot-deep transition-colors hover:bg-apricot/15 lg:inline-flex"
            >
              <AlertIcon size={16} />
              {t(ui.nav.urgentShort)}
            </Link>
            <button
              type="button"
              onClick={() => switchLang(lang === 'en' ? 'ar' : 'en')}
              aria-label={t(ui.nav.switchLabel)}
              lang={lang === 'en' ? 'ar' : 'en'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.88rem] font-semibold text-iris transition-colors hover:bg-mist/70 ${
                lang === 'en' ? 'font-arabic' : 'font-sans'
              }`}
            >
              <GlobeIcon size={16} />
              {t(ui.nav.switchTo)}
            </button>
            <Link to="/appointment" lang={lang} className={`${btnClass('primary', 'sm')} max-sm:!hidden sm:inline-flex`}>
              {t(ui.nav.request)}
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenu(true)}
              aria-label={t(ui.nav.menu)}
              aria-expanded={menu}
              aria-controls={menu ? 'mobile-menu' : undefined}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-iris text-porcelain xl:hidden"
            >
              <MenuIcon size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{menu && <MobileMenu onClose={() => setMenu(false)} onDismiss={() => { setMenu(false); menuButtonRef.current?.focus() }} isActive={isActive} />}</AnimatePresence>
    </>
  )
}

function ActivePill() {
  return (
    <motion.span
      layoutId="nav-pill"
      className="absolute inset-0 rounded-full bg-mist/80"
      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
    />
  )
}

function NavItem({ to, label, active }: { to: string; label: string; active: boolean }) {
  const { lang } = useLang()
  return (
    <Link
      to={to}
      lang={lang}
      aria-current={active ? 'page' : undefined}
      className={`relative block rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-colors ${active ? 'text-iris' : 'text-graphite/75 hover:text-iris'}`}
    >
      {active && <ActivePill />}
      <span className="relative">{label}</span>
    </Link>
  )
}

function MobileMenu({ onClose, onDismiss, isActive }: { onClose: () => void; onDismiss: () => void; isActive: (to: string) => boolean }) {
  const { lang, t, dir } = useLang()
  const closeRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  useEffect(() => closeRef.current?.focus(), [])
  const trapFocus = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return
    const items = menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    if (!items?.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
  const items = [
    { to: '/', label: t(ui.nav.home) },
    { to: '/treatments', label: t(ui.nav.treatments) },
    { to: '/find-care', label: t(ui.nav.findCare) },
    { to: '/doctors', label: t(ui.nav.doctors) },
    { to: '/pricing', label: t(ui.nav.pricing) },
    { to: '/guide', label: t(ui.nav.guide) },
    { to: '/about', label: t(ui.nav.about) },
  ]
  const secondary = [
    { to: '/guide/first-visit', label: t(ui.nav.firstVisit) },
    { to: '/guide/aftercare', label: t(ui.nav.aftercare) },
    { to: '/insurance', label: t(ui.nav.insurance) },
    { to: '/contact', label: t(ui.nav.contact) },
  ]
  const origin = dir === 'rtl' ? '6% 4%' : '94% 4%'
  return (
    <motion.div
      id="mobile-menu"
      ref={menuRef}
      onKeyDown={trapFocus}
      role="dialog"
      aria-modal="true"
      aria-label={t(ui.nav.menu)}
      className="on-dark fixed inset-0 z-[60] overflow-y-auto bg-iris text-porcelain"
      initial={{ clipPath: `circle(0% at ${origin})` }}
      animate={{ clipPath: `circle(150% at ${origin})` }}
      exit={{ clipPath: `circle(0% at ${origin})` }}
      transition={{ duration: 0.75, ease: EASE_ARC }}
    >
      <div className="flex min-h-full flex-col px-6 pb-10 pt-5 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo surface="dark" className="h-[50px] w-auto" />
          <button ref={closeRef} type="button" onClick={onDismiss} aria-label={t(ui.nav.close)} className="grid h-11 w-11 place-items-center rounded-full bg-porcelain/10">
            <CloseIcon size={20} />
          </button>
        </div>
        <nav aria-label={t(ui.nav.primary)} className="mt-10 flex-1">
          <motion.ul initial="hidden" animate="show" transition={{ staggerChildren: 0.05, delayChildren: 0.2 }} className="space-y-1">
            {items.map((it) => (
              <motion.li key={it.to} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
                <Link
                  to={it.to}
                  lang={lang}
                  onClick={onClose}
                  className={`h-section block py-1.5 text-[clamp(2rem,8vw,3.2rem)] transition-colors ${
                    (it.to === '/' ? false : isActive(it.to)) ? 'text-apricot' : 'text-porcelain hover:text-mist'
                  }`}
                >
                  {it.label}
                </Link>
              </motion.li>
            ))}
          </motion.ul>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.55 } }}
            className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-porcelain/15 pt-8 text-porcelain/75"
          >
            {secondary.map((it) => (
              <li key={it.to}>
                <Link to={it.to} lang={lang} onClick={onClose} className="hover:text-porcelain">
                  {it.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        </nav>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.6 } }} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/appointment" lang={lang} onClick={onClose} className={`${btnClass('apricot', 'lg')} flex-1`}>
            {t(ui.nav.request)}
          </Link>
          <Link
            to="/urgent"
            lang={lang}
            onClick={onClose}
            className={`${btnClass('secondary', 'lg')} flex-1 !border-porcelain/25 !text-porcelain hover:!bg-porcelain hover:!text-iris`}
          >
            <AlertIcon size={18} /> {t(ui.nav.urgent)}
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}
