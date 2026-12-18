import { useRef, useState, useEffect, type MouseEvent } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Link, navigate } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { families, servicesOf, specialties, basisInfo } from '../data/care'
import { doctors, languages } from '../data/doctors'
import { intents } from '../data/explore'
import { ArcEdge, ArcLines, ArcSculpture, EASE, EASE_ARC, MaskImage, Parallax, Reveal, ScrollWords, SplitWords } from '../components/motion'
import { ButtonLink, Caption, CtaBand, Eyebrow, SectionHead, TextLink } from '../components/ui'
import { ArrowIcon, ArrowUpRight, ChevronIcon } from '../components/Icons'
import heroImg from '../assets/img/hero.jpg'
import materialImg from '../assets/img/material.jpg'
import receptionImg from '../assets/img/reception.jpg'
import notesImg from '../assets/img/notes.jpg'
import consultImg from '../assets/img/consult.jpg'
import roomImg from '../assets/img/room.jpg'

export default function Home() {
  const { t } = useLang()
  useTitle(t({ en: 'Care you can feel', ar: 'رعاية تشعر بها' }))
  return (
    <>
      <Hero />
      <PromiseSection />
      <Journey />
      <FamiliesIndex />
      <Clinicians />
      <CostClarity />
      <FindCareTeaser />
      <Preparation />
      <CtaBand />
    </>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  const { t } = useLang()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const smallY = useTransform(scrollYProgress, [0, 1], [0, -120])

  return (
    <section ref={ref} className="grain relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 md:pt-36 lg:min-h-[100svh] lg:px-14 lg:pb-16">
      {/* Moving light */}
      <motion.div aria-hidden="true" style={reduce ? undefined : { y: glowY }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-[20%] end-[-10%] h-[80vh] w-[80vh] rounded-full bg-[radial-gradient(closest-side,rgba(228,223,238,0.95),transparent)]" />
        <div className="absolute bottom-[-20%] start-[-15%] h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(closest-side,rgba(232,174,146,0.28),transparent)]" />
      </motion.div>

      <div className="relative mx-auto grid max-w-[1360px] items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <motion.div style={reduce ? undefined : { y: textY }} className="relative z-10 lg:col-span-6 lg:pt-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}>
            <Eyebrow>{t({ en: 'Dental clinic concept · Dubai', ar: 'تصور لعيادة أسنان · دبي' })}</Eyebrow>
          </motion.div>
          <h1 className="display mt-7 text-[clamp(3.3rem,8.4vw,8.6rem)] text-iris">
            <SplitWords text={t({ en: 'Care you', ar: 'رعاية' })} immediate delay={0.75} className="block" />
            <SplitWords text={t({ en: 'can feel.', ar: 'تشعر بها.' })} immediate delay={0.95} className="block text-iris-soft" />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.25 }}
            className="lede mt-8 max-w-[34rem] text-graphite/80"
          >
            {t({
              en: 'A calmer approach to dentistry in Dubai. Understand your options, meet the people behind your care, and take the next step with confidence.',
              ar: 'نهج أهدأ لطب الأسنان في دبي. افهم خياراتك، وتعرّف على من يقدمون رعايتك، واتخذ خطوتك التالية بثقة.',
            })}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5"
          >
            <ButtonLink to="/appointment" size="lg">
              {t(ui.nav.request)}
            </ButtonLink>
            <TextLink to="/find-care">{t({ en: 'Help me find the right care', ar: 'ساعدني في إيجاد الرعاية المناسبة' })}</TextLink>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 1 }} className="mt-8 max-w-md text-sm text-muted">
            {t({
              en: 'No need to choose a doctor or treatment first — a general consultation is always an option.',
              ar: 'لا حاجة لاختيار طبيب أو علاج أولاً، فالاستشارة العامة متاحة دائماً.',
            })}
          </motion.p>
        </motion.div>

        {/* Composition */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[540px] lg:ms-auto lg:me-0">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.5 }}
              className="absolute -inset-4 translate-x-6 translate-y-6 rounded-t-[999px] rounded-b-[40px] border border-iris/15 rtl:-translate-x-6"
            />
            <MaskImage
              src={heroImg}
              alt={t({ en: 'Concept image: a relaxed patient seated in a lavender dental chair', ar: 'صورة تصورية: مريضة مسترخية على كرسي أسنان بلون الخزامى' })}
              immediate
              delay={0.55}
              className="h-full w-full rounded-t-[999px] rounded-b-[40px] shadow-[0_40px_80px_-40px_rgba(53,44,70,0.55)]"
              imgClassName="object-[50%_30%]"
            />
            <Caption className="absolute bottom-5 end-5 z-10">{t(ui.common.concept)}</Caption>

            <motion.div
              style={reduce ? undefined : { y: smallY }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: EASE, delay: 1.3 }}
              className="absolute -bottom-10 start-[-8%] z-10 h-36 w-36 overflow-hidden rounded-full border-[6px] border-porcelain shadow-xl sm:h-48 sm:w-48"
            >
              <img src={materialImg} alt="" className="h-full w-full object-cover" />
            </motion.div>

            <ArcSculpture className="absolute -top-14 end-[-10%] z-10 h-40 w-56 sm:h-52 sm:w-72" />
          </div>
          <ArcLines immediate delay={1.1} className="pointer-events-none absolute -bottom-6 start-[-30%] z-20 hidden w-[130%] lg:block" />
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Promise ───────────────────────── */

