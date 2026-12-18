import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Link, setQuery, useRoute } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { specialties, type SpecialtyId } from '../data/care'
import { doctors, languages, type LanguageId } from '../data/doctors'
import { EASE } from '../components/motion'
import { ButtonLink, CtaBand, PageIntro, btnClass } from '../components/ui'
import { ArrowUpRight } from '../components/Icons'

export default function Doctors() {
  const { t, lang } = useLang()
  const route = useRoute()
  useTitle(t(ui.nav.doctors))
  const sp = route.query.get('specialty') as SpecialtyId | null
  const lg = route.query.get('language') as LanguageId | null
  const spOk = sp && sp in specialties ? sp : null
  const lgOk = lg && lg in languages ? lg : null
  const list = doctors.filter((d) => (!spOk || d.specialty === spOk) && (!lgOk || d.languages.includes(lgOk)))
  const filtering = !!spOk || !!lgOk

  return (
    <>
      <PageIntro
        crumbs={[{ label: t(ui.nav.doctors) }]}
        eyebrow={t({ en: 'Clinician directory', ar: 'دليل الأطباء' })}
        title={t({ en: 'Meet the people behind the care.', ar: 'تعرّف على من يقدمون رعايتك.' })}
        lede={t({
          en: 'Filter by specialty or language if it matters to you. Every profile here is a fictional example created for this concept — and choosing a doctor is always optional.',
          ar: 'صفِّ حسب التخصص أو اللغة إن كان ذلك يهمك. جميع الملفات هنا أمثلة خيالية أُعدّت لهذا التصور، واختيار الطبيب اختياري دائماً.',
        })}
        aside={
          <div className="rounded-[28px] bg-mist/70 p-7">
            <p className="font-semibold text-iris">{t({ en: 'No preference?', ar: 'ليس لديك تفضيل؟' })}</p>
            <p className="mt-2 text-graphite/75">{t({ en: 'Request a general consultation and the clinic would match you.', ar: 'اطلب استشارة عامة وستتولى العيادة ترتيب الطبيب المناسب.' })}</p>
            <ButtonLink to="/appointment?service=general-consultation" size="sm" className="mt-5">
              {t(ui.common.requestGeneral)}
            </ButtonLink>
          </div>
        }
      />

      <section className="px-5 sm:px-8 lg:px-14" aria-label={t({ en: 'Filters', ar: 'عوامل التصفية' })}>
        <div className="mx-auto grid max-w-[1360px] gap-6 border-y border-iris/12 py-7 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p id="f-sp" className="eyebrow text-iris/60">{t(ui.common.specialty)}</p>
            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-labelledby="f-sp">
              {[null, ...(Object.keys(specialties) as SpecialtyId[])].map((k) => {
                const on = spOk === k
                return (
                  <button
                    key={k ?? 'all'}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setQuery({ specialty: k })}
                    className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${on ? 'text-porcelain' : 'bg-mist/40 text-iris/80 hover:text-iris'}`}
                  >
                    {on && <motion.span layoutId="sp-pill" className="absolute inset-0 rounded-full bg-iris" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                    <span className="relative">{k ? t(specialties[k]) : t(ui.common.all)}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <div className="lg:col-span-4">
            <p id="f-lg" className="eyebrow text-iris/60">{t(ui.common.languages)}</p>
            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-labelledby="f-lg">
              {[null, ...(Object.keys(languages) as LanguageId[])].map((k) => {
                const on = lgOk === k
                return (
                  <button
                    key={k ?? 'any'}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setQuery({ language: k })}
                    className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${on ? 'text-iris-deep' : 'bg-mist/40 text-iris/80 hover:text-iris'}`}
                  >
                    {on && <motion.span layoutId="lg-pill" className="absolute inset-0 rounded-full bg-apricot" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                    <span className="relative">{k ? t(languages[k]) : t(ui.common.any)}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-28 pt-10 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex min-h-10 items-center justify-between text-sm text-muted" aria-live="polite">
            <p>
              {list.length} {t({ en: list.length === 1 ? 'clinician' : 'clinicians', ar: 'طبيب' })}
            </p>
            {filtering && (
              <button type="button" onClick={() => setQuery({ specialty: null, language: null })} className="font-semibold text-iris link-underline">
                {t({ en: 'Reset filters', ar: 'إعادة ضبط التصفية' })}
              </button>
            )}
          </div>

          {list.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 rounded-[32px] bg-mist/60 px-8 py-16 text-center">
              <p className="h-section text-3xl text-iris">{t({ en: 'No example profile matches both filters.', ar: 'لا يوجد ملف نموذجي يطابق عاملي التصفية معاً.' })}</p>
              <p className="mx-auto mt-3 max-w-md text-graphite/75">
                {t({ en: 'Try a different combination, or skip choosing — a general consultation works without a doctor.', ar: 'جرّب تركيبة أخرى، أو تجاوز الاختيار، فالاستشارة العامة لا تتطلب طبيباً.' })}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={() => setQuery({ specialty: null, language: null })} className={btnClass('primary')}>
                  {t({ en: 'Show all clinicians', ar: 'عرض جميع الأطباء' })}
                </button>
                <ButtonLink to="/appointment?service=general-consultation" variant="secondary" arrow={false}>
                  {t(ui.common.requestGeneral)}
                </ButtonLink>
              </div>
            </motion.div>
          ) : (
            <motion.ul layout className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((d, i) => (
                  <motion.li
                    layout
                    key={d.id}
                    initial={{ opacity: 0, y: 40, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
                    className={!filtering && i % 3 === 1 ? 'lg:translate-y-16' : ''}
                  >
                    <Link to={`/doctors/${d.id}`} lang={lang} className="group block">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[30px] bg-mist">
                        <img src={d.image} alt={t(d.name)} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-[1.06]" />
                        <div className="absolute inset-x-4 bottom-4 flex translate-y-2 items-center justify-between rounded-full bg-porcelain/90 py-2 pe-2 ps-5 opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                          <span className="text-sm font-semibold text-iris">{t({ en: 'View profile', ar: 'عرض الملف' })}</span>
                          <span className="grid h-9 w-9 place-items-center rounded-full bg-iris text-porcelain">
                            <ArrowUpRight size={16} />
                          </span>
                        </div>
                      </div>
                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xl font-semibold text-iris">{t(d.name)}</p>
                          <p className="mt-1 text-graphite/70">{t(specialties[d.specialty])}</p>
                        </div>
                        <p className="mt-1 shrink-0 text-xs font-semibold text-muted">{t({ en: 'Fictional', ar: 'خيالي' })}</p>
                      </div>
                      <p className="mt-2 text-sm text-apricot-deep">{d.languages.map((x) => t(languages[x])).join(' · ')}</p>
                    </Link>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </section>
      <div className="h-10 lg:h-16" />
      <CtaBand />
    </>
  )
}
