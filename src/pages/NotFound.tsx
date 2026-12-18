import { useLang } from '../lib/i18n'
import useTitle from '../lib/useTitle'
import { ui } from '../lib/ui'
import { ArcLines, SplitWords } from '../components/motion'
import { ButtonLink, TextLink } from '../components/ui'

export default function NotFound() {
  const { t } = useLang()
  useTitle(t({ en: 'Page not found', ar: 'الصفحة غير موجودة' }))
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden px-5 pb-24 pt-32 sm:px-8 lg:px-14">
      <ArcLines immediate className="pointer-events-none absolute -end-20 top-24 w-[700px] opacity-60" />
      <div className="relative mx-auto w-full max-w-[1360px]">
        <p className="eyebrow text-apricot-deep">404</p>
        <h1 className="display mt-6 max-w-4xl text-[clamp(2.6rem,6.4vw,6rem)] text-iris">
          <SplitWords text={t({ en: 'This page took a different path.', ar: 'سلكت هذه الصفحة مساراً مختلفاً.' })} immediate />
        </h1>
        <p className="lede mt-6 max-w-xl text-graphite/80">
          {t({ en: 'The link may be outdated or mistyped. Here are some calm ways back.', ar: 'ربما يكون الرابط قديماً أو مكتوباً بشكل خاطئ. إليك بعض الطرق الهادئة للعودة.' })}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink to="/" size="lg">
            {t({ en: 'Back to home', ar: 'العودة للرئيسية' })}
          </ButtonLink>
          <ButtonLink to="/treatments" variant="secondary" size="lg" arrow={false}>
            {t(ui.nav.treatments)}
          </ButtonLink>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <TextLink to="/doctors">{t(ui.nav.doctors)}</TextLink>
          <TextLink to="/appointment">{t(ui.nav.request)}</TextLink>
          <TextLink to="/urgent">{t(ui.nav.urgent)}</TextLink>
        </div>
      </div>
    </section>
  )
}
