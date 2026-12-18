import { useMemo } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Link, setQuery, useRoute } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { basisInfo, families, services } from '../data/care'
import { EASE, Reveal } from '../components/motion'
import { ButtonLink, CtaBand, PageIntro, TextLink, btnClass } from '../components/ui'
import { ArrowIcon, CloseIcon, SearchIcon } from '../components/Icons'

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F]/g, '')

export default function Treatments() {
  const { t, lang } = useLang()
  const route = useRoute()
  useTitle(t(ui.nav.treatments))
  const q = route.query.get('q') ?? ''
  const fam = route.query.get('family') ?? ''
  const activeFamily = families.some((f) => f.id === fam) ? fam : ''

  const results = useMemo(() => {
    const nq = norm(q.trim())
    return services.filter((s) => {
      if (activeFamily && s.family !== activeFamily) return false
      if (!nq) return true
      const f = families.find((x) => x.id === s.family)!
      const hay = norm([s.name.en, s.name.ar, s.summary.en, s.summary.ar, s.keywords, f.name.en, f.name.ar].join(' '))
      return hay.includes(nq)
    })
  }, [q, activeFamily])

  const grouped = families.map((f) => ({ f, items: results.filter((s) => s.family === f.id) })).filter((g) => g.items.length)
  const filtering = !!q || !!activeFamily

  return (
    <>
      <PageIntro
        crumbs={[{ label: t(ui.nav.treatments) }]}
        eyebrow={t({ en: 'Treatments catalogue', ar: 'دليل العلاجات' })}
        title={t({ en: 'Every option, clearly explained.', ar: 'كل خيار، بشرح واضح.' })}
        lede={t({
          en: 'Eighteen example services across six families. Search by name or browse — each page explains what to discuss, what to expect and how cost is estimated.',
          ar: 'ثماني عشرة خدمة نموذجية ضمن ست فئات. ابحث بالاسم أو تصفح، فكل صفحة تشرح ما يجدر مناقشته وما تتوقعه وكيف تُقدّر التكلفة.',
        })}
      />

      <section className="sticky top-[84px] z-30 px-5 sm:px-8 lg:px-14" aria-label={t({ en: 'Search and filter', ar: 'البحث والتصفية' })}>
        <div className="mx-auto max-w-[1360px] rounded-[26px] bg-porcelain/90 p-3 shadow-[0_18px_50px_-30px_rgba(53,44,70,0.5)] ring-1 ring-iris/10 backdrop-blur-xl">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative flex flex-1 items-center">
              <span className="sr-only">{t({ en: 'Search treatments', ar: 'ابحث في العلاجات' })}</span>
              <SearchIcon size={20} className="pointer-events-none absolute start-4 text-iris/60" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQuery({ q: e.target.value })}
                placeholder={t({ en: 'Search, e.g. whitening, aligners, child…', ar: 'ابحث، مثلاً: تبييض، تقويم شفاف، أطفال…' })}
                className="h-13 w-full rounded-full bg-mist/50 py-3.5 pe-12 ps-12 text-[1rem] text-iris placeholder:text-iris/45 focus:bg-mist/80 focus:outline-none focus-visible:outline-2 focus-visible:outline-iris"
              />
              {q && (
                <button type="button" onClick={() => setQuery({ q: null })} aria-label={t(ui.common.clear)} className="absolute end-3 grid h-8 w-8 place-items-center rounded-full text-iris hover:bg-porcelain">
                  <CloseIcon size={16} />
                </button>
              )}
            </label>
            <div className="scrollbar-none -mx-1 flex gap-1.5 overflow-x-auto px-1" role="group" aria-label={t({ en: 'Filter by family', ar: 'التصفية حسب الفئة' })}>
              {[{ id: '', name: ui.common.all }, ...families].map((f) => {
                const on = activeFamily === f.id
                return (
                  <button
                    key={f.id || 'all'}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setQuery({ family: f.id || null })}
                    className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${on ? 'text-porcelain' : 'text-iris/75 hover:text-iris'}`}
                  >
                    {on && <motion.span layoutId="fam-pill" className="absolute inset-0 rounded-full bg-iris" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                    <span className="relative whitespace-nowrap">{t(f.name)}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-28 pt-12 sm:px-8 lg:px-14" aria-live="polite">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-4 text-sm text-muted">
            <p>
              {results.length} {t({ en: results.length === 1 ? 'service' : 'services', ar: 'خدمة' })}
              {filtering && ` · ${grouped.length} ${t({ en: grouped.length === 1 ? 'family' : 'families', ar: 'فئة' })}`}
            </p>
            {filtering && (
              <button type="button" onClick={() => setQuery({ q: null, family: null })} className="font-semibold text-iris link-underline">
                {t({ en: 'Reset search and filters', ar: 'إعادة ضبط البحث والتصفية' })}
              </button>
            )}
          </div>

          <AnimatePresence mode="popLayout">
            {grouped.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mt-10 rounded-[32px] bg-mist/60 px-8 py-16 text-center"
              >
                <p className="h-section text-3xl text-iris">{t({ en: 'Nothing matches that yet.', ar: 'لا توجد نتائج مطابقة.' })}</p>
                <p className="mx-auto mt-4 max-w-md text-graphite/75">
                  {t({
                    en: 'Try a simpler word, browse all families, or start with a general consultation — no treatment choice needed.',
                    ar: 'جرّب كلمة أبسط، أو تصفح كل الفئات، أو ابدأ باستشارة عامة دون الحاجة لاختيار علاج.',
                  })}
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={() => setQuery({ q: null, family: null })} className={btnClass('primary')}>
                    {t({ en: 'Show all treatments', ar: 'عرض جميع العلاجات' })}
                  </button>
                  <ButtonLink to="/appointment?service=general-consultation" variant="secondary" arrow={false}>
                    {t(ui.common.requestGeneral)}
                  </ButtonLink>
                </div>
              </motion.div>
            ) : (
              grouped.map(({ f, items }, gi) => (
                <motion.article
                  layout
                  key={f.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="grid gap-8 border-t border-iris/12 py-12 md:py-16 lg:grid-cols-12 lg:gap-12"
                >
                  <div className={`lg:col-span-5 ${gi % 2 === 1 ? 'lg:order-2 lg:col-start-8' : ''}`}>
                    <div className="flex items-start gap-6 lg:sticky lg:top-48">
                      <Link to={`/treatments/${f.id}`} lang={lang} className="group block w-28 shrink-0 sm:w-36" tabIndex={-1} aria-hidden="true">
                        <div className="aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[18px]">
                          <img src={f.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                        </div>
                      </Link>
                      <div>
                        <p className="text-sm font-semibold text-apricot-deep">{f.index}</p>
                        <h2 className="h-section mt-2 text-[clamp(1.8rem,3vw,2.6rem)] text-iris">{t(f.name)}</h2>
                        <p className="mt-3 text-graphite/70">{t(f.short)}</p>
                        <TextLink to={`/treatments/${f.id}`} className="mt-5 text-sm">
                          {t({ en: 'Family overview', ar: 'نظرة عامة على الفئة' })}
                        </TextLink>
                      </div>
                    </div>
                  </div>
                  <ul className={`lg:col-span-7 ${gi % 2 === 1 ? 'lg:order-1 lg:col-start-1' : ''}`}>
                    <AnimatePresence mode="popLayout">
                      {items.map((s) => (
                        <motion.li
                          layout
                          key={s.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.5, ease: EASE }}
                        >
                          <Link
                            to={`/treatments/${f.id}/${s.id}`}
                            lang={lang}
                            className="group relative flex items-center gap-6 overflow-hidden rounded-[22px] px-5 py-6 transition-colors duration-500 hover:bg-mist/55 sm:px-7"
                          >
                            <div className="flex-1">
                              <h3 className="text-xl font-semibold text-iris sm:text-2xl">{t(s.name)}</h3>
                              <p className="mt-1.5 text-graphite/70">{t(s.summary)}</p>
                              <p className="mt-3 text-xs font-semibold text-iris/60">
                                {t({ en: 'Cost basis', ar: 'أساس التكلفة' })}: {t(basisInfo[s.basis].name)}
                              </p>
                            </div>
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-porcelain text-iris ring-1 ring-iris/10 transition-all duration-500 group-hover:bg-iris group-hover:text-porcelain">
                              <ArrowIcon size={17} />
                            </span>
                          </Link>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </motion.article>
              ))
            )}
          </AnimatePresence>

          <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-stone/70 p-8 md:flex-row md:items-center">
            <p className="max-w-xl text-lg text-iris">
              {t({ en: 'Prefer to describe what you want to learn about instead?', ar: 'تفضّل أن تصف ما تودّ معرفته بدلاً من ذلك؟' })}
            </p>
            <ButtonLink to="/find-care" variant="secondary">
              {t({ en: 'Try Find care', ar: 'جرّب «اعثر على رعايتك»' })}
            </ButtonLink>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
