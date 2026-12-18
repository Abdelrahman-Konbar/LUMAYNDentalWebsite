import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { ArcLines, Reveal } from '../components/motion'
import { CtaBand, Notice, PageIntro } from '../components/ui'
import { AlertIcon, ArrowIcon, ChatIcon, InfoIcon, ShieldIcon } from '../components/Icons'

export default function Contact() {
  const { t, lang } = useLang()
  useTitle(t(ui.nav.contact))
  const paths = [
    {
      to: '/appointment',
      icon: <ArrowIcon size={22} />,
      title: t({ en: 'Request a visit', ar: 'اطلب زيارة' }),
      text: t({ en: 'The routine path: a treatment, a doctor preference, or a general consultation.', ar: 'المسار المعتاد: علاج، أو تفضيل طبيب، أو استشارة عامة.' }),
      tone: 'iris',
    },
    {
      to: '/find-care',
      icon: <ChatIcon size={22} />,
      title: t({ en: 'A question about treatment', ar: 'سؤال عن العلاج' }),
      text: t({ en: 'Explore by goal, or browse the treatments catalogue.', ar: 'استكشف حسب الهدف، أو تصفح دليل العلاجات.' }),
      tone: 'mist',
    },
    {
      to: '/insurance',
      icon: <InfoIcon size={22} />,
      title: t({ en: 'Cost and coverage', ar: 'التكلفة والتغطية' }),
      text: t({ en: 'How estimates work and which questions to ask your insurer.', ar: 'كيف تعمل التقديرات وما الأسئلة التي تطرحها على شركة التأمين.' }),
      tone: 'stone',
    },
    {
      to: '/privacy',
      icon: <ShieldIcon size={22} />,
      title: t({ en: 'Privacy and data', ar: 'الخصوصية والبيانات' }),
      text: t({ en: 'What this demonstration does — and does not — do with information.', ar: 'ما يفعله هذا العرض بالمعلومات، وما لا يفعله.' }),
      tone: 'stone',
    },
  ]
  return (
    <>
      <PageIntro
        crumbs={[{ label: t(ui.nav.contact) }]}
        eyebrow={t(ui.nav.contact)}
        title={t({ en: 'The right door, first time.', ar: 'الباب الصحيح من المرة الأولى.' })}
        lede={t({ en: 'Choose the path that fits what you need. Urgent concerns have their own, separate route.', ar: 'اختر المسار الذي يناسب حاجتك. للحالات العاجلة مسار منفصل خاص بها.' })}
      />

      <section className="px-5 pb-16 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <Link to="/urgent" lang={lang} className="group flex flex-col gap-4 rounded-[28px] border-2 border-apricot-deep/50 bg-apricot/15 p-6 transition-colors hover:bg-apricot/25 sm:flex-row sm:items-center sm:p-8">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-apricot-deep text-porcelain">
              <AlertIcon size={22} />
            </span>
            <span className="flex-1">
              <span className="block text-xl font-semibold text-iris-deep">{t({ en: 'Something urgent?', ar: 'هل الأمر عاجل؟' })}</span>
              <span className="mt-1 block text-iris-deep/80">{t({ en: 'Do not use the request form. See where to turn for urgent dental and emergency situations.', ar: 'لا تستخدم نموذج الطلب. اعرف إلى أين تتجه في حالات الأسنان العاجلة والطوارئ.' })}</span>
            </span>
            <ArrowIcon size={22} className="text-iris-deep transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {paths.map((p, i) => (
              <Reveal key={p.to} delay={i * 0.06}>
                <Link
                  to={p.to}
                  lang={lang}
                  className={`group flex h-full min-h-[240px] flex-col rounded-[30px] p-8 transition-transform duration-500 hover:-translate-y-1 ${
                    p.tone === 'iris' ? 'bg-iris text-porcelain' : p.tone === 'mist' ? 'bg-mist/70 text-iris' : 'bg-stone text-iris'
                  }`}
                >
                  <span className={`grid h-12 w-12 place-items-center rounded-full ${p.tone === 'iris' ? 'bg-apricot text-iris-deep' : 'bg-porcelain text-iris'}`}>{p.icon}</span>
                  <span className="h-section mt-auto pt-10 text-2xl">{p.title}</span>
                  <span className={`mt-2 ${p.tone === 'iris' ? 'text-porcelain/75' : 'text-graphite/75'}`}>{p.text}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="relative mx-auto grid max-w-[1360px] gap-10 overflow-hidden rounded-[36px] bg-porcelain p-8 ring-1 ring-iris/10 md:p-14 lg:grid-cols-12">
          <ArcLines className="pointer-events-none absolute -end-24 bottom-[-30%] w-[520px] opacity-50" />
          <div className="relative lg:col-span-5">
            <p className="eyebrow text-iris/60">{t({ en: 'Clinic concept', ar: 'تصور العيادة' })}</p>
            <p className="h-section mt-4 text-[clamp(2rem,4vw,3.4rem)] text-iris">{t({ en: 'Dubai, UAE', ar: 'دبي، الإمارات العربية المتحدة' })}</p>
          </div>
          <div className="relative space-y-4 lg:col-span-7">
            <p className="text-graphite/80">
              {t({
                en: 'LUMAYN is imagined as an independent neighbourhood clinic serving residents, professionals and families across Dubai.',
                ar: 'تُتخيّل لوماين عيادة حيّ مستقلة تخدم المقيمين والمهنيين والعائلات في أنحاء دبي.',
              })}
            </p>
            <Notice tone="stone">
              {t({
                en: 'Because LUMAYN is fictional, no address, phone number, email or operating hours are published. Please do not try to contact or visit it.',
                ar: 'لأن لوماين خيالية، لا يُنشر لها عنوان أو رقم هاتف أو بريد إلكتروني أو ساعات عمل. يرجى عدم محاولة التواصل معها أو زيارتها.',
              })}
            </Notice>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
