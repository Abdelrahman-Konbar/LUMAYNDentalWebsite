import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { Breadcrumbs } from '../components/ui'
import { AlertIcon, ArrowIcon, InfoIcon, PhoneIcon } from '../components/Icons'

/** Deliberately static and immediate: no entrance choreography on this page. */
export default function Urgent() {
  const { t, tl, lang } = useLang()
  useTitle(t(ui.nav.urgent))
  const signs = tl({
    en: [
      'Difficulty breathing or swallowing',
      'Swelling of the face, mouth or neck that is spreading',
      'Bleeding that will not stop',
      'A serious injury to the face, mouth or head',
    ],
    ar: ['صعوبة في التنفس أو البلع', 'تورّم في الوجه أو الفم أو الرقبة يزداد انتشاراً', 'نزيف لا يتوقف', 'إصابة خطيرة في الوجه أو الفم أو الرأس'],
  })
  return (
    <section className="px-5 pb-24 pt-28 sm:px-8 md:pt-36 lg:px-14">
      <div className="mx-auto max-w-[1100px]">
        <Breadcrumbs items={[{ label: t(ui.nav.urgent) }]} />
        <h1 className="h-section mt-8 text-[clamp(2.4rem,5vw,4.2rem)] text-iris">{t(ui.nav.urgent)}</h1>
        <p className="lede mt-4 max-w-2xl text-graphite/85">
          {t({ en: 'Clear information on where to turn. This page does not assess symptoms or give medical advice.', ar: 'معلومات واضحة حول الجهة التي تلجأ إليها. لا تقيّم هذه الصفحة الأعراض ولا تقدّم استشارة طبية.' })}
        </p>

        <div className="mt-10 rounded-[30px] bg-iris-deep p-7 text-porcelain md:p-10 on-dark" role="region" aria-labelledby="emergency">
          <div className="flex items-start gap-4">
            <AlertIcon size={28} className="mt-1 shrink-0 text-apricot" />
            <div className="flex-1">
              <h2 id="emergency" className="text-2xl font-semibold md:text-3xl">{t({ en: 'In an emergency, call 998 now', ar: 'في حالات الطوارئ، اتصل بالرقم 998 فوراً' })}</h2>
              <p className="mt-3 text-porcelain/85">{t({ en: 'Call the UAE ambulance service or go to the nearest emergency department if someone has:', ar: 'اتصل بخدمة الإسعاف في الإمارات أو توجّه إلى أقرب قسم طوارئ إذا كان الشخص يعاني من:' })}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {signs.map((s) => (
                  <li key={s} className="flex items-start gap-3 rounded-2xl bg-porcelain/10 p-4">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-apricot" />
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="tel:998" className="inline-flex h-14 items-center gap-3 rounded-full bg-apricot px-7 font-semibold text-iris-deep hover:bg-[#efbfa7]">
                  <PhoneIcon size={20} /> {t({ en: 'Call 998 (Ambulance)', ar: 'اتصل بـ 998 (الإسعاف)' })}
                </a>
                <a href="tel:999" className="inline-flex h-14 items-center gap-3 rounded-full px-6 font-semibold text-porcelain ring-1 ring-porcelain/30 hover:bg-porcelain/10">
                  <PhoneIcon size={20} /> {t({ en: 'Call 999 (Police)', ar: 'اتصل بـ 999 (الشرطة)' })}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-[26px] bg-stone p-7">
            <h2 className="text-xl font-semibold text-iris">{t({ en: 'Urgent, but not an emergency', ar: 'عاجل، لكنه ليس حالة طارئة' })}</h2>
            <p className="mt-3 text-graphite/85">
              {t({
                en: 'For a dental problem that cannot wait but is not life-threatening, contact a licensed dental clinic or your usual dentist as soon as possible. If you are unsure, seek advice from a licensed healthcare professional.',
                ar: 'لمشكلة أسنان لا تحتمل الانتظار لكنها لا تهدد الحياة، تواصل مع عيادة أسنان مرخّصة أو طبيب أسنانك المعتاد في أقرب وقت. إن لم تكن متأكداً، فاطلب المشورة من مختص رعاية صحية مرخّص.',
              })}
            </p>
          </div>
          <div className="rounded-[26px] bg-mist/70 p-7">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-iris">
              <InfoIcon size={20} /> {t({ en: 'About LUMAYN', ar: 'عن لوماين' })}
            </h2>
            <p className="mt-3 text-graphite/85">
              {t({
                en: 'LUMAYN is a fictional clinic concept. It cannot provide urgent care, and no one is monitoring requests sent through this website.',
                ar: 'لوماين تصور خيالي لعيادة، ولا يمكنها تقديم رعاية عاجلة، ولا أحد يتابع الطلبات المرسلة عبر هذا الموقع.',
              })}
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-iris/12 pt-8">
          <h2 className="text-sm font-semibold text-muted">{t({ en: 'Not urgent?', ar: 'ليس عاجلاً؟' })}</h2>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            <Link to="/appointment" lang={lang} className="group inline-flex items-center gap-2 font-semibold text-iris">
              <span className="link-underline">{t({ en: 'Routine visit request (demo)', ar: 'طلب زيارة اعتيادية (تجريبي)' })}</span>
              <ArrowIcon size={16} />
            </Link>
            <Link to="/guide/first-visit" lang={lang} className="group inline-flex items-center gap-2 font-semibold text-iris">
              <span className="link-underline">{t(ui.nav.firstVisit)}</span>
              <ArrowIcon size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
