import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Link, setQuery, useRoute } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { getFamily, servicesOf } from '../data/care'
import { intents, whoOptions, type Who } from '../data/explore'
import { ArcLines, EASE } from '../components/motion'
import { Breadcrumbs, ButtonLink, CtaBand, Eyebrow, Notice, TextLink } from '../components/ui'
import { AlertIcon, ArrowIcon, CheckIcon } from '../components/Icons'
import { SplitWords, Reveal } from '../components/motion'

export default function FindCare() {
  const { t, lang } = useLang()
  const route = useRoute()
  useTitle(t(ui.nav.findCare))
  const who = (whoOptions.find((w) => w.id === route.query.get('who'))?.id ?? null) as Who | null
  const goal = intents.find((i) => i.id === route.query.get('goal')) ?? null
  const resultRef = useRef<HTMLDivElement>(null)

  let famIds = goal ? [...goal.families] : []
  if (goal && who === 'child' && !famIds.includes('pediatric') && goal.id !== 'cost') famIds = ['pediatric', ...famIds.filter((f) => f !== 'general')]
  if (goal && who === 'family' && goal.families.length && !famIds.includes('pediatric')) famIds = [...famIds, 'pediatric']
  const fams = famIds.map((id) => getFamily(id)!).filter(Boolean)

  useEffect(() => {
    if (goal && resultRef.current && window.innerWidth < 1024) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [goal?.id])

  return (
    <>
      <section className="px-3 pt-24 sm:px-5 md:pt-28">
        <div className="on-dark relative mx-auto max-w-[1440px] overflow-hidden rounded-[40px] bg-iris px-6 pb-14 pt-12 text-porcelain sm:px-10 md:pb-20 md:pt-16 lg:px-16">
          <ArcLines tone="dark" immediate delay={0.4} className="pointer-events-none absolute -end-24 -top-16 w-[680px] opacity-50" />
          <div className="relative">
            <Breadcrumbs tone="light" items={[{ label: t(ui.nav.findCare) }]} />
            <div className="mt-10 grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow tone="apricot">{t({ en: 'Goal-based explorer', ar: 'مستكشف حسب الهدف' })}</Eyebrow>
                <h1 className="display mt-6 text-[clamp(2.5rem,5.4vw,5rem)]">
                  <SplitWords text={t({ en: 'Start with what you want to explore.', ar: 'ابدأ بما تودّ استكشافه.' })} immediate delay={0.1} />
                </h1>
                <Reveal delay={0.3}>
                  <p className="lede mt-6 max-w-md text-porcelain/75">
                    {t({
                      en: 'Choose a goal and we will point you to relevant categories to read. This is a browsing aid — it does not assess symptoms, diagnose or recommend treatment.',
                      ar: 'اختر هدفاً وسنرشدك إلى الفئات المناسبة للقراءة. هذه أداة تصفح فقط، فهي لا تقيّم الأعراض ولا تشخّص ولا توصي بعلاج.',
                    })}
                  </p>
                  <Link to="/urgent" lang={lang} className="mt-8 inline-flex items-center gap-2 rounded-full bg-porcelain/10 px-4 py-2.5 text-sm font-semibold text-porcelain ring-1 ring-porcelain/15 hover:bg-porcelain/15">
                    <AlertIcon size={16} className="text-apricot" />
                    {t({ en: 'In pain or worried it cannot wait? Urgent care information', ar: 'تشعر بألم أو تخشى أن الأمر لا يحتمل الانتظار؟ معلومات الرعاية العاجلة' })}
                  </Link>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <fieldset>
                  <legend className="flex items-center gap-3 text-sm font-semibold text-apricot">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-porcelain/10">1</span>
                    {t({ en: 'Who is this for? (optional)', ar: 'لمن هذا؟ (اختياري)' })}
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-2" role="radiogroup">
                    {whoOptions.map((w) => {
                      const on = who === w.id
                      return (
                        <button
                          key={w.id}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => setQuery({ who: on ? null : w.id })}
                          className={`relative rounded-full px-5 py-3 font-semibold transition-colors ${on ? 'text-iris' : 'text-porcelain/80 ring-1 ring-porcelain/20 hover:text-porcelain hover:ring-porcelain/40'}`}
                        >
                          {on && <motion.span layoutId="who-pill" className="absolute inset-0 rounded-full bg-porcelain" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                          <span className="relative">{t(w.label)}</span>
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <fieldset className="mt-10">
                  <legend className="flex items-center gap-3 text-sm font-semibold text-apricot">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-porcelain/10">2</span>
                    {t({ en: 'What would you like to explore?', ar: 'ما الذي تودّ استكشافه؟' })}
                  </legend>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2" role="radiogroup">
                    {intents.map((it, i) => {
                      const on = goal?.id === it.id
                      return (
                        <motion.button
                          key={it.id}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, ease: EASE, delay: 0.3 + i * 0.04 }}
                          onClick={() => setQuery({ goal: on ? null : it.id })}
                          className={`group flex items-center justify-between gap-3 rounded-[20px] px-5 py-4 text-start font-semibold transition-all duration-500 ${
                            on ? 'bg-apricot text-iris-deep' : 'bg-porcelain/[0.06] text-porcelain ring-1 ring-porcelain/12 hover:bg-porcelain/12'
                          }`}
                        >
                          <span>{t(it.label)}</span>
                          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-all ${on ? 'bg-iris text-porcelain' : 'bg-porcelain/10 opacity-60 group-hover:opacity-100'}`}>
                            {on ? <CheckIcon size={14} /> : <ArrowIcon size={14} />}
                          </span>
                        </motion.button>
                      )
                    })}
                  </div>
                </fieldset>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={resultRef} className="scroll-mt-24 px-5 py-16 sm:px-8 md:py-24 lg:px-14" aria-live="polite">
        <div className="mx-auto max-w-[1360px]">
          <AnimatePresence mode="wait">
            {!goal ? (
              <motion.div
                key="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-start justify-between gap-6 rounded-[32px] border border-dashed border-iris/20 p-10 md:flex-row md:items-center"
              >
                <div>
                  <p className="text-2xl font-semibold text-iris">{t({ en: 'Your browsing suggestions will appear here.', ar: 'ستظهر اقتراحات التصفح هنا.' })}</p>
                  <p className="mt-2 text-graphite/70">{t({ en: 'Or skip exploring entirely:', ar: 'أو تجاوز الاستكشاف تماماً:' })}</p>
                </div>
                <ButtonLink to="/appointment?service=general-consultation">{t(ui.common.requestGeneral)}</ButtonLink>
              </motion.div>
            ) : (
              <motion.div key={goal.id + (who ?? '')} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6, ease: EASE }}>
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                  <div>
                    <Eyebrow>{t({ en: 'Places to start reading', ar: 'من أين تبدأ القراءة' })}</Eyebrow>
                    <h2 className="h-section mt-4 text-[clamp(1.9rem,3.4vw,3rem)] text-iris">{t(goal.label)}</h2>
                    <p className="mt-3 max-w-2xl text-graphite/75">{t(goal.note)}</p>
                  </div>
                  <button type="button" onClick={() => setQuery({ goal: null, who: null })} className="shrink-0 font-semibold text-iris link-underline">
                    {t({ en: 'Start over', ar: 'ابدأ من جديد' })}
                  </button>
                </div>

                {fams.length > 0 && (
                  <div className="mt-10 grid gap-5 lg:grid-cols-2">
                    {fams.map((f, i) => (
                      <motion.div key={f.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.1 + i * 0.1 }} className="overflow-hidden rounded-[30px] bg-stone/70">
                        <Link to={`/treatments/${f.id}`} lang={lang} className="group flex items-center gap-5 p-5">
                          <div className="h-24 w-20 shrink-0 overflow-hidden rounded-t-[999px] rounded-b-[14px]">
                            <img src={f.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-apricot-deep">{t({ en: 'Care family', ar: 'فئة الرعاية' })}</p>
                            <p className="mt-1 text-2xl font-semibold text-iris">{t(f.name)}</p>
                            <p className="mt-1 text-sm text-graphite/70">{t(f.short)}</p>
                          </div>
                          <ArrowIcon size={20} className="shrink-0 text-iris transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </Link>
                        <ul className="border-t border-iris/10 px-5 py-3">
                          {servicesOf(f.id).map((s) => (
                            <li key={s.id}>
                              <Link to={`/treatments/${f.id}/${s.id}`} lang={lang} className="flex items-center justify-between py-2.5 text-iris/85 hover:text-iris">
                                <span className="link-underline">{t(s.name)}</span>
                                <ArrowIcon size={14} className="opacity-50" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                )}

                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                  {goal.links.map((ln) => (
                    <TextLink key={ln.to} to={ln.to}>
                      {t(ln.label)}
                    </TextLink>
                  ))}
                  <TextLink to="/doctors">{t({ en: 'Browse clinicians (optional)', ar: 'تصفح الأطباء (اختياري)' })}</TextLink>
                </div>

                <Notice className="mt-10 max-w-3xl">
                  {t({
                    en: 'These are reading suggestions based on the goal you selected, not a recommendation. Only a licensed clinician can advise on what is right for you.',
                    ar: 'هذه اقتراحات للقراءة بناءً على الهدف الذي اخترته، وليست توصية. وحده الطبيب المرخّص يمكنه تقديم المشورة بشأن ما يناسبك.',
                  })}
                </Notice>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
