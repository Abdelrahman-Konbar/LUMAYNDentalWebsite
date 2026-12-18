import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { articles } from '../data/guides'
import { MaskImage, Reveal, SplitWords } from '../components/motion'
import { Breadcrumbs, Caption, CtaBand, Eyebrow } from '../components/ui'
import { ArrowIcon, ArrowUpRight } from '../components/Icons'
import consultImg from '../assets/img/consult.jpg'
import receptionImg from '../assets/img/reception.jpg'

export default function Guide() {
  const { t, lang } = useLang()
  useTitle(t(ui.nav.guide))
  const phases = [
    {
      label: t({ en: 'Before', ar: 'قبل' }),
      links: [
        { to: '/find-care', label: t(ui.nav.findCare) },
        { to: '/pricing', label: t(ui.nav.pricing) },
        { to: '/insurance', label: t(ui.nav.insurance) },
        { to: '/guide/aftercare/preparing-questions', label: t({ en: 'Preparing questions', ar: 'تحضير الأسئلة' }) },
      ],
    },
    {
      label: t({ en: 'During', ar: 'أثناء' }),
      links: [
        { to: '/guide/first-visit', label: t(ui.nav.firstVisit) },
        { to: '/doctors', label: t(ui.nav.doctors) },
      ],
    },
    {
      label: t({ en: 'After', ar: 'بعد' }),
      links: [
        { to: '/guide/aftercare/understanding-instructions', label: t({ en: 'Understanding instructions', ar: 'فهم التعليمات' }) },
        { to: '/guide/aftercare/follow-up-planning', label: t({ en: 'Follow-up planning', ar: 'التخطيط للمتابعة' }) },
        { to: '/guide/aftercare', label: t(ui.nav.aftercare) },
      ],
    },
  ]
  return (
    <>
      <header className="px-5 pt-32 sm:px-8 md:pt-40 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <Breadcrumbs items={[{ label: t(ui.nav.guide) }]} />
          <div className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h1 className="display max-w-4xl text-[clamp(2.8rem,7vw,6.6rem)] text-iris">
              <SplitWords text={t({ en: 'The patient guide.', ar: 'دليل المريض.' })} immediate delay={0.1} />
            </h1>
            <Reveal delay={0.3} className="max-w-sm">
              <p className="lede text-graphite/80">
                {t({ en: 'Calm, practical reading for every stage — before, during and after a visit.', ar: 'قراءة هادئة وعملية لكل مرحلة: قبل الزيارة وأثناءها وبعدها.' })}
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      <section className="px-5 py-16 sm:px-8 md:py-20 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-6 lg:grid-cols-12">
          <Link to="/guide/first-visit" lang={lang} className="group relative block overflow-hidden rounded-[36px] lg:col-span-7 lg:row-span-3">
            <MaskImage src={consultImg} alt={t({ en: 'Concept image: a clinician in conversation with a patient', ar: 'صورة تصورية: طبيبة تتحدث مع مريضة' })} immediate delay={0.2} className="aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[620px]" imgClassName="transition-transform duration-[1.6s] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-iris-deep/85 via-iris-deep/20 to-transparent" />
            <Caption tone="light" className="absolute end-6 top-6">{t(ui.common.concept)}</Caption>
            <div className="absolute inset-x-0 bottom-0 p-8 text-porcelain md:p-12">
              <p className="eyebrow text-apricot">{t({ en: 'Featured', ar: 'مميز' })}</p>
              <h2 className="h-section mt-4 max-w-lg text-[clamp(2rem,3.6vw,3.2rem)]">{t(ui.nav.firstVisit)}</h2>
              <p className="mt-3 max-w-md text-porcelain/80">{t({ en: 'What happens, what you can ask for, and how to feel more at ease.', ar: 'ما يحدث، وما يمكنك طلبه، وكيف تشعر براحة أكبر.' })}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                {t(ui.common.readMore)} <ArrowIcon size={18} className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </div>
          </Link>
          {articles.map((a, i) => (
            <Reveal key={a.id} delay={0.15 + i * 0.08} className="lg:col-span-5">
              <Link to={`/guide/aftercare/${a.id}`} lang={lang} className={`group flex h-full flex-col rounded-[32px] p-8 transition-colors duration-500 ${i === 0 ? 'bg-mist/70 hover:bg-mist' : 'bg-stone hover:bg-[#e8dfd2]'}`}>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-apricot-deep">{t(ui.nav.aftercare)} · {a.index}</p>
                  <ArrowUpRight size={20} className="text-iris transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </div>
                <h2 className="h-section mt-10 text-[clamp(1.5rem,2.2vw,2rem)] text-iris">{t(a.title)}</h2>
                <p className="mt-3 text-graphite/75">{t(a.dek)}</p>
                <p className="mt-auto pt-6 text-sm text-muted">{t(a.read)}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1360px] overflow-hidden rounded-[36px] bg-iris text-porcelain on-dark">
          <div className="grid lg:grid-cols-12">
            <div className="relative hidden lg:col-span-4 lg:block">
              <img src={receptionImg} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-iris rtl:bg-gradient-to-l" />
            </div>
            <div className="p-8 md:p-14 lg:col-span-8">
              <Eyebrow tone="apricot">{t({ en: 'Your visit, in three chapters', ar: 'زيارتك في ثلاثة فصول' })}</Eyebrow>
              <div className="mt-10 grid gap-10 sm:grid-cols-3">
                {phases.map((p, i) => (
                  <Reveal key={p.label} delay={i * 0.1}>
                    <p className="h-section text-3xl">{p.label}</p>
                    <span aria-hidden="true" className="mt-4 block h-px w-12 bg-apricot" />
                    <ul className="mt-5 space-y-3">
                      {p.links.map((ln) => (
                        <li key={ln.to}>
                          <Link to={ln.to} lang={lang} className="link-underline text-porcelain/80 hover:text-porcelain">
                            {ln.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
