import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang, l } from '../lib/i18n'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { EASE, MaskImage, Reveal, SplitWords } from '../components/motion'
import { Accordion, Breadcrumbs, Caption, CtaBand, Eyebrow, Notice, TextLink } from '../components/ui'
import { CheckIcon, PlusIcon } from '../components/Icons'
import materialImg from '../assets/img/material.jpg'
import receptionImg from '../assets/img/reception.jpg'

const comfort = [
  { title: l('Agree a pause signal', 'اتفق على إشارة للتوقف'), text: l('A raised hand means stop. You stay in control, always.', 'رفع اليد يعني التوقف. تبقى المتحكم دائماً.') },
  { title: l('Hear it before it happens', 'اعرف الخطوة قبل حدوثها'), text: l('Ask your clinician to say what comes next, step by step.', 'اطلب من طبيبك أن يخبرك بالخطوة التالية، خطوة بخطوة.') },
  { title: l('Bring something familiar', 'أحضر شيئاً مألوفاً'), text: l('Headphones, a playlist, or someone you trust.', 'سماعات، أو قائمة موسيقى، أو شخصاً تثق به.') },
  { title: l('Share what has helped before', 'شارك ما ساعدك سابقاً'), text: l('Past experiences, good or hard, help the team adapt.', 'التجارب السابقة، الجيدة أو الصعبة، تساعد الفريق على التكيّف.') },
  { title: l('Take breaks', 'خذ فترات راحة'), text: l('Short pauses are welcome. There is no rush.', 'فترات التوقف القصيرة مرحّب بها. لا عجلة.') },
  { title: l('Choose your seat position', 'اختر وضعية الكرسي'), text: l('Sitting up to talk before reclining can feel calmer.', 'الجلوس للحديث قبل إمالة الكرسي قد يمنحك هدوءاً أكبر.') },
]

