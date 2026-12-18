import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { doctors } from '../data/doctors'
import Logo from '../components/Logo'
import { ArcEdge, ArcLines, ArcSculpture, MaskImage, Reveal, ScrollWords, SplitWords } from '../components/motion'
import { Breadcrumbs, Caption, CtaBand, Eyebrow, SectionHead, TextLink } from '../components/ui'
import receptionImg from '../assets/img/reception.jpg'
import materialImg from '../assets/img/material.jpg'
import roomImg from '../assets/img/room.jpg'

export default function About() {
  const { t, lang } = useLang()
  useTitle(t(ui.nav.about))
  const heroRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18])

  const principles = [
    { k: t({ en: 'Listen before advising', ar: 'الإصغاء قبل النصيحة' }), v: t({ en: 'Every visit opens with your words, not our assumptions.', ar: 'تبدأ كل زيارة بكلماتك، لا بافتراضاتنا.' }) },
    { k: t({ en: 'Explain every step', ar: 'شرح كل خطوة' }), v: t({ en: 'You should never have to guess what happens next.', ar: 'لا يجب أن تضطر أبداً لتخمين ما سيحدث بعد ذلك.' }) },
    { k: t({ en: 'Make cost legible', ar: 'وضوح التكلفة' }), v: t({ en: 'The basis of every estimate is shared before treatment.', ar: 'يُشارك أساس كل تقدير قبل العلاج.' }) },
    { k: t({ en: 'Respect your pace', ar: 'احترام وتيرتك' }), v: t({ en: 'Time to think is part of care, not a delay to it.', ar: 'وقت التفكير جزء من الرعاية، لا تأخير لها.' }) },
  ]

  return (
    <>
      <header className="px-5 pt-32 sm:px-8 md:pt-40 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <Breadcrumbs items={[{ label: t(ui.nav.about) }]} />
          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
            <h1 className="display text-[clamp(2.8rem,7vw,6.8rem)] text-iris lg:col-span-8">
              <SplitWords text={t({ en: 'Designed around how care feels.', ar: 'مصممة حول شعورك بالرعاية.' })} immediate delay={0.1} />
            </h1>
            <Reveal delay={0.4} className="lg:col-span-4">
              <p className="lede text-graphite/80">
                {t({
                  en: 'LUMAYN is an independent dental clinic concept for Dubai — accessible premium dentistry built on clinical confidence, human warmth and digital clarity.',
                  ar: 'لوماين تصور لعيادة أسنان مستقلة في دبي، تقدم طب أسنان راقياً في متناول الجميع، قائماً على الثقة السريرية والدفء الإنساني والوضوح الرقمي.',
                })}
              </p>
            </Reveal>
          </div>
        </div>
      </header>

      <div ref={heroRef} className="relative mt-14 h-[70vh] overflow-hidden md:h-[88vh]">
        <motion.img src={receptionImg} alt={t({ en: 'Concept image: a warm, arched clinic reception in Dubai', ar: 'صورة تصورية: استقبال عيادة دافئ بأقواس في دبي' })} style={reduce ? undefined : { y, scale }} className="h-full w-full object-cover" />
        <Caption tone="light" className="absolute bottom-6 end-6">{t(ui.common.concept)}</Caption>
      </div>

      <section className="px-5 py-24 sm:px-8 md:py-36 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Eyebrow>{t({ en: 'Philosophy', ar: 'الفلسفة' })}</Eyebrow>
          </div>
          <div className="lg:col-span-9">
            <ScrollWords
              className="h-section text-[clamp(1.8rem,3.4vw,3.2rem)] text-iris"
              text={t({
                en: 'We call it soft precision: the rigour you expect from good dentistry, delivered with the warmth you hope for. Clinical where it matters. Human everywhere.',
                ar: 'نسميها «الدقة الناعمة»: الصرامة التي تتوقعها من طب أسنان جيد، مقدمة بالدفء الذي تأمله. سريرية حيث يهم الأمر، وإنسانية في كل مكان.',
              })}
            />
          </div>
        </div>
      </section>

      <section className="bg-stone/60 px-5 py-24 sm:px-8 md:py-32 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <SectionHead eyebrow={t({ en: 'Principles', ar: 'المبادئ' })} title={t({ en: 'Four quiet commitments.', ar: 'أربعة التزامات هادئة.' })} />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[32px] bg-iris/10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal key={i} delay={i * 0.08} className="h-full">
                <li className="flex h-full flex-col bg-porcelain p-8">
                  <span className="text-sm font-semibold text-apricot-deep">0{i + 1}</span>
                  <h3 className="h-section mt-14 text-2xl text-iris">{p.k}</h3>
                  <p className="mt-3 text-graphite/70">{p.v}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Open Arc */}
      <section className="on-dark relative bg-iris text-porcelain">
        <ArcEdge fill="#352C46" className="absolute -top-[47px] md:-top-[109px]" />
        <div className="relative overflow-hidden px-5 py-24 sm:px-8 md:py-32 lg:px-14">
          <div className="mx-auto grid max-w-[1360px] items-center gap-16 lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <div className="relative grid aspect-square place-items-center rounded-[40px] bg-iris-deep">
                <ArcLines tone="dark" className="absolute inset-x-8 top-10 opacity-40" />
                <Reveal>
                  <Logo surface="dark" className="w-[min(70%,360px)]" />
                </Reveal>
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionHead
                tone="light"
                eyebrow={t({ en: 'The Open Arc', ar: 'القوس المفتوح' })}
                title={t({ en: 'Two soft arcs, one quiet smile.', ar: 'قوسان ناعمان، وابتسامة هادئة.' })}
                text={t({
                  en: 'Our mark is built from two opposing arcs: one warm, one cool. Together they suggest a smile without drawing one — an abstract gesture of reassurance and forward movement.',
                  ar: 'تتكون علامتنا من قوسين متقابلين: أحدهما دافئ والآخر هادئ. معاً يوحيان بابتسامة دون رسمها، في إيماءة مجردة للطمأنينة والتقدم.',
                })}
              />
              <Reveal delay={0.2} className="mt-10 grid grid-cols-5 gap-2">
                {[
                  ['#352C46', 'Deep Iris'],
                  ['#FAF7F2', 'Porcelain'],
                  ['#E4DFEE', 'Iris Mist'],
                  ['#E8AE92', 'Warm Apricot'],
                  ['#29272E', 'Graphite'],
                ].map(([c, n]) => (
                  <div key={c}>
                    <div className="aspect-[3/4] rounded-[18px] ring-1 ring-porcelain/15" style={{ background: c }} />
                    <p className="mt-2 text-xs font-semibold" dir="ltr">{n}</p>
                    <p className="text-[0.68rem] text-porcelain/50" dir="ltr">{c}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Material */}
      <section className="px-5 py-24 sm:px-8 md:py-36 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <MaskImage src={materialImg} alt={t({ en: 'Concept image: porcelain bowl, apricot glass and lavender linen on stone', ar: 'صورة تصورية: وعاء خزفي وكوب مشمشي وكتان خزامي على الحجر' })} parallax={8} className="aspect-[16/11] rounded-[36px]" />
            <ArcSculpture className="absolute -bottom-12 end-[-4%] h-40 w-56" />
          </div>
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow={t({ en: 'Material & space', ar: 'المواد والمكان' })}
              title={t({ en: 'Softness you can see.', ar: 'نعومة تراها بعينك.' })}
              text={t({
                en: 'Matte porcelain, warm stone, lavender textiles and gentle daylight. The imagined LUMAYN space feels clinical in its cleanliness and residential in its calm.',
                ar: 'خزف مطفي، وحجر دافئ، وأقمشة بلون الخزامى، وضوء نهار لطيف. يبدو مكان لوماين المتخيَّل سريرياً في نظافته ومنزلياً في هدوئه.',
              })}
            />
            <div className="mt-10 overflow-hidden rounded-[28px]">
              <img src={roomImg} alt={t({ en: 'Concept image: a calm treatment room', ar: 'صورة تصورية: غرفة علاج هادئة' })} className="aspect-[16/10] w-full object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-10 rounded-[36px] bg-mist/60 p-8 md:flex-row md:items-center md:p-14">
          <div>
            <Eyebrow>{t({ en: 'The team', ar: 'الفريق' })}</Eyebrow>
            <h2 className="h-section mt-4 max-w-lg text-[clamp(1.8rem,3vw,2.6rem)] text-iris">{t({ en: 'Six example clinicians, one shared approach.', ar: 'ستة أطباء نموذجيين، ونهج واحد مشترك.' })}</h2>
            <TextLink to="/doctors" className="mt-6">
              {t({ en: 'Meet the clinicians', ar: 'تعرّف على الأطباء' })}
            </TextLink>
          </div>
          <Link to="/doctors" lang={lang} className="flex -space-x-4 rtl:space-x-reverse" aria-label={t({ en: 'Meet the clinicians', ar: 'تعرّف على الأطباء' })}>
            {doctors.map((d, i) => (
              <motion.img
                key={d.id}
                src={d.image}
                alt=""
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.6 }}
                className="h-20 w-20 rounded-full border-4 border-mist object-cover object-top md:h-24 md:w-24"
              />
            ))}
          </Link>
        </div>
      </section>

      {/* Honesty */}
      <section className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-10 border-t border-iris/12 pt-14 lg:grid-cols-12">
          <h2 className="h-section text-[clamp(1.6rem,2.6vw,2.2rem)] text-iris lg:col-span-4">{t({ en: 'What LUMAYN is, honestly.', ar: 'ما هي لوماين، بصراحة.' })}</h2>
          <div className="grid gap-6 text-graphite/80 sm:grid-cols-2 lg:col-span-8">
            <p>{t({ en: 'A fictional clinic concept and design demonstration. It has no address, phone number, operating hours, licences, accreditations or insurer partnerships.', ar: 'تصور خيالي لعيادة وعرض تصميمي. ليس لها عنوان أو رقم هاتف أو ساعات عمل أو تراخيص أو اعتمادات أو شراكات مع شركات تأمين.' })}</p>
            <p>{t({ en: 'Clinician profiles, quotes and imagery are illustrative. Nothing on this site is medical advice, and no real bookings or payments are possible.', ar: 'ملفات الأطباء والاقتباسات والصور توضيحية. لا شيء في هذا الموقع يُعد استشارة طبية، ولا يمكن إجراء حجوزات أو مدفوعات حقيقية.' })}</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
