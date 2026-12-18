import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { getService, specialties, getFamily } from '../data/care'
import { doctors, getDoctor, languages } from '../data/doctors'
import { ArcSculpture, MaskImage, Reveal, SplitWords } from '../components/motion'
import { Breadcrumbs, ButtonLink, Caption, CtaBand, Eyebrow, Notice } from '../components/ui'
import { ArrowIcon } from '../components/Icons'
import NotFound from './NotFound'

export default function DoctorProfile({ doctorId }: { doctorId: string }) {
  const d = getDoctor(doctorId)
  const { t, tl, lang } = useLang()
  useTitle(d ? t(d.name) : '')
  if (!d) return <NotFound />
  const others = doctors.filter((x) => x.id !== d.id).slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 md:pt-40 lg:px-14">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[70%] bg-gradient-to-b from-mist/70 to-transparent" />
        <div className="mx-auto max-w-[1360px]">
          <Breadcrumbs items={[{ label: t(ui.nav.doctors), to: '/doctors' }, { label: t(d.name) }]} />
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="relative order-2 lg:order-1 lg:col-span-5">
              <MaskImage
                key={d.id}
                src={d.image}
                alt={`${t(ui.common.fictional)}: ${t(d.name)}`}
                immediate
                delay={0.2}
                className="aspect-[4/5] rounded-t-[999px] rounded-b-[36px] shadow-[0_40px_80px_-40px_rgba(53,44,70,0.55)]"
              />
              <Caption className="absolute bottom-5 start-5">{t(ui.common.fictional)}</Caption>
              <ArcSculpture className="absolute -bottom-12 end-[-12%] h-36 w-52" />
            </div>
            <div className="order-1 lg:order-2 lg:col-span-7 lg:ps-8">
              <Eyebrow>{t(specialties[d.specialty])}</Eyebrow>
              <h1 className="display mt-6 text-[clamp(2.6rem,6vw,5.6rem)] text-iris">
                <SplitWords text={t(d.name)} immediate delay={0.1} />
              </h1>
              <Reveal delay={0.3}>
                <p className="mt-6 text-[clamp(1.3rem,2vw,1.7rem)] font-medium leading-snug text-iris-soft">{t(d.tagline)}</p>
                <p className="lede mt-6 max-w-xl text-graphite/80">{t(d.bio)}</p>
                <dl className="mt-10 grid max-w-xl gap-6 sm:grid-cols-2">
                  <div className="border-t border-iris/15 pt-4">
                    <dt className="eyebrow text-iris/60">{t(ui.common.languages)}</dt>
                    <dd className="mt-2 font-semibold text-iris">{d.languages.map((x) => t(languages[x])).join(' · ')}</dd>
                  </div>
                  <div className="border-t border-iris/15 pt-4">
                    <dt className="eyebrow text-iris/60">{t(ui.common.specialty)}</dt>
                    <dd className="mt-2 font-semibold text-iris">{t(specialties[d.specialty])}</dd>
                  </div>
                </dl>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <ButtonLink to={`/appointment?doctor=${d.id}`} size="lg">
                    {t({ en: 'Request with', ar: 'اطلب موعداً مع' })} {t(d.first)}
                  </ButtonLink>
                  <Link to="/appointment?service=general-consultation" lang={lang} className="font-semibold text-iris link-underline">
                    {t({ en: 'Or request without a doctor preference', ar: 'أو اطلب دون تفضيل طبيب' })}
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <blockquote className="h-section text-[clamp(1.7rem,3vw,2.7rem)] text-iris">{t(d.approach)}</blockquote>
            <p className="mt-5 text-sm text-muted">{t({ en: 'Illustrative quote written for this fictional profile.', ar: 'اقتباس توضيحي كُتب لهذا الملف الخيالي.' })}</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <h2 className="eyebrow text-iris/60">{t({ en: 'Focus areas', ar: 'مجالات التركيز' })}</h2>
            <ul className="mt-5 space-y-3">
              {tl(d.focus).map((f) => (
                <li key={f} className="flex items-center gap-4 border-b border-iris/10 pb-3 text-lg text-iris">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-apricot" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-stone/60 px-5 py-20 sm:px-8 md:py-28 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <h2 className="h-section text-[clamp(1.8rem,3vw,2.6rem)] text-iris">{t({ en: 'Related services', ar: 'الخدمات ذات الصلة' })}</h2>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {d.services.map((sid, i) => {
              const s = getService(sid)!
              const f = getFamily(s.family)!
              return (
                <Reveal key={sid} delay={i * 0.05}>
                  <li className="flex h-full flex-col rounded-[26px] bg-porcelain p-6">
                    <p className="text-xs font-semibold text-apricot-deep">{t(f.name)}</p>
                    <Link to={`/treatments/${f.id}/${s.id}`} lang={lang} className="mt-2 text-xl font-semibold text-iris link-underline">
                      {t(s.name)}
                    </Link>
                    <p className="mt-2 flex-1 text-sm text-graphite/70">{t(s.summary)}</p>
                    <Link to={`/appointment?service=${s.id}&doctor=${d.id}`} lang={lang} className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-iris">
                      {t({ en: 'Request this with', ar: 'اطلب هذه الخدمة مع' })} {t(d.first)}
                      <ArrowIcon size={14} className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </Link>
                  </li>
                </Reveal>
              )
            })}
          </ul>
          <Notice tone="stone" className="mt-8 max-w-3xl bg-porcelain">
            {t({
              en: 'A doctor preference is a preference, not a confirmed appointment. In a real clinic, availability would be confirmed directly with you.',
              ar: 'تفضيل الطبيب مجرد تفضيل وليس موعداً مؤكداً. في العيادة الحقيقية، يُؤكد التوافر معك مباشرة.',
            })}
          </Notice>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex items-end justify-between">
            <h2 className="eyebrow text-iris/60">{t({ en: 'Other clinicians', ar: 'أطباء آخرون' })}</h2>
            <Link to="/doctors" lang={lang} className="text-sm font-semibold text-iris link-underline">
              {t(ui.common.viewAll)}
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.id}>
                <Link to={`/doctors/${o.id}`} lang={lang} className="group flex items-center gap-4 rounded-[24px] p-3 transition-colors hover:bg-mist/50">
                  <div className="h-20 w-16 shrink-0 overflow-hidden rounded-t-[999px] rounded-b-[12px]">
                    <img src={o.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </div>
                  <div>
                    <p className="font-semibold text-iris">{t(o.name)}</p>
                    <p className="text-sm text-graphite/70">{t(specialties[o.specialty])}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