export default function FirstVisit() {
  const { t } = useLang()
  useTitle(t(ui.nav.firstVisit))
  const [notes, setNotes] = useState<number[]>([])
  const toggle = (i: number) => setNotes((n) => (n.includes(i) ? n.filter((x) => x !== i) : [...n, i]))

  const timeline = [
    { k: t({ en: 'Arrive', ar: 'الوصول' }), v: t({ en: 'A calm welcome and a moment to settle. No rush to sit in the chair.', ar: 'استقبال هادئ ولحظة للاستقرار، دون عجلة للجلوس على الكرسي.' }) },
    { k: t({ en: 'Talk', ar: 'الحديث' }), v: t({ en: 'Share what brought you in and anything that worries you. Sitting upright, face to face.', ar: 'شارك سبب زيارتك وأي شيء يقلقك، جالساً وجهاً لوجه.' }) },
    { k: t({ en: 'Look', ar: 'الفحص' }), v: t({ en: 'An examination, explained as it happens. Pause whenever you need to.', ar: 'فحص يُشرح أثناء إجرائه، ويمكنك التوقف متى احتجت.' }) },
    { k: t({ en: 'Understand', ar: 'الفهم' }), v: t({ en: 'Findings and options in plain words, including the option to wait.', ar: 'النتائج والخيارات بكلمات بسيطة، بما فيها خيار الانتظار.' }) },
    { k: t({ en: 'Decide', ar: 'القرار' }), v: t({ en: 'Leave with information, not pressure. Decide in your own time.', ar: 'غادر بالمعلومات لا بالضغط، وقرر في الوقت الذي يناسبك.' }) },
  ]

  return (
    <>
      <header className="relative overflow-hidden bg-mist/60 px-5 pb-20 pt-32 sm:px-8 md:pb-28 md:pt-40 lg:px-14">
        <div aria-hidden="true" className="absolute -bottom-40 start-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(250,247,242,0.9),transparent)] rtl:translate-x-1/2" />
        <div className="relative mx-auto grid max-w-[1360px] items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Breadcrumbs items={[{ label: t(ui.nav.guide), to: '/guide' }, { label: t(ui.nav.firstVisit) }]} />
            <Eyebrow className="mt-10">{t({ en: 'First visit & dental comfort', ar: 'الزيارة الأولى والراحة' })}</Eyebrow>
            <h1 className="display mt-6 text-[clamp(2.6rem,6.2vw,5.8rem)] text-iris">
              <SplitWords text={t({ en: 'It is okay to feel nervous.', ar: 'لا بأس أن تشعر بالتوتر.' })} immediate delay={0.1} stagger={0.09} />
            </h1>
            <Reveal delay={0.4}>
              <p className="lede mt-7 max-w-xl text-graphite/80">
                {t({
                  en: 'Many people feel uneasy about dental visits. Knowing what will happen, and what you can ask for, can make a real difference.',
                  ar: 'يشعر كثيرون بعدم الارتياح تجاه زيارات الأسنان. معرفة ما سيحدث، وما يمكنك طلبه، قد تُحدث فرقاً حقيقياً.',
                })}
              </p>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5">
            <MaskImage src={materialImg} alt={t({ en: 'Concept image: soft textiles and porcelain in warm light', ar: 'صورة تصورية: أقمشة ناعمة وخزف في ضوء دافئ' })} immediate delay={0.3} className="aspect-square rounded-full" />
            <Caption className="absolute bottom-[12%] end-[8%]">{t(ui.common.concept)}</Caption>
          </div>
        </div>
      </header>

      {/* Timeline */}
      <section className="px-5 py-24 sm:px-8 md:py-32 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <h2 className="h-section max-w-2xl text-[clamp(2rem,3.6vw,3.2rem)] text-iris">{t({ en: 'What a first visit usually looks like.', ar: 'كيف تبدو الزيارة الأولى عادةً.' })}</h2>
          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span aria-hidden="true" className="absolute start-0 top-5 hidden h-px w-full bg-iris/15 md:block" />
            {timeline.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <li className="relative">
                  <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-iris text-sm font-semibold text-porcelain">{i + 1}</span>
                  <h3 className="mt-6 text-xl font-semibold text-iris">{s.k}</h3>
                  <p className="mt-2 text-graphite/75">{s.v}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Comfort toolkit */}
      <section className="bg-stone/60 px-5 py-24 sm:px-8 md:py-32 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>{t({ en: 'Comfort toolkit', ar: 'أدوات الراحة' })}</Eyebrow>
            <h2 className="h-section mt-4 text-[clamp(2rem,3.6vw,3.2rem)] text-iris">{t({ en: 'Things you can always ask for.', ar: 'أمور يمكنك طلبها دائماً.' })}</h2>
            <p className="mt-4 max-w-xl text-graphite/75">{t({ en: 'Add the ones that feel useful to a short note you could show your clinician. Nothing leaves this page.', ar: 'أضف ما تجده مفيداً إلى ملاحظة قصيرة يمكنك عرضها على طبيبك. لا يغادر أي شيء هذه الصفحة.' })}</p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {comfort.map((c, i) => {
                const on = notes.includes(i)
                return (
                  <li key={i}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(i)}
                      className={`group flex h-full w-full flex-col rounded-[24px] p-6 text-start transition-all duration-500 ${on ? 'bg-iris text-porcelain' : 'bg-porcelain text-iris hover:shadow-[0_20px_40px_-28px_rgba(53,44,70,0.5)]'}`}
                    >
                      <span className="flex w-full items-start justify-between gap-4">
                        <span className="text-lg font-semibold">{t(c.title)}</span>
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${on ? 'bg-apricot text-iris' : 'bg-mist text-iris'}`}>
                          {on ? <CheckIcon size={15} /> : <PlusIcon size={15} />}
                        </span>
                      </span>
                      <span className={`mt-2 ${on ? 'text-porcelain/75' : 'text-graphite/70'}`}>{t(c.text)}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[32px] bg-porcelain p-8 shadow-[0_30px_70px_-40px_rgba(53,44,70,0.5)] lg:sticky lg:top-28">
              <p className="eyebrow text-iris/60">{t({ en: 'My comfort note', ar: 'ملاحظة الراحة الخاصة بي' })}</p>
              <div className="mt-5 min-h-[160px]" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  {notes.length === 0 ? (
                    <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-graphite/60">
                      {t({ en: 'Nothing added yet. Choose from the toolkit.', ar: 'لم تُضف شيئاً بعد. اختر من الأدوات.' })}
                    </motion.p>
                  ) : (
                    notes.map((i) => (
                      <motion.p layout key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.4, ease: EASE }} className="flex items-start gap-3 border-b border-iris/10 py-3 text-iris">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-apricot-deep" />
                        {t(comfort[i].title)}
                      </motion.p>
                    ))
                  )}
                </AnimatePresence>
              </div>
              {notes.length > 0 && (
                <button type="button" onClick={() => setNotes([])} className="mt-5 text-sm font-semibold text-iris link-underline">
                  {t(ui.common.clear)}
                </button>
              )}
              <p className="mt-6 text-xs text-muted">{t({ en: 'Kept on this page only and cleared when you leave.', ar: 'تبقى في هذه الصفحة فقط وتُمسح عند المغادرة.' })}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Before & questions */}
      <section className="px-5 py-24 sm:px-8 md:py-32 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[32px]">
              <img src={receptionImg} alt={t({ en: 'Concept image: a calm clinic reception', ar: 'صورة تصورية: استقبال عيادة هادئ' })} className="aspect-[4/5] w-full object-cover" loading="lazy" />
              <Caption className="absolute start-5 top-5">{t(ui.common.concept)}</Caption>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="h-section text-[clamp(2rem,3.4vw,3rem)] text-iris">{t({ en: 'Common questions', ar: 'أسئلة شائعة' })}</h2>
            <div className="mt-8">
              <Accordion
                items={[
                  {
                    q: t({ en: 'It has been years since my last visit. Is that a problem?', ar: 'مرّت سنوات على زيارتي الأخيرة. هل هذه مشكلة؟' }),
                    a: t({ en: 'Not at all. Many people return after a long break. The LUMAYN approach is to start with a conversation, without judgement.', ar: 'إطلاقاً. يعود كثيرون بعد انقطاع طويل. يقوم نهج لوماين على البدء بمحادثة، دون أي إصدار للأحكام.' }),
                  },
                  {
                    q: t({ en: 'What should I bring?', ar: 'ماذا أحضر معي؟' }),
                    a: t({ en: 'Your questions, any relevant documents your clinic asks for, insurance details if you use insurance, and anything that helps you feel comfortable.', ar: 'أسئلتك، وأي مستندات تطلبها العيادة، وتفاصيل التأمين إن كنت تستخدمه، وأي شيء يساعدك على الشعور بالراحة.' }),
                  },
                  {
                    q: t({ en: 'Can someone come with me?', ar: 'هل يمكن أن يرافقني أحد؟' }),
                    a: t({ en: 'In the LUMAYN concept, yes. A trusted companion is welcome where practical.', ar: 'في تصور لوماين، نعم. المرافق الموثوق مرحّب به حيثما أمكن.' }),
                  },
                  {
                    q: t({ en: 'Will I have to start treatment on the day?', ar: 'هل سأضطر لبدء العلاج في اليوم نفسه؟' }),
                    a: t({ en: 'No. A first visit is about understanding. You can always take time to think about any options.', ar: 'لا. الزيارة الأولى هدفها الفهم، ويمكنك دائماً أخذ وقتك للتفكير في أي خيارات.' }),
                  },
                ]}
              />
            </div>
            <Notice className="mt-8">
              {t({
                en: 'If anxiety makes dental care very difficult, mention it when requesting a visit. A licensed clinician can talk through options with you.',
                ar: 'إذا كان القلق يجعل رعاية الأسنان صعبة جداً، فاذكر ذلك عند طلب الزيارة. يمكن للطبيب المرخّص مناقشة الخيارات معك.',
              })}
            </Notice>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <TextLink to="/guide/aftercare/preparing-questions">{t({ en: 'Preparing questions', ar: 'تحضير الأسئلة' })}</TextLink>
              <TextLink to="/appointment?service=general-consultation">{t(ui.common.requestGeneral)}</TextLink>
            </div>
          </div>
        </div>
      </section>
      <CtaBand title={{ en: 'Start gently. Start with a conversation.', ar: 'ابدأ بلطف، ابدأ بمحادثة.' }} />
    </>
  )
}
