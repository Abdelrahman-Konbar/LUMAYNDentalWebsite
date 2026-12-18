import { motion, useScroll, useSpring } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { articles, getArticle } from '../data/guides'
import { Reveal, SplitWords } from '../components/motion'
import { Breadcrumbs, CtaBand, Eyebrow, Notice } from '../components/ui'
import { ArrowIcon } from '../components/Icons'
import NotFound from './NotFound'

export default function Article({ articleId }: { articleId: string }) {
  const a = getArticle(articleId)
  const { t, tl, lang } = useLang()
  useTitle(a ? t(a.title) : '')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  if (!a) return <NotFound />
  const idx = articles.findIndex((x) => x.id === a.id)
  const next = articles[(idx + 1) % articles.length]

  return (
    <>
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-apricot-deep rtl:origin-right" />
      <header className="px-5 pb-10 pt-32 sm:px-8 md:pt-40 lg:px-14">
        <div className="mx-auto max-w-[920px]">
          <Breadcrumbs items={[{ label: t(ui.nav.guide), to: '/guide' }, { label: t(ui.nav.aftercare), to: '/guide/aftercare' }, { label: t(a.title) }]} />
          <Eyebrow className="mt-10">
            {t(ui.nav.aftercare)} · {a.index} · {t(a.read)}
          </Eyebrow>
          <h1 className="display mt-6 text-[clamp(2.4rem,5.4vw,4.8rem)] text-iris">
            <SplitWords text={t(a.title)} immediate delay={0.1} />
          </h1>
          <Reveal delay={0.3}>
            <p className="lede mt-6 text-graphite/80">{t(a.dek)}</p>
          </Reveal>
        </div>
      </header>

      <article className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[920px]">
          <Notice className="mb-14">
            {t({
              en: 'General education only. If anything here differs from what your clinician told you, follow your clinician.',
              ar: 'محتوى تثقيفي عام فقط. إذا اختلف أي شيء هنا عمّا أخبرك به طبيبك، فاتبع تعليمات طبيبك.',
            })}
          </Notice>
          <div className="space-y-14">
            {a.sections.map((s, i) => (
              <Reveal key={i}>
                <section>
                  <h2 className="h-section text-[clamp(1.6rem,2.6vw,2.2rem)] text-iris">{t(s.heading)}</h2>
                  <p className="mt-4 text-[1.08rem] leading-relaxed text-graphite/85">{t(s.body)}</p>
                  {s.points && (
                    <ul className="mt-6 space-y-3 rounded-[24px] bg-mist/50 p-6 md:p-8">
                      {tl(s.points).map((p) => (
                        <li key={p} className="flex items-start gap-3 text-iris">
                          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-apricot-deep" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </Reveal>
            ))}
          </div>

          <Link to={`/guide/aftercare/${next.id}`} lang={lang} className="group mt-20 flex items-center justify-between gap-6 rounded-[28px] bg-stone/70 p-8 transition-colors hover:bg-stone">
            <span>
              <span className="eyebrow block text-iris/60">{t({ en: 'Next article', ar: 'المقالة التالية' })}</span>
              <span className="h-section mt-3 block text-2xl text-iris">{t(next.title)}</span>
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-iris text-porcelain transition-transform group-hover:scale-110">
              <ArrowIcon size={18} />
            </span>
          </Link>
        </div>
      </article>
      <CtaBand />
    </>
  )
}
