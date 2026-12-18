import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { basisInfo, getFamily, getService, servicesOf, specialties } from '../data/care'
import { doctorsForService, languages } from '../data/doctors'
import { EASE, Reveal } from '../components/motion'
import { Breadcrumbs, ButtonLink, CtaBand, Eyebrow, Notice, TextLink } from '../components/ui'
import { ArrowIcon, CheckIcon } from '../components/Icons'
import { SplitWords } from '../components/motion'
import NotFound from './NotFound'

export default function ServiceDetail({ familyId, serviceId }: { familyId: string; serviceId: string }) {
  const svc = getService(serviceId)
  const fam = getFamily(familyId)
  const { t } = useLang()
  useTitle(svc ? t(svc.name) : '')
  if (!svc || !fam || svc.family !== fam.id) return <NotFound />
  return <ServiceView key={svc.id} serviceId={svc.id} />
}

function ServiceView({ serviceId }: { serviceId: string }) {
  const { t, tl, lang } = useLang()
  const svc = getService(serviceId)!
  const fam = getFamily(svc.family)!
  const docs = doctorsForService(svc.id)
  const siblings = servicesOf(fam.id).filter((s) => s.id !== svc.id)
  const [marked, setMarked] = useState<number[]>([])
  const toggle = (i: number) => setMarked((m) => (m.includes(i) ? m.filter((x) => x !== i) : [...m, i]))

  const timelineRef = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 0.8', 'end 0.6'] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <>
      <header className="relative overflow-hidden px-5 pb-12 pt-32 sm:px-8 md:pt-40 lg:px-14">
        <div aria-hidden="true" className="absolute -top-40 end-[-10%] -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(228,223,238,0.9),transparent)]" />
        <div className="mx-auto max-w-[1360px]">
          <Breadcrumbs items={[{ label: t(ui.nav.treatments), to: '/treatments' }, { label: t(fam.name), to: `/treatments/${fam.id}` }, { label: t(svc.name) }]} />
          <div className="mt-10 max-w-4xl">
            <Eyebrow>{t(fam.name)}</Eyebrow>
            <h1 className="display mt-6 text-[clamp(2.6rem,6.4vw,6rem)] text-iris">
              <SplitWords text={t(svc.name)} immediate delay={0.1} />
            </h1>
            <Reveal delay={0.3}>
              <p className="lede mt-6 max-w-2xl text-graphite/80">{t(svc.summary)}</p>
            </Reveal>
          </div>
        </div>
      </header>

      <div className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Summary aside */}
          <aside className="lg:order-2 lg:col-span-4">
            <Reveal delay={0.35} className="lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[30px] bg-iris text-porcelain on-dark">
                <div className="relative h-36 overflow-hidden">
                  <img src={fam.image} alt="" className="h-full w-full object-cover opacity-70" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-iris" />
                </div>
                <dl className="space-y-5 px-7 pb-7">
                  <div>
                    <dt className="eyebrow text-apricot">{t({ en: 'Cost basis', ar: 'أساس التكلفة' })}</dt>
                    <dd className="mt-2 text-lg font-semibold">{t(basisInfo[svc.basis].name)}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-apricot">{t({ en: 'Assessment', ar: 'التقييم' })}</dt>
                    <dd className="mt-2 text-porcelain/80">
                      {svc.basis === 'visit'
                        ? t({ en: 'Not required to request this visit.', ar: 'غير مطلوب لطلب هذه الزيارة.' })
                        : t({ en: 'Required before any estimate or treatment.', ar: 'مطلوب قبل أي تقدير أو علاج.' })}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-apricot">{t({ en: 'Related specialties', ar: 'التخصصات ذات الصلة' })}</dt>
                    <dd className="mt-2 text-porcelain/80">{svc.specialties.map((s) => t(specialties[s])).join(' · ')}</dd>
                  </div>
                </dl>
                <div className="space-y-3 border-t border-porcelain/12 p-7">
                  <ButtonLink to={`/appointment?service=${svc.id}`} variant="apricot" className="w-full">
                    {t({ en: 'Request this visit', ar: 'اطلب هذه الزيارة' })}
                  </ButtonLink>
                  <Link to="/appointment?service=general-consultation" lang={lang} className="block text-center text-sm text-porcelain/75 link-underline hover:text-porcelain">
                    {t({ en: 'Or start with a general consultation', ar: 'أو ابدأ باستشارة عامة' })}
                  </Link>
                </div>
              </div>
            </Reveal>
          </aside>

          {/* Content */}
          <article className="lg:order-1 lg:col-span-8">
            <Reveal>
              <p className="h-section text-[clamp(1.4rem,2.4vw,2.1rem)] font-medium text-iris">{t(svc.about)}</p>
            </Reveal>

            <section className="mt-20" aria-labelledby="discuss">
              <Eyebrow>{t({ en: 'What to discuss', ar: 'ما يجدر مناقشته' })}</Eyebrow>
              <h2 id="discuss" className="h-section mt-4 text-[clamp(1.8rem,3vw,2.6rem)] text-iris">
                {t({ en: 'Questions worth bringing.', ar: 'أسئلة تستحق أن تحملها معك.' })}
              </h2>
              <p className="mt-3 text-graphite/70">{t({ en: 'Tap to mark the ones you want to ask. Nothing is saved.', ar: 'اضغط لتحديد ما تودّ سؤاله. لا يُحفظ أي شيء.' })}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {tl(svc.discuss).map((q, i) => {
                  const on = marked.includes(i)
                  return (
                    <li key={i}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        onClick={() => toggle(i)}
                        className={`flex h-full w-full items-start gap-4 rounded-[22px] p-5 text-start transition-all duration-500 ${
                          on ? 'bg-iris text-porcelain' : 'bg-mist/50 text-iris hover:bg-mist'
                        }`}
                      >
                        <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all ${on ? 'border-apricot bg-apricot text-iris' : 'border-iris/30'}`}>
                          <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={{ duration: 0.3, ease: EASE }}>
                            <CheckIcon size={14} />
                          </motion.span>
                        </span>
                        <span className="font-medium">{q}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              {marked.length > 0 && (
                <p className="mt-4 text-sm text-muted" aria-live="polite">
                  {marked.length} {t({ en: 'marked — consider writing these down before your visit.', ar: 'محددة، فكّر في تدوينها قبل زيارتك.' })}
                </p>
              )}
            </section>

            <section className="mt-20" aria-labelledby="expect">
              <Eyebrow>{t({ en: 'What to expect', ar: 'ما تتوقعه' })}</Eyebrow>
              <h2 id="expect" className="h-section mt-4 text-[clamp(1.8rem,3vw,2.6rem)] text-iris">
                {t({ en: 'The shape of the visit.', ar: 'ملامح الزيارة.' })}
              </h2>
              <ol ref={timelineRef} className="relative mt-10 space-y-10 ps-12">
                <span aria-hidden="true" className="absolute bottom-2 start-[15px] top-2 w-px bg-iris/12" />
                <motion.span aria-hidden="true" style={reduce ? undefined : { scaleY: lineScale }} className="absolute bottom-2 start-[15px] top-2 w-px origin-top bg-apricot-deep" />
                {svc.expect.map((st, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <li className="relative">
                      <span className="absolute -start-12 top-0 grid h-8 w-8 place-items-center rounded-full bg-porcelain text-sm font-semibold text-iris ring-1 ring-iris/20">{i + 1}</span>
                      <h3 className="text-xl font-semibold text-iris">{t(st.title)}</h3>
                      <p className="mt-2 max-w-xl text-graphite/75">{t(st.text)}</p>
                    </li>
                  </Reveal>
                ))}
              </ol>
              <Notice className="mt-10">
                {t({
                  en: 'General information only. Your clinician will explain what applies to you after an assessment.',
                  ar: 'معلومات عامة فقط. سيشرح لك طبيبك ما ينطبق على حالتك بعد التقييم.',
                })}
              </Notice>
            </section>

            <section className="mt-20 rounded-[32px] bg-stone/70 p-8 md:p-10" aria-labelledby="cost">
              <Eyebrow>{t({ en: 'Cost guidance', ar: 'إرشادات التكلفة' })}</Eyebrow>
              <h2 id="cost" className="h-section mt-4 text-[clamp(1.6rem,2.6vw,2.2rem)] text-iris">{t(basisInfo[svc.basis].name)}</h2>
              <p className="mt-4 max-w-2xl text-graphite/80">{t(basisInfo[svc.basis].text)}</p>
              <p className="mt-3 max-w-2xl text-graphite/80">{t(svc.costNote)}</p>
              <p className="mt-5 text-sm text-muted">
                {t({ en: 'Fees are not published for this fictional clinic. No figures on this site are real.', ar: 'لا تُنشر رسوم لهذه العيادة الخيالية، ولا توجد أرقام حقيقية على هذا الموقع.' })}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                <TextLink to="/pricing">{t({ en: 'How pricing works', ar: 'كيف تُحدد الأسعار' })}</TextLink>
                <TextLink to="/insurance">{t(ui.nav.insurance)}</TextLink>
              </div>
            </section>

            <section className="mt-20" aria-labelledby="clinicians">
              <Eyebrow>{t({ en: 'Related clinicians', ar: 'أطباء ذوو صلة' })}</Eyebrow>
              <h2 id="clinicians" className="h-section mt-4 text-[clamp(1.6rem,2.6vw,2.2rem)] text-iris">
                {t({ en: 'Have a preference? Optional.', ar: 'لديك تفضيل؟ اختياري.' })}
              </h2>
              <ul className="mt-8 space-y-3">
                {docs.map((d) => (
                  <li key={d.id} className="flex flex-col gap-4 rounded-[24px] border border-iris/10 p-4 sm:flex-row sm:items-center">
                    <Link to={`/doctors/${d.id}`} lang={lang} className="group flex flex-1 items-center gap-4">
                      <div className="h-16 w-14 shrink-0 overflow-hidden rounded-t-[999px] rounded-b-[12px]">
                        <img src={d.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                      </div>
                      <div>
                        <p className="font-semibold text-iris link-underline">{t(d.name)}</p>
                        <p className="text-sm text-graphite/70">
                          {t(specialties[d.specialty])} · {d.languages.map((x) => t(languages[x])).join(', ')}
                        </p>
                      </div>
                    </Link>
                    <ButtonLink to={`/appointment?service=${svc.id}&doctor=${d.id}`} variant="secondary" size="sm" arrow={false}>
                      {t({ en: 'Request with', ar: 'اطلب مع' })} {t(d.first)}
                    </ButtonLink>
                  </li>
                ))}
              </ul>
            </section>

            {siblings.length > 0 && (
              <section className="mt-20" aria-labelledby="related">
                <h2 id="related" className="eyebrow text-iris/70">
                  {t({ en: 'Also in', ar: 'أيضاً في' })} {t(fam.name)}
                </h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {siblings.map((s) => (
                    <li key={s.id}>
                      <Link to={`/treatments/${fam.id}/${s.id}`} lang={lang} className="group flex h-full items-center justify-between gap-4 rounded-[22px] bg-mist/50 p-6 transition-colors hover:bg-mist">
                        <span>
                          <span className="block text-lg font-semibold text-iris">{t(s.name)}</span>
                          <span className="mt-1 block text-sm text-graphite/70">{t(s.summary)}</span>
                        </span>
                        <ArrowIcon size={18} className="shrink-0 text-iris transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        </div>
      </div>
      <CtaBand />
    </>
  )
}
