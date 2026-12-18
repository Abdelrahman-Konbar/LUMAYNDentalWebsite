import { useLang } from '../lib/i18n'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { Reveal } from '../components/motion'
import { PageIntro, TextLink } from '../components/ui'
import { CheckIcon, CloseIcon } from '../components/Icons'

export default function Privacy() {
  const { t } = useLang()
  useTitle(t(ui.nav.privacy))
  const does = [
    t({ en: 'Keeps your appointment demo draft in this tab’s memory while you use the request page', ar: 'يحتفظ بمسودة طلب الموعد التجريبي في ذاكرة علامة التبويب أثناء استخدامك لصفحة الطلب' }),
    t({ en: 'Clears that draft when you leave the request page, reload or close the tab', ar: 'يمسح تلك المسودة عند مغادرة صفحة الطلب أو إعادة التحميل أو إغلاق علامة التبويب' }),
    t({ en: 'Keeps search terms and filters in the page address so you can share or switch language', ar: 'يحتفظ بعبارات البحث والتصفية في عنوان الصفحة لتتمكن من مشاركتها أو تبديل اللغة' }),
    t({ en: 'Copies your insurer question list to your clipboard only when you ask it to', ar: 'ينسخ قائمة أسئلة التأمين إلى الحافظة فقط عندما تطلب ذلك' }),
  ]
  const doesnt = [
    t({ en: 'Collect real names, contact details or medical information', ar: 'جمع أسماء حقيقية أو بيانات تواصل أو معلومات طبية' }),
    t({ en: 'Send requests to any clinic, server or third party', ar: 'إرسال الطلبات إلى أي عيادة أو خادم أو طرف ثالث' }),
    t({ en: 'Store anything in cookies, local storage or a database', ar: 'تخزين أي شيء في ملفات تعريف الارتباط أو التخزين المحلي أو قاعدة بيانات' }),
    t({ en: 'Take payments or check insurance coverage', ar: 'قبول المدفوعات أو التحقق من التغطية التأمينية' }),
  ]
  return (
    <>
      <PageIntro
        crumbs={[{ label: t(ui.nav.privacy) }]}
        eyebrow={t(ui.nav.privacy)}
        title={t({ en: 'Transparent by design.', ar: 'شفافية عن قصد.' })}
        lede={t({
          en: 'This is a demonstration website for a fictional clinic. Here is exactly what it does with information, in plain language.',
          ar: 'هذا موقع توضيحي لعيادة خيالية. إليك بلغة بسيطة ما يفعله بالمعلومات بالضبط.',
        })}
      />
      <section className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[32px] bg-mist/60 p-8 md:p-10">
              <h2 className="h-section text-2xl text-iris">{t({ en: 'What this demo does', ar: 'ما يفعله هذا العرض' })}</h2>
              <ul className="mt-6 space-y-4">
                {does.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-iris">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-iris text-porcelain">
                      <CheckIcon size={13} />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-[32px] bg-stone p-8 md:p-10">
              <h2 className="h-section text-2xl text-iris">{t({ en: 'What it never does', ar: 'ما لا يفعله أبداً' })}</h2>
              <ul className="mt-6 space-y-4">
                {doesnt.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-iris">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-apricot text-iris-deep">
                      <CloseIcon size={13} />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-14 max-w-[1360px] space-y-10 border-t border-iris/12 pt-12 lg:grid lg:grid-cols-12 lg:gap-10 lg:space-y-0">
          <h2 className="h-section text-2xl text-iris lg:col-span-4">{t({ en: 'Sample data', ar: 'البيانات النموذجية' })}</h2>
          <div className="space-y-4 text-graphite/80 lg:col-span-8">
            <p>
              {t({
                en: 'The contacts available in the request flow are fictional adults with example.com addresses and masked numbers. Clinician profiles are fictional examples, and portraits and scenes are generated concept images.',
                ar: 'جهات الاتصال المتاحة في مسار الطلب أشخاص بالغون خياليون بعناوين example.com وأرقام مخفية. ملفات الأطباء أمثلة خيالية، والصور الشخصية والمشاهد صور تصورية مُولّدة.',
              })}
            </p>
            <p>
              {t({
                en: 'Typefaces and images are bundled with the site. The request experience makes no network calls of its own.',
                ar: 'الخطوط والصور مضمّنة في الموقع، ولا تُجري تجربة الطلب أي اتصالات شبكية خاصة بها.',
              })}
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 pt-4">
              <TextLink to="/appointment">{t({ en: 'Try the request demo', ar: 'جرّب الطلب التجريبي' })}</TextLink>
              <TextLink to="/contact">{t(ui.nav.contact)}</TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