function PromiseSection() {
  const { t } = useLang()
  return (
    <section className="px-5 py-24 sm:px-8 md:py-36 lg:px-14">
      <div className="mx-auto grid max-w-[1360px] gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Reveal>
            <Eyebrow>{t({ en: 'The LUMAYN way', ar: 'نهج لوماين' })}</Eyebrow>
          </Reveal>
        </div>
        <div className="lg:col-span-9">
          <ScrollWords
            className="h-section text-[clamp(1.8rem,3.6vw,3.4rem)] text-iris"
            text={t({
              en: 'Every visit begins with listening. You see your options clearly, understand how cost is estimated before anything starts, and decide at your own pace. Precise where it matters, soft where it counts.',
              ar: 'تبدأ كل زيارة بالإصغاء. ترى خياراتك بوضوح، وتفهم كيف تُقدّر التكلفة قبل البدء بأي شيء، وتقرر بالوتيرة التي تناسبك. دقة حيث تهمّ، ولطف حيث يُحدث الفرق.',
            })}
          />
          <Reveal delay={0.1} className="mt-12 grid gap-8 border-t border-iris/12 pt-10 sm:grid-cols-3">
            {[
              [t({ en: 'Clinical trust', ar: 'ثقة سريرية' }), t({ en: 'Competence without coldness.', ar: 'كفاءة بلا برود.' })],
              [t({ en: 'Human comfort', ar: 'راحة إنسانية' }), t({ en: 'Warmth without sentimentality.', ar: 'دفء بلا مبالغة.' })],
              [t({ en: 'Digital clarity', ar: 'وضوح رقمي' }), t({ en: 'Less uncertainty, more confidence.', ar: 'قلق أقل، وثقة أكبر.' })],
            ].map(([a, b], i) => (
              <div key={i}>
                <p className="text-sm font-semibold text-apricot-deep">0{i + 1}</p>
                <p className="mt-3 text-lg font-semibold text-iris">{a}</p>
                <p className="mt-1 text-graphite/70">{b}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Journey (sticky sequence) ───────────────────────── */

function JourneyStep({ i, total, title, text, to, cta, onActive, img, imgAlt }: {
  i: number
  total: number
  title: string
  text: string
  to: string
  cta: string
  onActive: (i: number) => void
  img: string
  imgAlt: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.6 })
  useEffect(() => {
    if (inView) onActive(i)
  }, [inView, i, onActive])
  return (
    <div ref={ref} className="flex flex-col justify-center py-10 lg:min-h-[78vh] lg:py-0">
      <div className="mb-8 overflow-hidden rounded-[28px] lg:hidden">
        <img src={img} alt={imgAlt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
      </div>
      <p className="font-semibold text-apricot-deep">
        {String(i + 1).padStart(2, '0')} <span className="text-iris/30">/ {String(total).padStart(2, '0')}</span>
      </p>
      <h3 className="h-section mt-4 text-[clamp(2rem,3.6vw,3.3rem)] text-iris">{title}</h3>
      <p className="lede mt-5 max-w-lg text-graphite/75">{text}</p>
      <TextLink to={to} className="mt-7">
        {cta}
      </TextLink>
    </div>
  )
}

function Journey() {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  const steps = [
    {
      title: t({ en: 'Explore without pressure', ar: 'استكشف دون ضغط' }),
      text: t({
        en: 'Six families of care, explained in plain language. Browse by treatment, or describe what you would like to learn about.',
        ar: 'ست فئات من الرعاية، مشروحة بلغة بسيطة. تصفح حسب العلاج، أو صف ما تودّ معرفته.',
      }),
      to: '/treatments',
      cta: t({ en: 'Browse treatments', ar: 'تصفح العلاجات' }),
      img: receptionImg,
    },
    {
      title: t({ en: 'Understand the cost basis', ar: 'افهم أساس التكلفة' }),
      text: t({
        en: 'See how each service is priced — a defined visit, assessment first, or a written treatment plan — before you ever sit in the chair.',
        ar: 'اعرف كيف تُسعّر كل خدمة، زيارة محددة أو تقييم أولاً أو خطة علاج مكتوبة، قبل أن تجلس على الكرسي.',
      }),
      to: '/pricing',
      cta: t({ en: 'How pricing works', ar: 'كيف تُحدد الأسعار' }),
      img: notesImg,
    },
    {
      title: t({ en: 'Choose a clinician, or don’t', ar: 'اختر طبيبك، أو لا تختر' }),
      text: t({
        en: 'Filter by specialty and language if you have a preference. If not, simply request a visit and the clinic would match you.',
        ar: 'صفِّ حسب التخصص واللغة إن كان لديك تفضيل. وإن لم يكن، اطلب زيارتك ببساطة وستتولى العيادة الترتيب.',
      }),
      to: '/doctors',
      cta: t({ en: 'Meet the clinicians', ar: 'تعرّف على الأطباء' }),
      img: consultImg,
    },
    {
      title: t({ en: 'Request a visit in three steps', ar: 'اطلب زيارتك في ثلاث خطوات' }),
      text: t({
        en: 'Share preferences, choose how to be contacted, review and send. Clear, calm and editable at every step.',
        ar: 'شارك تفضيلاتك، واختر وسيلة التواصل، ثم راجع وأرسل. واضح وهادئ وقابل للتعديل في كل خطوة.',
      }),
      to: '/appointment',
      cta: t(ui.nav.request),
      img: roomImg,
    },
  ]
  return (
    <section className="relative bg-stone/60 px-5 py-24 sm:px-8 md:py-32 lg:px-14">
      <div className="mx-auto max-w-[1360px]">
        <SectionHead
          eyebrow={t(ui.common.promise)}
          title={t({ en: 'A clear path, from first question to first visit.', ar: 'مسار واضح، من أول سؤال إلى أول زيارة.' })}
          className="max-w-3xl"
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-28 h-[calc(100vh-9rem)] max-h-[760px]">
              <div className="relative h-full overflow-hidden rounded-t-[999px] rounded-b-[36px] bg-mist">
                {steps.map((s, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0"
                    style={{ zIndex: i }}
                    initial={false}
                    animate={{ clipPath: i <= active ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
                    transition={{ duration: 1.1, ease: EASE_ARC }}
                  >
                    <motion.img
                      src={s.img}
                      alt=""
                      className="h-full w-full object-cover"
                      initial={false}
                      animate={{ scale: i === active ? 1 : 1.12 }}
                      transition={{ duration: 1.6, ease: EASE }}
                    />
                  </motion.div>
                ))}
                <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-gradient-to-t from-iris-deep/60 to-transparent p-7 text-porcelain">
                  <div className="flex gap-2">
                    {steps.map((_, i) => (
                      <span key={i} className="h-1 w-10 overflow-hidden rounded-full bg-porcelain/30">
                        <motion.span className="block h-full bg-porcelain" initial={false} animate={{ width: i <= active ? '100%' : '0%' }} transition={{ duration: 0.8, ease: EASE }} />
                      </span>
                    ))}
                  </div>
                  <Caption tone="light">{t(ui.common.concept)}</Caption>
                </div>
              </div>
            </div>
          </div>
          <div>
            {steps.map((s, i) => (
              <JourneyStep key={i} i={i} total={steps.length} {...s} imgAlt={t(ui.common.concept)} onActive={setActive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Families index with cursor-follow preview ───────────────────────── */

function FamiliesIndex() {
  const { t, lang } = useLang()
  const [hover, setHover] = useState<number | null>(null)
  const areaRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 })
  const onMove = (e: MouseEvent) => {
    const r = areaRef.current?.getBoundingClientRect()
    if (!r) return
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
  }
  return (
    <section className="px-5 py-24 sm:px-8 md:py-36 lg:px-14">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead
            eyebrow={t({ en: 'Treatments', ar: 'العلاجات' })}
            title={t({ en: 'Six families of care.', ar: 'ست فئات من الرعاية.' })}
            text={t({
              en: 'From the routine to the considered. Each family explains what is involved, what to ask and how cost is estimated.',
              ar: 'من الروتيني إلى المدروس. تشرح كل فئة ما يتضمنه العلاج وما يجدر سؤاله وكيف تُقدّر التكلفة.',
            })}
          />
          <Reveal className="shrink-0">
            <ButtonLink to="/treatments" variant="secondary">
              {t({ en: 'All treatments', ar: 'جميع العلاجات' })}
            </ButtonLink>
          </Reveal>
        </div>

        <div ref={areaRef} onMouseMove={onMove} onMouseLeave={() => setHover(null)} className="relative mt-16">
          <ul className="border-t border-iris/12">
            {families.map((f, i) => (
              <motion.li
                key={f.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
                className="border-b border-iris/12"
              >
                <Link
                  to={`/treatments/${f.id}`}
                  lang={lang}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-7 md:grid-cols-[4rem_1.1fr_1fr_auto] md:gap-8 md:py-9"
                >
                  <span className="text-sm font-semibold text-iris/40 transition-colors group-hover:text-apricot-deep">{f.index}</span>
                  <span className="h-section text-[clamp(1.6rem,3.4vw,3rem)] text-iris transition-transform duration-700 ease-[var(--ease-soft)] group-hover:translate-x-3 rtl:group-hover:-translate-x-3">
                    {t(f.name)}
                  </span>
                  <span className="hidden text-graphite/70 md:block">
                    <span className="block">{t(f.short)}</span>
                    <span className="mt-1 block text-sm text-muted">{servicesOf(f.id).map((s) => t(s.name)).join(' · ')}</span>
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-iris/15 text-iris transition-all duration-500 group-hover:border-iris group-hover:bg-iris group-hover:text-porcelain">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
          <motion.div style={{ x: sx, y: sy }} className="pointer-events-none absolute start-0 top-0 z-20 hidden lg:block rtl:start-auto rtl:left-0" aria-hidden="true">
            <AnimatePresence>
              {hover !== null && (
                <motion.div
                  key={hover}
                  initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute overflow-hidden rounded-t-[999px] rounded-b-[24px] shadow-2xl"
                  style={{ width: 240, height: 300, marginLeft: -120, marginTop: -150 }}
                >
                  <img src={families[hover].image} alt="" className="h-full w-full object-cover" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Clinicians rail (immersive) ───────────────────────── */

function Clinicians() {
  const { t, lang, dir } = useLang()
  const railRef = useRef<HTMLDivElement>(null)
  const scrollBy = (d: 1 | -1) => {
    const el = railRef.current
    if (!el) return
    const amount = el.clientWidth * 0.7 * d * (dir === 'rtl' ? -1 : 1)
    el.scrollBy({ left: amount, behavior: 'smooth' })
  }
  return (
    <section className="on-dark relative bg-iris text-porcelain">
      <ArcEdge fill="#352C46" className="absolute -top-[47px] md:-top-[109px]" />
      <div className="relative overflow-hidden px-5 pb-24 pt-16 sm:px-8 md:pb-32 lg:px-14">
        <div aria-hidden="true" className="absolute -end-40 top-0 h-[600px] w-[600px] rounded-full bg-[radial-gradient(closest-side,rgba(228,223,238,0.12),transparent)]" />
        <div className="relative mx-auto max-w-[1360px]">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHead
              tone="light"
              eyebrow={t({ en: 'The clinicians', ar: 'الأطباء' })}
              title={t({ en: 'People who explain, then listen again.', ar: 'أشخاص يشرحون، ثم يصغون من جديد.' })}
              text={t({
                en: 'Six example profiles across every family of care. Choosing a doctor is always optional.',
                ar: 'ستة ملفات تعريفية نموذجية تغطي جميع فئات الرعاية. اختيار الطبيب اختياري دائماً.',
              })}
              className="max-w-2xl"
            />
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => scrollBy(-1)} aria-label={t({ en: 'Previous', ar: 'السابق' })} className="grid h-12 w-12 place-items-center rounded-full border border-porcelain/25 transition-colors hover:bg-porcelain hover:text-iris">
                <ChevronIcon size={18} className="-scale-x-100 rtl:scale-x-100" />
              </button>
              <button type="button" onClick={() => scrollBy(1)} aria-label={t({ en: 'Next', ar: 'التالي' })} className="grid h-12 w-12 place-items-center rounded-full border border-porcelain/25 transition-colors hover:bg-porcelain hover:text-iris">
                <ChevronIcon size={18} />
              </button>
            </div>
          </div>
        </div>
        <div ref={railRef} className="scrollbar-none relative mx-auto mt-14 flex max-w-[1360px] snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:gap-7">
          {doctors.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
              className={`w-[72vw] shrink-0 snap-start sm:w-[320px] ${i % 2 === 1 ? 'md:mt-16' : ''}`}
            >
              <Link to={`/doctors/${d.id}`} lang={lang} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-iris-soft">
                  <img src={d.image} alt={t(d.name)} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-[1.06]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-iris-deep/70 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <span className="absolute bottom-5 start-5 translate-y-3 text-sm font-semibold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {t({ en: 'View profile', ar: 'عرض الملف' })} →
                  </span>
                </div>
                <p className="mt-5 text-xl font-semibold">{t(d.name)}</p>
                <p className="mt-1 text-porcelain/65">{t(specialties[d.specialty])}</p>
                <p className="mt-2 text-sm text-apricot">{d.languages.map((l) => t(languages[l])).join(' · ')}</p>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="relative mx-auto mt-10 flex max-w-[1360px] flex-wrap items-center justify-between gap-6">
          <p className="text-sm text-porcelain/55">{t({ en: 'All profiles are fictional examples created for this concept. Portraits are generated concept images.', ar: 'جميع الملفات أمثلة خيالية أُعدّت لهذا التصور، والصور الشخصية صور تصورية مُولّدة.' })}</p>
          <TextLink to="/doctors" tone="light">
            {t({ en: 'Browse the directory', ar: 'تصفح دليل الأطباء' })}
          </TextLink>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Cost clarity ───────────────────────── */

function CostClarity() {
  const { t } = useLang()
  const bases = (['visit', 'assessment', 'plan'] as const).map((k) => basisInfo[k])
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 md:py-36 lg:px-14">
      <div className="mx-auto grid max-w-[1360px] items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHead
            eyebrow={t({ en: 'Cost, made legible', ar: 'تكلفة واضحة' })}
            title={t({ en: 'No surprises, by design.', ar: 'لا مفاجآت، عن قصد.' })}
            text={t({
              en: 'Every service tells you how it is priced. In this concept, fees are not published — but the logic behind them always is.',
              ar: 'تخبرك كل خدمة بطريقة تسعيرها. في هذا التصور لا تُنشر الرسوم، لكن المنطق الذي تقوم عليه واضح دائماً.',
            })}
          />
          <ol className="mt-12 space-y-0">
            {bases.map((b, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <li className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-iris/12 py-6">
                  <span className="text-sm font-semibold text-apricot-deep">0{i + 1}</span>
                  <div>
                    <p className="text-xl font-semibold text-iris">{t(b.name)}</p>
                    <p className="mt-2 text-graphite/70">{t(b.text)}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <TextLink to="/pricing">{t({ en: 'Pricing explained', ar: 'شرح الأسعار' })}</TextLink>
            <TextLink to="/insurance">{t(ui.nav.insurance)}</TextLink>
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <Parallax amount={40}>
            <MaskImage
              src={materialImg}
              alt={t({ en: 'Concept image: porcelain, stone and lavender linen in soft light', ar: 'صورة تصورية: خزف وحجر وكتان خزامي في ضوء ناعم' })}
              parallax={8}
              from="side"
              className="aspect-[5/6] rounded-[36px] rounded-tl-[220px] rtl:rounded-tl-[36px] rtl:rounded-tr-[220px]"
            />
          </Parallax>
          <Reveal delay={0.3} className="absolute -bottom-8 start-6 max-w-[290px] rounded-3xl bg-porcelain p-6 shadow-[0_30px_60px_-30px_rgba(53,44,70,0.5)] md:start-[-10%]">
            <p className="text-sm font-semibold text-iris">{t({ en: 'Estimate before treatment', ar: 'تقدير قبل العلاج' })}</p>
            <p className="mt-2 text-sm leading-relaxed text-graphite/70">
              {t({ en: 'Inclusions and exclusions written down, so you can compare and decide calmly.', ar: 'ما يشمله السعر وما لا يشمله مكتوب، لتقارن وتقرر بهدوء.' })}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Find care teaser ───────────────────────── */

function FindCareTeaser() {
  const { t, lang } = useLang()
  return (
    <section className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[40px] bg-mist px-6 py-20 sm:px-12 md:py-28 lg:px-20">
        <ArcLines className="pointer-events-none absolute -end-20 -top-10 w-[560px] opacity-60" />
        <div className="relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow={t(ui.nav.findCare)}
              title={t({ en: 'Not sure where to begin?', ar: 'لا تعرف من أين تبدأ؟' })}
              text={t({
                en: 'Tell us what you would like to explore. We point you to relevant reading — never a diagnosis or a recommendation.',
                ar: 'أخبرنا بما تودّ استكشافه، وسنرشدك إلى ما يناسبه من محتوى، دون أي تشخيص أو توصية.',
              })}
            />
          </div>
          <div className="lg:col-span-7">
            <motion.ul
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.06 }}
              className="flex flex-wrap gap-3"
            >
              {intents.slice(0, 7).map((it) => (
                <motion.li key={it.id} variants={{ hidden: { opacity: 0, y: 16, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } } }}>
                  <button
                    type="button"
                    onClick={() => navigate(lang, `/find-care?goal=${it.id}`)}
                    className="group inline-flex items-center gap-3 rounded-full bg-porcelain px-5 py-3.5 text-start font-semibold text-iris shadow-[0_8px_24px_-16px_rgba(53,44,70,0.5)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-iris hover:text-porcelain"
                  >
                    {t(it.label)}
                    <ArrowIcon size={16} className="opacity-50 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 rtl:group-hover:-translate-x-0.5" />
                  </button>
                </motion.li>
              ))}
            </motion.ul>
            <p className="mt-8 text-sm text-iris/70">
              {t({ en: 'Prefer to talk it through?', ar: 'تفضّل أن تتحدث مع أحد؟' })}{' '}
              <Link to="/appointment?service=general-consultation" lang={lang} className="link-underline font-semibold text-iris">
                {t(ui.common.requestGeneral)}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Preparation ───────────────────────── */

function Preparation() {
  const { t, lang } = useLang()
  const items = [
    { to: '/guide/first-visit', title: t(ui.nav.firstVisit), text: t({ en: 'What happens, what you can ask for, and how to pause.', ar: 'ما يحدث، وما يمكنك طلبه، وكيف تطلب التوقف.' }) },
    { to: '/guide/aftercare/preparing-questions', title: t({ en: 'Preparing your questions', ar: 'تحضير أسئلتك' }), text: t({ en: 'A short list that makes every visit more useful.', ar: 'قائمة قصيرة تجعل كل زيارة أكثر فائدة.' }) },
    { to: '/guide/aftercare', title: t(ui.nav.aftercare), text: t({ en: 'General reading; your clinician’s instructions come first.', ar: 'قراءة عامة، وتعليمات طبيبك تأتي أولاً.' }) },
    { to: '/insurance', title: t(ui.nav.insurance), text: t({ en: 'The questions worth asking your insurer.', ar: 'الأسئلة التي تستحق أن تطرحها على شركة التأمين.' }) },
  ]
  return (
    <section className="px-5 py-24 sm:px-8 md:py-36 lg:px-14">
      <div className="mx-auto grid max-w-[1360px] gap-16 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <MaskImage
            src={notesImg}
            alt={t({ en: 'Concept image: writing questions in a notebook at home', ar: 'صورة تصورية: كتابة الأسئلة في دفتر بالمنزل' })}
            parallax={10}
            className="aspect-[4/5] rounded-[36px]"
          />
          <Caption className="absolute start-5 top-5">{t(ui.common.concept)}</Caption>
        </div>
        <div className="lg:col-span-7 lg:ps-10">
          <SectionHead
            eyebrow={t(ui.nav.guide)}
            title={t({ en: 'Arrive prepared. Leave reassured.', ar: 'احضر مستعداً، وغادر مطمئناً.' })}
            text={t({ en: 'Practical, calm reading for before and after your visit.', ar: 'قراءة عملية وهادئة لما قبل زيارتك وما بعدها.' })}
          />
          <ul className="mt-12 border-t border-iris/12">
            {items.map((it, i) => (
              <Reveal key={it.to} delay={i * 0.07}>
                <li className="border-b border-iris/12">
                  <Link to={it.to} lang={lang} className="group flex items-center justify-between gap-6 py-6">
                    <span>
                      <span className="block text-xl font-semibold text-iris">{it.title}</span>
                      <span className="mt-1 block text-graphite/70">{it.text}</span>
                    </span>
                    <ArrowIcon size={22} className="shrink-0 text-iris transition-transform duration-500 group-hover:translate-x-2 rtl:group-hover:-translate-x-2" />
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
