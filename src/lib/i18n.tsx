import { createContext, useContext, type ReactNode } from 'react'

export type Lang = 'en' | 'ar'
export type L = { en: string; ar: string }
export type LList = { en: string[]; ar: string[] }

type Ctx = { lang: Lang; dir: 'ltr' | 'rtl'; t: (v: L) => string; tl: (v: LList) => string[] }

const LangContext = createContext<Ctx>({
  lang: 'en',
  dir: 'ltr',
  t: (v) => v.en,
  tl: (v) => v.en,
})

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value: Ctx = {
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    t: (v) => v[lang],
    tl: (v) => v[lang],
  }
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

export const l = (en: string, ar: string): L => ({ en, ar })
