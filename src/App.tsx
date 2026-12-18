import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, MotionConfig, motion, useAnimate, useReducedMotion } from 'motion/react'
import { LangProvider, useLang } from './lib/i18n'
import { navigateRaw, setBlocker, useCanonicalRoute, useRoute, type Route } from './lib/router'
import { AppointmentProvider, useAppointment } from './lib/appointment'
import { ui } from './lib/ui'
import Header from './components/Header'
import Footer from './components/Footer'
import { EASE, EASE_ARC } from './components/motion'
import { btnClass } from './components/ui'
import Home from './pages/Home'
import Treatments from './pages/Treatments'
import Family from './pages/Family'
import ServiceDetail from './pages/ServiceDetail'
import FindCare from './pages/FindCare'
import Doctors from './pages/Doctors'
import DoctorProfile from './pages/DoctorProfile'
import Pricing from './pages/Pricing'
import Insurance from './pages/Insurance'
import Guide from './pages/Guide'
import FirstVisit from './pages/FirstVisit'
import Aftercare from './pages/Aftercare'
import Article from './pages/Article'
import About from './pages/About'
import Contact from './pages/Contact'
import Urgent from './pages/Urgent'
import Appointment from './pages/Appointment'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'

function renderRoute(r: Route): ReactNode {
  const [a, b, c, d] = r.segments
  if (d) return <NotFound />
  switch (a) {
    case undefined:
      return <Home />
    case 'treatments':
      if (c) return <ServiceDetail familyId={b} serviceId={c} />
      if (b) return <Family familyId={b} />
      return <Treatments />
    case 'find-care':
      return b ? <NotFound /> : <FindCare />
    case 'doctors':
      if (c) return <NotFound />
      return b ? <DoctorProfile doctorId={b} /> : <Doctors />
    case 'pricing':
      return b ? <NotFound /> : <Pricing />
    case 'insurance':
      return b ? <NotFound /> : <Insurance />
    case 'guide':
      if (!b) return <Guide />
      if (b === 'first-visit' && !c) return <FirstVisit />
      if (b === 'aftercare') return c ? <Article articleId={c} /> : <Aftercare />
      return <NotFound />
    case 'about':
      return b ? <NotFound /> : <About />
    case 'contact':
      return b ? <NotFound /> : <Contact />
    case 'urgent':
      return b ? <NotFound /> : <Urgent />
    case 'appointment':
      return b ? <NotFound /> : <Appointment />
    case 'privacy':
      return b ? <NotFound /> : <Privacy />
    default:
      return <NotFound />
  }
}

/** Arc curtain: a Deep Iris surface with a curved leading edge that sweeps between routes. */
function Curtain({ phase }: { phase: 'in' | 'out' }) {
  const curve = 'M0,0 L100,0 L100,88 C70,100 30,100 0,88 Z'
  const curveUp = 'M0,12 C30,0 70,0 100,12 L100,100 L0,100 Z'
  if (phase === 'in') {
    return (
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[115vh] origin-top"
        variants={{ initial: { scaleY: 1 }, enter: { scaleY: 0, transition: { duration: 0.75, ease: EASE_ARC, delay: 0.05 } }, exit: { scaleY: 0 } }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          <path d={curve} fill="#352C46" />
        </svg>
      </motion.div>
    )
  }
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] h-[115vh] origin-bottom"
      variants={{ initial: { scaleY: 0 }, enter: { scaleY: 0 }, exit: { scaleY: 1, transition: { duration: 0.45, ease: EASE_ARC } } }}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
        <path d={curveUp} fill="#352C46" />
      </svg>
    </motion.div>
  )
}

function LeaveDialog({ onStay, onLeave }: { onStay: () => void; onLeave: () => void }) {
  const { t } = useLang()
  const stayRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    stayRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onStay()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onStay])
  return (
    <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-iris-deep/50 p-5 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="leave-title"
        aria-describedby="leave-desc"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 12, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="w-full max-w-md rounded-[28px] bg-porcelain p-8 shadow-2xl"
      >
        <h2 id="leave-title" className="h-section text-2xl text-iris">
          {t({ en: 'Leave your request?', ar: 'هل تريد مغادرة طلبك؟' })}
        </h2>
        <p id="leave-desc" className="mt-3 leading-relaxed text-graphite/80">
          {t({
            en: 'Your demo request has not been submitted. Leaving will clear the selections you made.',
            ar: 'لم يُرسل طلبك التجريبي بعد. ستؤدي المغادرة إلى مسح اختياراتك.',
          })}
        </p>
        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onLeave} className={btnClass('secondary')}>
            {t({ en: 'Leave and clear', ar: 'غادر وامسح' })}
          </button>
          <button ref={stayRef} type="button" onClick={onStay} className={btnClass('primary')}>
            {t({ en: 'Keep editing', ar: 'تابع التعديل' })}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

function Shell() {
  const route = useRoute()
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const { dirty, reset } = useAppointment()
  const [pending, setPending] = useState<string | null>(null)
  const [scope, animate] = useAnimate()
  const firstLang = useRef(true)
  const prevPath = useRef(route.path)

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  // Soft cross-fade when switching language; page state is preserved.
  useEffect(() => {
    if (firstLang.current) {
      firstLang.current = false
      return
    }
    if (scope.current && !reduce) animate(scope.current, { opacity: [0.25, 1] }, { duration: 0.5, ease: EASE })
  }, [lang, animate, scope, reduce])

  // Exit confirmation for an unsent appointment draft.
  useEffect(() => {
    if (dirty) {
      setBlocker((to, from) => from.path === '/appointment' && to.path !== '/appointment', (target) => setPending(target))
      const onUnload = (e: BeforeUnloadEvent) => {
        e.preventDefault()
      }
      window.addEventListener('beforeunload', onUnload)
      return () => {
        setBlocker(null, null)
        window.removeEventListener('beforeunload', onUnload)
      }
    }
    setBlocker(null, null)
  }, [dirty])

  // The demo draft is cleared whenever the request page is left.
  useEffect(() => {
    if (prevPath.current === '/appointment' && route.path !== '/appointment') reset()
    prevPath.current = route.path
  }, [route.path, reset])

  const skip = () => {
    const main = document.getElementById('main')
    main?.focus()
  }

  return (
    <div ref={scope}>
      <button
        type="button"
        onClick={skip}
        className="fixed start-3 top-3 z-[100] -translate-y-24 rounded-full bg-iris px-5 py-3 text-sm font-semibold text-porcelain transition-transform focus:translate-y-0"
      >
        {t(ui.nav.skip)}
      </button>
      <Header />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })}>
        <motion.div key={route.path} initial="initial" animate="enter" exit="exit">
          {!reduce && <Curtain phase="in" />}
          {!reduce && <Curtain phase="out" />}
          <main id="main" tabIndex={-1} className="outline-none">
            {renderRoute(route)}
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
      <AnimatePresence>
        {pending && (
          <LeaveDialog
            onStay={() => setPending(null)}
            onLeave={() => {
              const target = pending
              setPending(null)
              setBlocker(null, null)
              reset()
              navigateRaw(target, { force: true })
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  useCanonicalRoute()
  const route = useRoute()
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider lang={route.lang}>
        <AppointmentProvider>
          <Shell />
        </AppointmentProvider>
      </LangProvider>
    </MotionConfig>
  )
}
