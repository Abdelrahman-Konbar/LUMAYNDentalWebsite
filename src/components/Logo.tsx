import { useLang } from '../lib/i18n'
import enLight from '../assets/brand/lumayn-en-light.png'
import enDark from '../assets/brand/lumayn-en-dark.png'
import arLight from '../assets/brand/lumayn-ar-light.png'
import arDark from '../assets/brand/lumayn-ar-dark.png'

/** Original LUMAYN lockups. `surface` selects the variant made for light or deep-iris backgrounds. */
export default function Logo({ surface = 'light', className = '' }: { surface?: 'light' | 'dark'; className?: string }) {
  const { lang } = useLang()
  const src = lang === 'ar' ? (surface === 'dark' ? arDark : arLight) : surface === 'dark' ? enDark : enLight
  return (
    <img
      src={src}
      alt={lang === 'ar' ? 'لوماين عيادة أسنان' : 'LUMAYN Dental Clinic'}
      className={`block h-auto select-none ${className}`}
      draggable={false}
    />
  )
}
