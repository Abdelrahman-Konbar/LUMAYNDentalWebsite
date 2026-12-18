import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export type Status = 'editing' | 'submitting' | 'success' | 'failure'

export type Draft = {
  service: string | null
  doctor: string | null
  day: string | null
  time: string | null
  contact: string | null
  channel: string | null
  ack: boolean
  step: 1 | 2 | 3
  status: Status
  simulate: 'success' | 'failure'
  reference: string | null
  touched: boolean
}

export const emptyDraft: Draft = {
  service: null,
  doctor: null,
  day: null,
  time: null,
  contact: null,
  channel: null,
  ack: false,
  step: 1,
  status: 'editing',
  simulate: 'success',
  reference: null,
  touched: false,
}

type Ctx = {
  draft: Draft
  update: (patch: Partial<Draft>) => void
  reset: () => void
  dirty: boolean
}

const AppointmentContext = createContext<Ctx | null>(null)

/** Demo request draft. Held in memory only: never persisted, cleared on leave or reload. */
export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const update = useCallback((patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch })), [])
  const reset = useCallback(() => setDraft(emptyDraft), [])
  // Only user edits count; context preselected from another page does not trigger the exit prompt.
  const dirty = draft.touched && draft.status !== 'success'
  const value = useMemo(() => ({ draft, update, reset, dirty }), [draft, update, reset, dirty])
  return <AppointmentContext.Provider value={value}>{children}</AppointmentContext.Provider>
}

export function useAppointment() {
  const ctx = useContext(AppointmentContext)
  if (!ctx) throw new Error('useAppointment must be used inside AppointmentProvider')
  return ctx
}
