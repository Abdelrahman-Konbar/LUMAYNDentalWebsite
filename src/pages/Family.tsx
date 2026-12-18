import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { basisInfo, families, getFamily, servicesOf, specialties } from '../data/care'
import { doctors, languages } from '../data/doctors'
import { EASE, Reveal, SplitWords } from '../components/motion'
import { Breadcrumbs, Caption, CtaBand, Eyebrow, SectionHead, TextLink } from '../components/ui'
import { ArrowIcon } from '../components/Icons'
import NotFound from './NotFound'

export default function Family({ familyId }: { familyId: string }) {
  const fam = getFamily(familyId)
  const { t } = useLang()
  useTitle(fam ? t(fam.name) : '')
  if (!fam) return <NotFound />
  return <FamilyView key={fam.id} familyId={fam.id} />
}

function FamilyView({ familyId }: { familyId: string }) {
  const { t, lang } = useLang()
  const fam = getFamily(familyId)!
  const list = servicesOf(fam.id)
  const docs = doctors.filter((d) => d.services.some((s) => fam.services.includes(s)))
  const idx = families.findIndex((f) => f.id === fam.id)
  const next = families[(idx + 1) % families.length]
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const inset = useTransform(scrollYProgress, [0, 0.7], [16, 0])
  const radius = useTransform(scrollYProgress, [0, 0.7], [480, 0])
  const clip = useTransform([inset, radius], (v: number[]) => `inset(6% ${v[0]}% 0% ${v[0]}% round ${v[1]}px ${v[1]}px 0px 0px)`)
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1])
  const titleY = useTransform(scrollYProgress, [0, 0.7], [0, -60])
  const overlay = useTransform(scrollYProgress, [0.2, 0.75], [0, 0.55])

  return (
    <>
      <header className="px-5 pt-32 sm:px-8 md:pt-40 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <Breadcrumbs items={[{ label: t(ui.nav.treatments), to: '/treatments' }, { label: t(fam.name) }]} />
          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>
                {t({ en: 'Care family', ar: 'فئة الرعاية' })} {fam.index}
              </Eyebrow>
              <h1 className="display mt-6 text-[clamp(2.8rem,7vw,6.6rem)] text-iris">
                <SplitWords text={t(fam.name)} immediate delay={0.15} />
              </h1>
            </div>
            <Reveal delay={0.4} className="lg:col-span-4">
              <p className="text-xl font-medium leading-snug text-iris">{t(fam.short)}</p>
              <p className="mt-3 text-sm text-muted">{t(fam.audience)}</p>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Arch opening into full-bleed image */}
      <div ref={ref} className={reduce ? 'mt-12' : 'relative mt-4 h-[150vh]'}>
        <div className={reduce ? 'px-5' : 'sticky top-0 h-[100svh] overflow-hidden'}>
          <motion.div
            className={`relative h-full w-full overflow-hidden ${reduce ? 'aspect-[16/9] rounded-[32px]' : ''}`}
            style={reduce ? undefined : { clipPath: clip }}
          >
            <motion.img
              src={fam.image}
              alt={t(fam.imageAlt)}
              style={reduce ? undefined : { scale: imgScale }}
              className="h-full w-full object-cover"
            />
            <motion.div style={reduce ? undefined : { opacity: overlay }} className="absolute inset-0 bg-iris-deep" />
            <motion.div style={reduce ? undefined : { y: titleY }} className="absolute inset-x-0 bottom-0 p-6 text-porcelain sm:p-12 lg:p-16">
              <div className="mx-auto max-w-[1360px]">
                <p className="max-w-2xl text-[clamp(1.2rem,2vw,1.7rem)] font-medium leading-snug drop-shadow-sm">{t(fam.intro)}</p>
              </div>
            </motion.div>
            <Caption tone="light" className="absolute end-6 top-[9%]">
              {t(ui.common.concept)}
            </Caption>
          </motion.div>
        </div>
      </div>

      {/* Services */}
      <section className="px-5 py-24 sm:px-8 md:py-32 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <SectionHead
            eyebrow={t({ en: 'Services in this family', ar: 'خدمات هذه الفئة' })}
            title={t({ en: 'Three ways in.', ar: 'ثلاثة مداخل.' })}
            className="max-w-2xl"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {list.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
                className={i === 1 ? 'md:mt-16' : i === 2 ? 'md:mt-32' : ''}
              >
                <Link
                  to={`/treatments/${fam.id}/${s.id}`}
                  lang={lang}
                  className={`group relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-[32px] p-8 transition-all duration-700 ease-[var(--ease-soft)] hover:-translate-y-1 ${
                    i === 1 ? 'bg-iris text-porcelain' : i === 2 ? 'bg-mist text-iris' : 'bg-stone text-iris'
                  }`}
                >
                  <span className={`text-sm font-semibold ${i === 1 ? 'text-apricot' : 'text-apricot-deep'}`}>0{i + 1}</span>
                  <h2 className="h-section mt-auto pt-16 text-[clamp(1.7rem,2.4vw,2.3rem)]">{t(s.name)}</h2>
                  <p className={`mt-3 ${i === 1 ? 'text-porcelain/75' : 'text-graphite/75'}`}>{t(s.summary)}</p>
                  <div className="mt-8 flex items-center justify-between">
                    <span className={`text-xs font-semibold ${i === 1 ? 'text-porcelain/60' : 'text-iris/60'}`}>{t(basisInfo[s.basis].name)}</span>
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-full transition-transform duration-500 group-hover:scale-110 ${
                        i === 1 ? 'bg-porcelain text-iris' : 'bg-iris text-porcelain'
                      }`}
                    >
                      <ArrowIcon size={17} />
                    </span>
                  </div>
                  <svg aria-hidden="true" viewBox="0 0 200 120" className="pointer-events-none absolute -end-10 -top-6 w-56 opacity-30 transition-transform duration-1000 group-hover:rotate-6">
                    <path d="M10 30 C 40 110, 140 110, 190 40" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  </svg>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Related clinicians */}
      <section className="bg-stone/60 px-5 py-24 sm:px-8 md:py-28 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow={t({ en: 'Related clinicians', ar: 'أطباء ذوو صلة' })}
              title={t({ en: 'Who you might meet.', ar: 'من قد تلتقي بهم.' })}
              text={t({ en: 'Optional. A general consultation never requires choosing a doctor.', ar: 'اختياري. لا تتطلب الاستشارة العامة اختيار طبيب أبداً.' })}
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {docs.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.08}>
                <li>
                  <Link to={`/doctors/${d.id}`} lang={lang} className="group flex items-center gap-5 rounded-[26px] bg-porcelain p-4 pe-6 transition-shadow duration-500 hover:shadow-[0_20px_50px_-30px_rgba(53,44,70,0.5)]">
                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-t-[999px] rounded-b-[14px]">
                      <img src={d.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-iris">{t(d.name)}</p>
                      <p className="text-sm text-graphite/70">{t(specialties[d.specialty])}</p>
                      <p className="mt-1 text-xs text-muted">{d.languages.map((x) => t(languages[x])).join(' · ')}</p>
                    </div>
                    <ArrowIcon size={18} className="shrink-0 text-iris transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Next family */}
      <section className="px-5 py-20 sm:px-8 lg:px-14">
        <Link to={`/treatments/${next.id}`} lang={lang} className="group mx-auto flex max-w-[1360px] flex-col justify-between gap-6 border-y border-iris/12 py-12 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-iris/60">{t({ en: 'Next family', ar: 'الفئة التالية' })}</p>
            <p className="h-section mt-3 text-[clamp(2rem,4.5vw,4rem)] text-iris transition-transform duration-700 group-hover:translate-x-4 rtl:group-hover:-translate-x-4">{t(next.name)}</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden h-28 w-24 overflow-hidden rounded-t-[999px] rounded-b-[16px] md:block">
              <img src={next.image} alt="" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            </div>
            <span className="grid h-16 w-16 place-items-center rounded-full bg-iris text-porcelain transition-transform duration-500 group-hover:scale-110">
              <ArrowIcon size={22} />
            </span>
          </div>
        </Link>
        <div className="mx-auto mt-8 flex max-w-[1360px] flex-wrap gap-x-8 gap-y-3">
          <TextLink to="/treatments">{t({ en: 'All treatments', ar: 'جميع العلاجات' })}</TextLink>
          <TextLink to="/pricing">{t({ en: 'How pricing works', ar: 'كيف تُحدد الأسعار' })}</TextLink>
        </div>
      </section>
      <CtaBand
        title={{ en: `Questions about ${fam.name.en.toLowerCase()} care?`, ar: `لديك أسئلة حول فئة «${fam.name.ar}»؟` }}
      />
    </>
  )
}
