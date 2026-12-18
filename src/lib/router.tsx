import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react'
import type { Lang } from './i18n'

/*
 * Minimal hash router. Hash URLs keep every page directly addressable on any static host.
 * Shape: #/{lang}/{segments...}?{query}
 */

export type Route = {
  lang: Lang
  segments: string[]
  path: string // without lang, e.g. "/treatments/general"
  query: URLSearchParams
  raw: string
}

const listeners = new Set<() => void>()
let snapshot = ''

function readHash() {
  return window.location.hash.replace(/^#/, '') || '/'
}

function emit() {
  snapshot = readHash()
  listeners.forEach((fn) => fn())
}

if (typeof window !== 'undefined') {
  snapshot = readHash()
  window.addEventListener('hashchange', () => {
    const next = readHash()
    if (blocker && blocker(parse(next), parse(snapshot))) {
      const target = next
      // Restore the previous location, then ask for confirmation.
      window.history.pushState(null, '', '#' + snapshot)
      pendingConfirm?.(target)
      return
    }
    emit()
  })
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function parse(raw: string): Route {
  const [pathPart, queryPart = ''] = raw.split('?')
  const parts = pathPart.split('/').filter(Boolean)
  const lang: Lang = parts[0] === 'ar' ? 'ar' : 'en'
  const segments = parts[0] === 'en' || parts[0] === 'ar' ? parts.slice(1) : parts
  return {
    lang,
    segments,
    path: '/' + segments.join('/'),
    query: new URLSearchParams(queryPart),
    raw,
  }
}

export function useRoute(): Route {
  const raw = useSyncExternalStore(subscribe, () => snapshot, () => '/')
  return parse(raw)
}

/** Navigation blocking (used by the appointment request exit confirmation). */
type Blocker = (to: Route, from: Route) => boolean
let blocker: Blocker | null = null
let pendingConfirm: ((target: string) => void) | null = null

export function setBlocker(fn: Blocker | null, onBlocked: ((target: string) => void) | null) {
  blocker = fn
  pendingConfirm = onBlocked
}

export function buildHref(lang: Lang, to: string) {
  const clean = to.startsWith('/') ? to : '/' + to
  return `#/${lang}${clean === '/' ? '' : clean}`
}

export function navigateRaw(raw: string, opts: { replace?: boolean; force?: boolean } = {}) {
  const target = raw.startsWith('/') ? raw : '/' + raw
  if (!opts.force && blocker && blocker(parse(target), parse(snapshot))) {
    pendingConfirm?.(target)
    return
  }
  if (opts.replace) window.history.replaceState(null, '', '#' + target)
  else window.history.pushState(null, '', '#' + target)
  emit()
}

export function navigate(lang: Lang, to: string, opts: { replace?: boolean; force?: boolean } = {}) {
  navigateRaw(buildHref(lang, to).slice(1), opts)
}

export function setQuery(updates: Record<string, string | null>) {
  const r = parse(snapshot)
  const q = new URLSearchParams(r.query)
  Object.entries(updates).forEach(([k, v]) => {
    if (v === null || v === '') q.delete(k)
    else q.set(k, v)
  })
  const qs = q.toString()
  const raw = `/${r.lang}${r.path === '/' ? '' : r.path}${qs ? '?' + qs : ''}`
  window.history.replaceState(null, '', '#' + raw)
  emit()
}

export function switchLang(lang: Lang) {
  const r = parse(snapshot)
  const qs = r.query.toString()
  navigateRaw(`/${lang}${r.path === '/' ? '' : r.path}${qs ? '?' + qs : ''}`, { force: true })
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
  lang: Lang
  children: ReactNode
}

export function Link({ to, lang, onClick, children, ...rest }: LinkProps) {
  const href = buildHref(lang, to)
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigateRaw(href.slice(1))
  }
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  )
}

/** Normalises an empty or language-less hash into a valid localized route. */
export function useCanonicalRoute() {
  useEffect(() => {
    const raw = readHash()
    const first = raw.split('/').filter(Boolean)[0]
    if (first !== 'en' && first !== 'ar') {
      const rest = raw === '/' ? '' : raw
      window.history.replaceState(null, '', `#/en${rest}`)
      emit()
    }
  }, [])
}
