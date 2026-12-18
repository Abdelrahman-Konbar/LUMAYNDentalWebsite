import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { articles } from '../data/guides'
import { Parallax, Reveal } from '../components/motion'
import { Caption, CtaBand, PageIntro } from '../components/ui'
import { ArrowIcon, InfoIcon } from '../components/Icons'
import notesImg from '../assets/img/notes.jpg'

export default function Aftercare() {
  const { t, lang } = useLang()
  useTitle(t(ui.nav.aftercare))
  return (
    <>
      <PageIntro
        crumbs={[{ label: t(ui.nav.guide), to: '/guide' }, { label: t(ui.nav.aftercare) }]}
        eyebrow={t(ui.nav.aftercare)}
        title={t({ en: 'After your visit, in your own time.', ar: 'بعد زيارتك، بالوتيرة التي تناسبك.' })}
        lede={t({ en: 'General articles to help you organise and understand the guidance you receive.', ar: 'مقالات عامة تساعدك على تنظيم الإرشادات التي تتلقاها وفهمها.' })}
      />

      <section className="px-5 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <div className="flex items-start gap-4 rounded-[26px] bg-iris p-6 text-porcelain md:items-center md:p-8">
              <InfoIcon size={24} className="mt-0.5 shrink-0 text-apricot md:mt-0" />
              <p className="text-lg leading-relaxed">
                <strong className="font-semibold">{t({ en: 'Your clinician’s instructions always come first.', ar: 'تعليمات طبيبك تأتي أولاً دائماً.' })}</strong>{' '}
                <span className="text-porcelain/75">{t({ en: 'These articles are general and never replace individual advice.', ar: 'هذه المقالات عامة ولا تحلّ محل المشورة الفردية أبداً.' })}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 md:py-28 lg:px-14">
        <div className="mx-auto grid max-w-[1360px] gap-14 lg:grid-cols-12">
          <ol className="lg:col-span-7">
            {articles.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.08}>
                <li className="border-t border-iris/12 last:border-b">
                  <Link to={`/guide/aftercare/${a.id}`} lang={lang} className="group grid grid-cols-[3rem_1fr_auto] items-start gap-4 py-10">
                    <span className="pt-2 text-sm font-semibold text-apricot-deep">{a.index}</span>
                    <span>
                      <span className="h-section block text-[clamp(1.6rem,2.8vw,2.4rem)] text-iris transition-transform duration-700 group-hover:translate-x-2 rtl:group-hover:-translate-x-2">{t(a.title)}</span>
                      <span className="mt-3 block max-w-lg text-graphite/75">{t(a.dek)}</span>
                      <span className="mt-4 block text-sm text-muted">{t(a.read)}</span>
                    </span>
                    <span className="mt-2 grid h-12 w-12 place-items-center rounded-full border border-iris/15 text-iris transition-all duration-500 group-hover:bg-iris group-hover:text-porcelain">
                      <ArrowIcon size={18} />
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="relative hidden lg:col-span-4 lg:col-start-9 lg:block">
            <Parallax amount={50}>
              <div className="overflow-hidden rounded-t-[999px] rounded-b-[32px]">
                <img src={notesImg} alt={t({ en: 'Concept image: notes beside a glass of water', ar: 'صورة تصورية: ملاحظات بجانب كوب ماء' })} className="aspect-[3/4] w-full object-cover" loading="lazy" />
              </div>
              <Caption className="absolute bottom-5 start-5">{t(ui.common.concept)}</Caption>
            </Parallax>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
