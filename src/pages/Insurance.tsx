import { useState } from 'react'
import { motion } from 'motion/react'
import { useLang } from '../lib/i18n'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { insuranceFaqs, insurerQuestions } from '../data/coverage'
import { EASE, Reveal } from '../components/motion'
import { Accordion, CtaBand, Eyebrow, Notice, PageIntro, TextLink, btnClass } from '../components/ui'
import { CheckIcon, ShieldIcon } from '../components/Icons'

export default function Insurance() {
  const { t } = useLang()
  useTitle(t(ui.nav.insurance))
  const [picked, setPicked] = useState<number[]>([])
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))

  const copy = async () => {
    const text = [...picked]
      .sort((a, b) => a - b)
      .map((i) => `• ${t(insurerQuestions[i])}`)
      .join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied('ok')
    } catch {
      setCopied('fail')
    }
    window.setTimeout(() => setCopied('idle'), 2400)
  }

  return (
    <>
      <PageIntro
        crumbs={[{ label: t(ui.nav.guide), to: '/guide' }, { label: t(ui.nav.insurance) }]}
        eyebrow={t(ui.nav.insurance)}
        title={t({ en: 'Coverage questions, answered honestly.', ar: 'أسئلة التغطية، بإجابات صادقة.' })}
        lede={t({
          en: 'Insurance can feel opaque. This page explains the questions worth asking and what to expect — without live verification, partnerships or payments.',
          ar: 'قد يبدو التأمين غامضاً. تشرح هذه الصفحة الأسئلة التي تستحق الطرح وما تتوقعه، دون تحقق مباشر أو شراكات أو مدفوعات.',
        })}
        aside={
          <div className="flex items-start gap-4 rounded-[28px] bg-iris p-7 text-porcelain">
            <ShieldIcon size={26} className="shrink-0 text-apricot" />
            <p className="leading-relaxed text-porcelain/85">
              {t({
                en: 'No coverage is checked here, no insurer is contacted and no payment can be made on this site.',
                ar: 'لا يُتحقق من أي تغطية هنا، ولا يُتواصل مع أي شركة تأمين، ولا يمكن إجراء أي دفع عبر هذا الموقع.',
              })}
            </p>
          </div>
        }
      />

      <section className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-16 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-7">
            {insuranceFaqs.map((g) => (
              <Reveal key={g.group.en}>
                <h2 className="h-section mb-4 text-[clamp(1.6rem,2.6vw,2.2rem)] text-iris">{t(g.group)}</h2>
                <Accordion items={g.items.map((it) => ({ q: t(it.q), a: t(it.a) }))} />
              </Reveal>
            ))}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[32px] bg-mist/60 p-7 lg:sticky lg:top-28 md:p-9">
              <Eyebrow>{t({ en: 'Your insurer checklist', ar: 'قائمة أسئلة شركة التأمين' })}</Eyebrow>
              <h2 className="h-section mt-4 text-2xl text-iris">{t({ en: 'Pick the questions you want to ask.', ar: 'اختر الأسئلة التي تودّ طرحها.' })}</h2>
              <ul className="mt-6 space-y-2">
                {insurerQuestions.map((q, i) => {
                  const on = picked.includes(i)
                  return (
                    <li key={i}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        onClick={() => toggle(i)}
                        className={`flex w-full items-center gap-3 rounded-2xl p-4 text-start transition-all duration-300 ${on ? 'bg-porcelain text-iris shadow-sm' : 'text-iris/85 hover:bg-porcelain/60'}`}
                      >
                        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg border transition-colors ${on ? 'border-iris bg-iris text-porcelain' : 'border-iris/30'}`}>
                          <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={{ duration: 0.25, ease: EASE }}>
                            <CheckIcon size={14} />
                          </motion.span>
                        </span>
                        <span className="font-medium">{t(q)}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="button" disabled={!picked.length} onClick={copy} className={btnClass('primary', 'sm')}>
                  {copied === 'ok' ? t({ en: 'Copied', ar: 'تم النسخ' }) : t({ en: 'Copy my list', ar: 'انسخ قائمتي' })}
                </button>
                {picked.length > 0 && (
                  <button type="button" onClick={() => setPicked([])} className="text-sm font-semibold text-iris link-underline">
                    {t(ui.common.clear)}
                  </button>
                )}
              </div>
              <p className="mt-3 min-h-5 text-sm text-muted" aria-live="polite">
                {copied === 'fail'
                  ? t({ en: 'Copying is not available in this browser — you can select the text instead.', ar: 'النسخ غير متاح في هذا المتصفح، يمكنك تحديد النص بدلاً من ذلك.' })
                  : copied === 'ok'
                    ? t({ en: 'Copied to your clipboard only. Nothing was sent or stored.', ar: 'نُسخت إلى الحافظة فقط، ولم يُرسل أو يُخزّن أي شيء.' })
                    : `${picked.length} ${t({ en: 'selected', ar: 'محددة' })}`}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <Notice tone="stone" className="max-w-3xl">
            {t({
              en: 'Your policy documents and your insurer are the only reliable sources for your coverage. LUMAYN has no insurer partnerships.',
              ar: 'وثائق وثيقتك وشركة التأمين هما المصدر الموثوق الوحيد لتغطيتك. ليست لدى لوماين أي شراكات مع شركات تأمين.',
            })}
          </Notice>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <TextLink to="/pricing">{t({ en: 'How pricing works', ar: 'كيف تُحدد الأسعار' })}</TextLink>
            <TextLink to="/contact">{t(ui.nav.contact)}</TextLink>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
