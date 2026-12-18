import { useState } from 'react'
import { motion } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { basisInfo, families, servicesOf, type CostBasis } from '../data/care'
import { Reveal } from '../components/motion'
import { CtaBand, Notice, PageIntro, TextLink } from '../components/ui'
import { CheckIcon } from '../components/Icons'

export default function Pricing() {
  const { t, lang } = useLang()
  useTitle(t(ui.nav.pricing))
  const [basis, setBasis] = useState<CostBasis | 'all'>('all')
  const order: CostBasis[] = ['visit', 'assessment', 'plan']

  return (
    <>
      <PageIntro
        crumbs={[{ label: t(ui.nav.pricing) }]}
        eyebrow={t({ en: 'Pricing', ar: 'الأسعار' })}
        title={t({ en: 'How cost is worked out, before it matters.', ar: 'كيف تُحدد التكلفة، قبل أن تصبح مهمة.' })}
        lede={t({
          en: 'Dental fees depend on what a clinician finds and what you decide. Here is the logic behind every service — so the conversation about cost is never a surprise.',
          ar: 'تعتمد رسوم الأسنان على ما يجده الطبيب وما تقرره أنت. إليك المنطق وراء كل خدمة، كي لا يكون الحديث عن التكلفة مفاجأة أبداً.',
        })}
        aside={
          <Notice tone="stone">
            {t({
              en: 'LUMAYN is fictional, so no fees are published. Any figures you see elsewhere are not LUMAYN prices.',
              ar: 'لوماين عيادة خيالية، لذا لا تُنشر أي رسوم. أي أرقام تراها في مكان آخر ليست أسعار لوماين.',
            })}
          </Notice>
        }
      />

      {/* Three bases */}
      <section className="px-5 pb-20 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-4 md:grid-cols-3">
          {order.map((k, i) => (
            <Reveal key={k} delay={i * 0.08}>
              <div className={`relative h-full overflow-hidden rounded-[30px] p-8 ${i === 0 ? 'bg-mist/70' : i === 1 ? 'bg-stone' : 'on-dark bg-iris text-porcelain'}`}>
                <svg aria-hidden="true" viewBox="0 0 120 60" className={`w-24 ${i === 2 ? 'text-apricot' : 'text-iris/40'}`}>
                  <path d={i === 0 ? 'M5 50 C 30 10, 90 10, 115 50' : i === 1 ? 'M5 30 C 30 60, 60 60, 75 30 M70 35 C 85 5, 105 5, 115 35' : 'M5 45 C 25 15, 45 15, 60 35 C 75 55, 95 55, 115 25'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <h2 className="h-section mt-6 text-2xl">{t(basisInfo[k].name)}</h2>
                <p className={`mt-3 leading-relaxed ${i === 2 ? 'text-porcelain/75' : 'text-graphite/75'}`}>{t(basisInfo[k].text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Table */}
      <section className="px-5 pb-24 sm:px-8 lg:px-14" aria-labelledby="by-service">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="by-service" className="h-section text-[clamp(1.8rem,3vw,2.6rem)] text-iris">
              {t({ en: 'Price basis by service', ar: 'أساس التسعير لكل خدمة' })}
            </h2>
            <div className="flex flex-wrap gap-1.5 rounded-full bg-mist/50 p-1.5" role="group" aria-label={t({ en: 'Filter by cost basis', ar: 'التصفية حسب أساس التكلفة' })}>
              {(['all', ...order] as const).map((k) => {
                const on = basis === k
                return (
                  <button key={k} type="button" aria-pressed={on} onClick={() => setBasis(k)} className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${on ? 'text-porcelain' : 'text-iris/75 hover:text-iris'}`}>
                    {on && <motion.span layoutId="basis-pill" className="absolute inset-0 rounded-full bg-iris" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
                    <span className="relative">{k === 'all' ? t(ui.common.all) : t(basisInfo[k].name)}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-[28px] ring-1 ring-iris/10">
            <table className="w-full text-start">
              <caption className="sr-only">{t({ en: 'Cost basis and assessment requirement per service', ar: 'أساس التكلفة ومتطلبات التقييم لكل خدمة' })}</caption>
              <thead className="hidden bg-iris text-porcelain md:table-header-group">
                <tr>
                  <th scope="col" className="px-6 py-4 text-start text-sm font-semibold">{t({ en: 'Service', ar: 'الخدمة' })}</th>
                  <th scope="col" className="px-6 py-4 text-start text-sm font-semibold">{t({ en: 'Cost basis', ar: 'أساس التكلفة' })}</th>
                  <th scope="col" className="px-6 py-4 text-start text-sm font-semibold">{t({ en: 'Assessment first', ar: 'تقييم مسبق' })}</th>
                  <th scope="col" className="px-6 py-4 text-start text-sm font-semibold">{t({ en: 'What shapes the estimate', ar: 'ما يحدد التقدير' })}</th>
                </tr>
              </thead>
              {families.map((f) => {
                const rows = servicesOf(f.id).filter((s) => basis === 'all' || s.basis === basis)
                if (!rows.length) return null
                return (
                  <tbody key={f.id} className="divide-y divide-iris/8">
                    <tr className="bg-mist/40">
                      <th colSpan={4} scope="colgroup" className="px-6 py-3 text-start text-xs font-bold text-iris/70">
                        <Link to={`/treatments/${f.id}`} lang={lang} className="link-underline">
                          {t(f.name)}
                        </Link>
                      </th>
                    </tr>
                    {rows.map((s) => (
                      <tr key={s.id} className="flex flex-col gap-1 px-6 py-5 md:table-row md:p-0">
                        <th scope="row" className="text-start md:px-6 md:py-5">
                          <Link to={`/treatments/${f.id}/${s.id}`} lang={lang} className="font-semibold text-iris link-underline">
                            {t(s.name)}
                          </Link>
                        </th>
                        <td className="text-sm text-graphite/80 md:px-6 md:py-5">
                          <span className="md:hidden text-muted">{t({ en: 'Cost basis', ar: 'أساس التكلفة' })}: </span>
                          {t(basisInfo[s.basis].name)}
                        </td>
                        <td className="text-sm md:px-6 md:py-5">
                          <span className="md:hidden text-muted">{t({ en: 'Assessment first', ar: 'تقييم مسبق' })}: </span>
                          {s.basis === 'visit' ? (
                            <span className="text-graphite/70">{t({ en: 'No', ar: 'لا' })}</span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 font-semibold text-iris">
                              <CheckIcon size={14} /> {t({ en: 'Yes', ar: 'نعم' })}
                            </span>
                          )}
                        </td>
                        <td className="text-sm text-graphite/75 md:max-w-sm md:px-6 md:py-5">{t(s.costNote)}</td>
                      </tr>
                    ))}
                  </tbody>
                )
              })}
            </table>
          </div>
        </div>
      </section>

      {/* Inclusions */}
      <section className="bg-stone/60 px-5 py-20 sm:px-8 md:py-28 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h-section text-[clamp(1.8rem,3vw,2.6rem)] text-iris">{t({ en: 'Inclusions and exclusions', ar: 'ما يشمله السعر وما لا يشمله' })}</h2>
            <p className="mt-4 text-graphite/75">
              {t({
                en: 'Inclusions and exclusions can only be stated once a clinician has verified what your care involves. In the LUMAYN concept, they are written into your estimate rather than published generically.',
                ar: 'لا يمكن تحديد ما يشمله السعر وما لا يشمله إلا بعد أن يتحقق الطبيب مما تتطلبه رعايتك. في تصور لوماين، تُكتب هذه التفاصيل في تقديرك بدلاً من نشرها بشكل عام.',
              })}
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="eyebrow text-iris/60">{t({ en: 'A written estimate would show', ar: 'سيوضح التقدير المكتوب' })}</h3>
            <ul className="mt-5 space-y-3">
              {[
                t({ en: 'Each stage of care and what it involves', ar: 'كل مرحلة من مراحل الرعاية وما تتطلبه' }),
                t({ en: 'What is included in each stage', ar: 'ما تشمله كل مرحلة' }),
                t({ en: 'What is not included, such as possible additional visits', ar: 'ما لا تشمله، مثل الزيارات الإضافية المحتملة' }),
                t({ en: 'What could change the estimate, and how you would be told', ar: 'ما قد يغيّر التقدير، وكيف ستُبلَّغ به' }),
              ].map((x) => (
                <li key={x} className="flex items-start gap-3 rounded-2xl bg-porcelain p-4 text-iris">
                  <CheckIcon size={18} className="mt-0.5 shrink-0 text-apricot-deep" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink to="/insurance">{t(ui.nav.insurance)}</TextLink>
              <TextLink to="/guide/aftercare/preparing-questions">{t({ en: 'Questions to ask about cost', ar: 'أسئلة عن التكلفة' })}</TextLink>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
