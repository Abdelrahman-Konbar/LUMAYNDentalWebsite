import { Link, switchLang } from '../lib/router'
import { useLang } from '../lib/i18n'
import { ui } from '../lib/ui'
import { families } from '../data/care'
import Logo from './Logo'
import { AlertIcon, ArrowIcon, GlobeIcon } from './Icons'
import { ArcEdge } from './motion'

export default function Footer() {
  const { lang, t } = useLang()
  const cols = [
    {
      title: t(ui.nav.treatments),
      links: [...families.map((f) => ({ to: `/treatments/${f.id}`, label: t(f.name) })), { to: '/find-care', label: t(ui.nav.findCare) }],
    },
    {
      title: t(ui.nav.guide),
      links: [
        { to: '/guide', label: t(ui.nav.guide) },
        { to: '/guide/first-visit', label: t(ui.nav.firstVisit) },
        { to: '/guide/aftercare', label: t(ui.nav.aftercare) },
        { to: '/pricing', label: t(ui.nav.pricing) },
        { to: '/insurance', label: t(ui.nav.insurance) },
      ],
    },
    {
      title: 'LUMAYN',
      links: [
        { to: '/about', label: t(ui.nav.about) },
        { to: '/doctors', label: t(ui.nav.doctors) },
        { to: '/contact', label: t(ui.nav.contact) },
        { to: '/appointment', label: t(ui.nav.appointment) },
        { to: '/privacy', label: t(ui.nav.privacy) },
      ],
    },
  ]
  return (
    <footer className="on-dark relative bg-iris-deep text-porcelain">
      <ArcEdge fill="#2a2238" className="absolute -top-[47px] md:-top-[109px]" />
      <div className="mx-auto max-w-[1360px] px-5 pb-10 pt-16 sm:px-8 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo surface="dark" className="h-[110px] w-auto" />
            <p className="mt-8 max-w-sm text-[1.6rem] font-medium leading-snug text-porcelain/90">{t(ui.common.brandLine)}</p>
            <Link
              to="/urgent"
              lang={lang}
              className="group mt-8 flex max-w-sm items-start gap-3 rounded-2xl bg-porcelain/[0.06] p-5 ring-1 ring-porcelain/10 transition-colors hover:bg-porcelain/10"
            >
              <AlertIcon size={20} className="mt-0.5 shrink-0 text-apricot" />
              <span>
                <span className="block font-semibold">{t(ui.nav.urgent)}</span>
                <span className="mt-1 block text-sm text-porcelain/65">
                  {t({ en: 'Where to turn when something cannot wait.', ar: 'إلى أين تتجه عندما لا يحتمل الأمر الانتظار.' })}
                </span>
              </span>
              <ArrowIcon size={18} className="ms-auto mt-0.5 shrink-0 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {cols.map((c) => (
              <div key={c.title}>
                <h2 className="eyebrow text-apricot">{c.title}</h2>
                <ul className="mt-6 space-y-3">
                  {c.links.map((ln) => (
                    <li key={ln.to}>
                      <Link to={ln.to} lang={lang} className="link-underline text-porcelain/75 transition-colors hover:text-porcelain">
                        {ln.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-6 border-t border-porcelain/12 pt-8 text-sm text-porcelain/55 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">{t(ui.common.demoNote)}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => switchLang(lang === 'en' ? 'ar' : 'en')}
              className="inline-flex items-center gap-2 text-porcelain/80 hover:text-porcelain"
              lang={lang === 'en' ? 'ar' : 'en'}
            >
              <GlobeIcon size={16} /> {t(ui.nav.switchTo)}
            </button>
            <span>© LUMAYN {t({ en: 'concept', ar: 'تصور' })}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
