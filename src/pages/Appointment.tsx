import { forwardRef, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang, type L } from '../lib/i18n'
import { navigate, useRoute } from '../lib/router'
import { ui } from '../lib/ui'
import useTitle from '../lib/useTitle'
import { useAppointment, type Draft } from '../lib/appointment'
import { families, getService, servicesOf, generalConsultation, GENERAL_CONSULTATION, getFamily } from '../data/care'
import { doctors, getDoctor, isCompatible, languages } from '../data/doctors'
import { specialties } from '../data/care'
import { channels, days, sampleContacts, times } from '../data/request'
import { EASE, EASE_ARC } from '../components/motion'
import { Breadcrumbs, ButtonLink, btnClass } from '../components/ui'
import { AlertIcon, ArrowIcon, ChatIcon, CheckIcon, InfoIcon, MailIcon, PhoneIcon } from '../components/Icons'

type Errors = Partial<Record<'service' | 'day' | 'time' | 'contact' | 'channel' | 'ack', string>>

export default function Appointment() {
  const { t, lang, dir } = useLang()
  const route = useRoute()
  const { draft, update, reset } = useAppointment()
  useTitle(t(ui.nav.appointment))
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState<string | null>(null)
  const [direction, setDirection] = useState(1)
  const [mode, setMode] = useState<'general' | 'specific' | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const submitting = useRef(false)
  const mounted = useRef(false)

  // Preselect context passed from treatment or doctor pages (still fully editable).
  useEffect(() => {
    if (mounted.current) return
    mounted.current = true
    const qs = route.query.get('service')
    const qd = route.query.get('doctor')
    const patch: Partial<Draft> = {}
    if (qs === GENERAL_CONSULTATION || getService(qs ?? undefined)) patch.service = qs
    if (qd && getDoctor(qd) && isCompatible(qd, patch.service ?? null)) patch.doctor = qd
    if (Object.keys(patch).length) update(patch)
    if (patch.service) setMode(patch.service === GENERAL_CONSULTATION ? 'general' : 'specific')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (draft.service) setMode(draft.service === GENERAL_CONSULTATION ? 'general' : 'specific')
  }, [draft.service])

  const set = (patch: Partial<Draft>) => update({ ...patch, touched: true })
  const clearErr = (k: keyof Errors) => setErrors((e) => ({ ...e, [k]: undefined }))

  const goStep = (step: 1 | 2 | 3) => {
    setDirection(step > draft.step ? 1 : -1)
    setErrors({})
    update({ step, status: draft.status === 'failure' ? 'editing' : draft.status })
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.setTimeout(() => headingRef.current?.focus({ preventScroll: true }), 380)
  }

  const focusFirstError = (errs: Errors) => {
    const first = Object.keys(errs)[0]
    if (first) window.setTimeout(() => document.getElementById(`field-${first}`)?.focus(), 30)
  }

  const validate1 = () => {
    const e: Errors = {}
    if (!draft.service) e.service = t({ en: 'Choose a service, or select a general consultation.', ar: 'اختر خدمة، أو حدد استشارة عامة.' })
    if (!draft.day) e.day = t({ en: 'Choose a preferred day, or “Any day”.', ar: 'اختر يوماً مفضلاً، أو «أي يوم».' })
    if (!draft.time) e.time = t({ en: 'Choose a time window, or “Flexible”.', ar: 'اختر فترة زمنية، أو «مرن».' })
    setErrors(e)
    focusFirstError(e)
    return Object.keys(e).length === 0
  }
  const validate2 = () => {
    const e: Errors = {}
    if (!draft.contact) e.contact = t({ en: 'Choose one of the sample contacts.', ar: 'اختر إحدى جهات الاتصال النموذجية.' })
    if (!draft.channel) e.channel = t({ en: 'Choose a sample contact method.', ar: 'اختر وسيلة تواصل نموذجية.' })
    setErrors(e)
    focusFirstError(e)
    return Object.keys(e).length === 0
  }

  const chooseService = (id: string) => {
    clearErr('service')
    if (draft.doctor && !isCompatible(draft.doctor, id)) {
      const d = getDoctor(draft.doctor)!
      setNotice(
        t({
          en: `${d.name.en} isn’t linked to that service in this concept, so your doctor preference was reset. You can choose another below.`,
          ar: `${d.name.ar} غير مرتبط بهذه الخدمة في هذا التصور، لذا أُعيد ضبط تفضيل الطبيب. يمكنك اختيار طبيب آخر أدناه.`,
        }),
      )
      set({ service: id, doctor: null })
    } else {
      setNotice(null)
      set({ service: id })
    }
  }

  const submit = () => {
    if (submitting.current || draft.status === 'submitting') return
    if (!draft.ack) {
      const e = { ack: t({ en: 'Please confirm you understand this is a demonstration.', ar: 'يرجى تأكيد أنك تدرك أن هذا عرض توضيحي.' }) }
      setErrors(e)
      focusFirstError(e)
      return
    }
    submitting.current = true
    update({ status: 'submitting' })
    window.setTimeout(() => {
      submitting.current = false
      if (draft.simulate === 'failure') {
        // Only the first attempt fails, so retry demonstrates recovery.
        update({ status: 'failure', simulate: 'success' })
      } else {
        update({ status: 'success', reference: 'DEMO-' + Math.random().toString(36).slice(2, 6).toUpperCase() })
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 1800)
  }

  const compatibleDocs = doctors.filter((d) => isCompatible(d.id, draft.service))
  const service = draft.service === GENERAL_CONSULTATION ? generalConsultation : getService(draft.service ?? undefined)
  const doctor = getDoctor(draft.doctor)
  const contact = sampleContacts.find((c) => c.id === draft.contact)
  const channel = channels.find((c) => c.id === draft.channel)
  const dayLabel = days.find((d) => d.id === draft.day)?.label
  const timeLabel = times.find((x) => x.id === draft.time)?.label

  const steps: { n: 1 | 2 | 3; label: L }[] = [
    { n: 1, label: { en: 'Preferences', ar: 'التفضيلات' } },
    { n: 2, label: { en: 'Contact', ar: 'التواصل' } },
    { n: 3, label: { en: 'Review', ar: 'المراجعة' } },
  ]

  const x = (v: number) => (dir === 'rtl' ? -v : v)
  const done = draft.status === 'success'

  if (done) {
    return (
      <Outcome>
        <Success
          reference={draft.reference ?? 'DEMO'}
          summary={[
            [t({ en: 'Visit', ar: 'الزيارة' }), service ? t(service.name) : ''],
            [t({ en: 'Doctor preference', ar: 'تفضيل الطبيب' }), doctor ? t(doctor.name) : t({ en: 'No preference', ar: 'بدون تفضيل' })],
            [t({ en: 'Preferred time', ar: 'الوقت المفضل' }), `${dayLabel ? t(dayLabel) : ''} · ${timeLabel ? t(timeLabel) : ''}`],
            [t({ en: 'Sample contact', ar: 'جهة الاتصال النموذجية' }), `${contact ? t(contact.name) : ''} · ${channel ? t(channel.label) : ''}`],
          ]}
          onNew={() => {
            reset()
            setMode(null)
            navigate(lang, '/appointment', { replace: true, force: true })
          }}
        />
      </Outcome>
    )
  }

  return (
    <section className="px-5 pb-24 pt-28 sm:px-8 md:pt-36 lg:px-14">
      <div className="mx-auto max-w-[1240px]">
        <Breadcrumbs items={[{ label: t(ui.nav.appointment) }]} />
        <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="h-section text-[clamp(2.2rem,4.6vw,3.8rem)] text-iris">{t({ en: 'Request a visit', ar: 'اطلب زيارة' })}</h1>
            <p className="mt-3 max-w-xl text-graphite/75">
              {t({ en: 'Three short steps. Everything stays editable until you send.', ar: 'ثلاث خطوات قصيرة، ويبقى كل شيء قابلاً للتعديل حتى الإرسال.' })}
            </p>
          </div>
          <button type="button" onClick={() => navigate(lang, '/')} className="self-start text-sm font-semibold text-iris/70 link-underline hover:text-iris md:self-auto">
            {t({ en: 'Cancel request', ar: 'إلغاء الطلب' })}
          </button>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-apricot/20 p-4 text-sm text-iris-deep">
          <InfoIcon size={18} className="mt-0.5 shrink-0" />
          <p>
            {t({
              en: 'Demonstration only. No real contact or medical details are collected, nothing is sent, and the draft is cleared when you leave or reload.',
              ar: 'عرض توضيحي فقط. لا تُجمع أي بيانات تواصل أو بيانات طبية حقيقية، ولا يُرسل أي شيء، وتُمسح المسودة عند المغادرة أو إعادة التحميل.',
            })}
          </p>
        </div>

        {/* Stepper */}
        <nav aria-label={t({ en: 'Request progress', ar: 'تقدّم الطلب' })} className="mt-10">
          <ol className="grid grid-cols-3 gap-2">
            {steps.map((s) => {
              const state = draft.step === s.n ? 'current' : draft.step > s.n ? 'done' : 'todo'
              const canGo = s.n < draft.step && draft.status !== 'submitting'
              return (
                <li key={s.n}>
                  <button
                    type="button"
                    disabled={!canGo}
                    onClick={() => canGo && goStep(s.n)}
                    aria-current={state === 'current' ? 'step' : undefined}
                    className="group w-full text-start disabled:cursor-default"
                  >
                    <span className="block h-1 overflow-hidden rounded-full bg-iris/10">
                      <motion.span className="block h-full rounded-full bg-iris" initial={false} animate={{ width: state === 'todo' ? '0%' : '100%' }} transition={{ duration: 0.6, ease: EASE }} />
                    </span>
                    <span className="mt-3 flex items-center gap-2 text-sm">
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold transition-colors ${
                          state === 'done' ? 'bg-iris text-porcelain' : state === 'current' ? 'bg-apricot text-iris-deep' : 'bg-iris/10 text-iris/60'
                        }`}
                      >
                        {state === 'done' ? <CheckIcon size={13} /> : s.n}
                      </span>
                      <span className={`font-semibold ${state === 'todo' ? 'text-iris/50' : 'text-iris'} ${canGo ? 'group-hover:underline' : ''}`}>{t(s.label)}</span>
                      <span className="sr-only">
                        {state === 'done' ? t({ en: '(completed, edit)', ar: '(مكتملة، تعديل)' }) : state === 'current' ? t({ en: '(current)', ar: '(الحالية)' }) : ''}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {Object.values(errors).some(Boolean) && (
              <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl border border-apricot-deep/40 bg-apricot/15 p-4 text-sm text-iris-deep">
                <AlertIcon size={18} className="mt-0.5 shrink-0 text-apricot-deep" />
                <div>
                  <p className="font-semibold">{t({ en: 'A few details are needed before continuing:', ar: 'نحتاج إلى بعض التفاصيل قبل المتابعة:' })}</p>
                  <ul className="mt-1 list-disc ps-5">
                    {Object.entries(errors)
                      .filter(([, v]) => v)
                      .map(([k, v]) => (
                        <li key={k}>
                          <a href={`#field-${k}`} onClick={(e) => { e.preventDefault(); document.getElementById(`field-${k}`)?.focus() }} className="underline">
                            {v}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            )}

            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={draft.step + (draft.status === 'failure' ? '-f' : '')}
                initial={{ opacity: 0, x: x(24 * direction) }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: x(-24 * direction) }}
                transition={{ duration: 0.32, ease: EASE }}
              >
                {draft.status === 'failure' ? (
                  <Failure onRetry={submit} onEdit={() => goStep(1)} />
                ) : draft.step === 1 ? (
                  <div className="space-y-12">
                    <StepHeading ref={headingRef} n={1} title={t({ en: 'What would you like to request?', ar: 'ما الذي تودّ طلبه؟' })} />

                    {/* Service */}
                    <fieldset aria-describedby={errors.service ? 'err-service' : undefined}>
                      <legend className="text-lg font-semibold text-iris">
                        {t({ en: 'Visit type', ar: 'نوع الزيارة' })} <span className="text-apricot-deep">*</span>
                      </legend>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" id="field-service" tabIndex={-1} aria-label={t({ en: 'Visit type', ar: 'نوع الزيارة' })}>
                        <ChoiceCard
                          selected={mode === 'general'}
                          onSelect={() => {
                            setMode('general')
                            chooseService(GENERAL_CONSULTATION)
                          }}
                          title={t(generalConsultation.name)}
                          text={t({ en: 'Not sure what you need? A clinician listens first. No doctor needed.', ar: 'لست متأكداً مما تحتاجه؟ يصغي إليك الطبيب أولاً، دون الحاجة لاختيار طبيب.' })}
                          tag={t({ en: 'Simplest start', ar: 'أبسط بداية' })}
                        />
                        <ChoiceCard
                          selected={mode === 'specific'}
                          onSelect={() => {
                            setMode('specific')
                            if (draft.service === GENERAL_CONSULTATION) set({ service: null })
                          }}
                          title={t({ en: 'A specific service', ar: 'خدمة محددة' })}
                          text={t({ en: 'Choose from the 18 example services across six families.', ar: 'اختر من بين ١٨ خدمة نموذجية ضمن ست فئات.' })}
                        />
                      </div>
                      <AnimatePresence initial={false}>
                        {mode === 'specific' && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                            <div className="mt-5 space-y-5 rounded-[24px] bg-mist/40 p-4 sm:p-6">
                              {families.map((f) => (
                                <div key={f.id}>
                                  <p className="text-xs font-bold text-iris/60">{t(f.name)}</p>
                                  <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={t(f.name)}>
                                    {servicesOf(f.id).map((s) => {
                                      const on = draft.service === s.id
                                      return (
                                        <button
                                          key={s.id}
                                          type="button"
                                          role="radio"
                                          aria-checked={on}
                                          onClick={() => chooseService(s.id)}
                                          className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${on ? 'bg-iris text-porcelain' : 'bg-porcelain text-iris ring-1 ring-iris/10 hover:ring-iris/40'}`}
                                        >
                                          {on && <CheckIcon size={13} className="-ms-1 me-1.5 inline" />}
                                          {t(s.name)}
                                        </button>
                                      )
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <FieldError id="err-service" msg={errors.service} />
                    </fieldset>

                    {/* Doctor */}
                    <fieldset>
                      <legend className="text-lg font-semibold text-iris">
                        {t({ en: 'Doctor preference', ar: 'تفضيل الطبيب' })} <span className="text-sm font-normal text-muted">({t({ en: 'optional', ar: 'اختياري' })})</span>
                      </legend>
                      <p className="mt-1 text-sm text-muted">
                        {draft.service && draft.service !== GENERAL_CONSULTATION
                          ? t({ en: 'Showing clinicians linked to your chosen service.', ar: 'يُعرض الأطباء المرتبطون بالخدمة التي اخترتها.' })
                          : t({ en: 'Any clinician can be preferred for a general consultation.', ar: 'يمكن تفضيل أي طبيب للاستشارة العامة.' })}
                      </p>
                      <AnimatePresence>
                        {notice && (
                          <motion.div role="status" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 flex items-start gap-3 rounded-2xl bg-mist p-4 text-sm text-iris">
                            <InfoIcon size={18} className="mt-0.5 shrink-0" />
                            <p className="flex-1">{notice}</p>
                            <button type="button" onClick={() => setNotice(null)} className="text-xs font-semibold underline">
                              {t({ en: 'Dismiss', ar: 'إخفاء' })}
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <motion.div layout className="mt-4 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label={t({ en: 'Doctor preference', ar: 'تفضيل الطبيب' })}>
                        <DocOption selected={!draft.doctor} onSelect={() => set({ doctor: null })} name={t({ en: 'No preference', ar: 'بدون تفضيل' })} sub={t({ en: 'The clinic would match you', ar: 'ستتولى العيادة الترتيب' })} />
                        <AnimatePresence mode="popLayout">
                          {compatibleDocs.map((d) => (
                            <motion.div key={d.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, ease: EASE }}>
                              <DocOption
                                selected={draft.doctor === d.id}
                                onSelect={() => {
                                  setNotice(null)
                                  set({ doctor: d.id })
                                }}
                                name={t(d.name)}
                                sub={`${t(specialties[d.specialty])} · ${d.languages.map((x) => t(languages[x])).join(', ')}`}
                                img={d.image}
                              />
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </motion.div>
                    </fieldset>

                    {/* Day */}
                    <fieldset aria-describedby={errors.day ? 'err-day' : undefined}>
                      <legend className="text-lg font-semibold text-iris">
                        {t({ en: 'Preferred day', ar: 'اليوم المفضل' })} <span className="text-apricot-deep">*</span>
                      </legend>
                      <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" id="field-day" tabIndex={-1} aria-label={t({ en: 'Preferred day', ar: 'اليوم المفضل' })}>
                        {days.map((d) => (
                          <Pill key={d.id} selected={draft.day === d.id} onSelect={() => { clearErr('day'); set({ day: d.id }) }}>
                            {t(d.label)}
                          </Pill>
                        ))}
                      </div>
                      <FieldError id="err-day" msg={errors.day} />
                    </fieldset>

                    {/* Time */}
                    <fieldset aria-describedby={errors.time ? 'err-time' : undefined}>
                      <legend className="text-lg font-semibold text-iris">
                        {t({ en: 'Time window', ar: 'الفترة الزمنية' })} <span className="text-apricot-deep">*</span>
                      </legend>
                      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" id="field-time" tabIndex={-1} aria-label={t({ en: 'Time window', ar: 'الفترة الزمنية' })}>
                        {times.map((tm) => {
                          const on = draft.time === tm.id
                          return (
                            <button
                              key={tm.id}
                              type="button"
                              role="radio"
                              aria-checked={on}
                              onClick={() => { clearErr('time'); set({ time: tm.id }) }}
                              className={`rounded-2xl p-4 text-start transition-all duration-300 ${on ? 'bg-iris text-porcelain' : 'bg-porcelain text-iris ring-1 ring-iris/12 hover:ring-iris/40'}`}
                            >
                              <span className="block font-semibold">{t(tm.label)}</span>
                              <span className={`mt-0.5 block text-xs ${on ? 'text-porcelain/70' : 'text-muted'}`}>{t(tm.hint)}</span>
                            </button>
                          )
                        })}
                      </div>
                      <FieldError id="err-time" msg={errors.time} />
                      <p className="mt-4 text-sm text-muted">
                        {t({ en: 'These are preferences, not available appointments. No schedule is shown because none exists.', ar: 'هذه تفضيلات وليست مواعيد متاحة. لا يُعرض جدول لأنه غير موجود.' })}
                      </p>
                    </fieldset>

                    <StepNav onNext={() => validate1() && goStep(2)} />
                  </div>
                ) : draft.step === 2 ? (
                  <div className="space-y-12">
                    <StepHeading ref={headingRef} n={2} title={t({ en: 'Who should the clinic contact?', ar: 'بمن تتواصل العيادة؟' })} />
                    <p className="-mt-6 max-w-xl text-graphite/75">
                      {t({ en: 'To protect your privacy, this demo only uses fictional sample adults. Please do not enter real details anywhere.', ar: 'حفاظاً على خصوصيتك، يستخدم هذا العرض بالغين نموذجيين خياليين فقط. يرجى عدم إدخال أي بيانات حقيقية.' })}
                    </p>
                    <fieldset aria-describedby={errors.contact ? 'err-contact' : undefined}>
                      <legend className="text-lg font-semibold text-iris">
                        {t({ en: 'Sample contact', ar: 'جهة اتصال نموذجية' })} <span className="text-apricot-deep">*</span>
                      </legend>
                      <div className="mt-4 grid gap-3 md:grid-cols-3" role="radiogroup" id="field-contact" tabIndex={-1} aria-label={t({ en: 'Sample contact', ar: 'جهة اتصال نموذجية' })}>
                        {sampleContacts.map((c) => {
                          const on = draft.contact === c.id
                          return (
                            <button
                              key={c.id}
                              type="button"
                              role="radio"
                              aria-checked={on}
                              onClick={() => { clearErr('contact'); set({ contact: c.id }) }}
                              className={`relative rounded-[22px] p-5 text-start transition-all duration-300 ${on ? 'bg-iris text-porcelain' : 'bg-porcelain text-iris ring-1 ring-iris/12 hover:ring-iris/40'}`}
                            >
                              <span className={`grid h-11 w-11 place-items-center rounded-full text-lg font-semibold ${on ? 'bg-apricot text-iris-deep' : 'bg-mist text-iris'}`}>{t(c.name).charAt(0)}</span>
                              <span className="mt-4 block font-semibold">{t(c.name)}</span>
                              <span className={`mt-1 block text-xs ${on ? 'text-porcelain/70' : 'text-muted'}`}>{t(c.note)}</span>
                              <span dir="ltr" className={`mt-3 block text-xs ${on ? 'text-porcelain/80' : 'text-graphite/70'}`}>{c.email}</span>
                              <span dir="ltr" className={`block text-xs ${on ? 'text-porcelain/80' : 'text-graphite/70'}`}>{c.phone}</span>
                              {on && <CheckIcon size={18} className="absolute end-5 top-5 text-apricot" />}
                            </button>
                          )
                        })}
                      </div>
                      <FieldError id="err-contact" msg={errors.contact} />
                    </fieldset>
                    <fieldset aria-describedby={errors.channel ? 'err-channel' : undefined}>
                      <legend className="text-lg font-semibold text-iris">
                        {t({ en: 'Contact method', ar: 'وسيلة التواصل' })} <span className="text-apricot-deep">*</span>
                      </legend>
                      <div className="mt-4 grid gap-2 sm:grid-cols-3" role="radiogroup" id="field-channel" tabIndex={-1} aria-label={t({ en: 'Contact method', ar: 'وسيلة التواصل' })}>
                        {channels.map((c) => {
                          const on = draft.channel === c.id
                          const Icon = c.icon === 'mail' ? MailIcon : c.icon === 'chat' ? ChatIcon : PhoneIcon
                          return (
                            <button
                              key={c.id}
                              type="button"
                              role="radio"
                              aria-checked={on}
                              onClick={() => { clearErr('channel'); set({ channel: c.id }) }}
                              className={`flex items-center gap-3 rounded-2xl p-4 text-start font-semibold transition-all duration-300 ${on ? 'bg-iris text-porcelain' : 'bg-porcelain text-iris ring-1 ring-iris/12 hover:ring-iris/40'}`}
                            >
                              <Icon size={18} />
                              {t(c.label)}
                            </button>
                          )
                        })}
                      </div>
                      <FieldError id="err-channel" msg={errors.channel} />
                    </fieldset>
                    <StepNav onBack={() => goStep(1)} onNext={() => validate2() && goStep(3)} />
                  </div>
                ) : (
                  <div className="space-y-10">
                    <StepHeading ref={headingRef} n={3} title={t({ en: 'Review and send', ar: 'راجع وأرسل' })} />
                    <dl className="divide-y divide-iris/10 overflow-hidden rounded-[26px] bg-porcelain ring-1 ring-iris/10">
                      <ReviewRow label={t({ en: 'Visit', ar: 'الزيارة' })} value={service ? t(service.name) : '—'} onEdit={() => goStep(1)} />
                      <ReviewRow label={t({ en: 'Doctor preference', ar: 'تفضيل الطبيب' })} value={doctor ? t(doctor.name) : t({ en: 'No preference', ar: 'بدون تفضيل' })} onEdit={() => goStep(1)} />
                      <ReviewRow label={t({ en: 'Preferred day & time', ar: 'اليوم والوقت المفضلان' })} value={`${dayLabel ? t(dayLabel) : '—'} · ${timeLabel ? t(timeLabel) : '—'}`} onEdit={() => goStep(1)} />
                      <ReviewRow label={t({ en: 'Sample contact', ar: 'جهة الاتصال النموذجية' })} value={contact ? t(contact.name) : '—'} onEdit={() => goStep(2)} />
                      <ReviewRow label={t({ en: 'Contact method', ar: 'وسيلة التواصل' })} value={channel ? t(channel.label) : '—'} onEdit={() => goStep(2)} />
                    </dl>

                    <fieldset className="rounded-[22px] border border-dashed border-iris/25 p-5">
                      <legend className="px-2 text-sm font-semibold text-iris">{t({ en: 'Demo control', ar: 'التحكم في العرض' })}</legend>
                      <p className="text-sm text-muted">{t({ en: 'Choose how this simulated send behaves.', ar: 'اختر كيف يتصرف هذا الإرسال المحاكى.' })}</p>
                      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={t({ en: 'Simulated outcome', ar: 'النتيجة المحاكاة' })}>
                        <Pill selected={draft.simulate === 'success'} onSelect={() => update({ simulate: 'success' })}>
                          {t({ en: 'Simulate success', ar: 'محاكاة النجاح' })}
                        </Pill>
                        <Pill selected={draft.simulate === 'failure'} onSelect={() => update({ simulate: 'failure' })}>
                          {t({ en: 'Simulate a failed first attempt', ar: 'محاكاة فشل المحاولة الأولى' })}
                        </Pill>
                      </div>
                    </fieldset>

                    <div>
                      <label className="flex cursor-pointer items-start gap-4 rounded-[22px] bg-mist/50 p-5">
                        <input
                          id="field-ack"
                          type="checkbox"
                          checked={draft.ack}
                          onChange={(e) => { clearErr('ack'); set({ ack: e.target.checked }) }}
                          aria-describedby={errors.ack ? 'err-ack' : undefined}
                          aria-invalid={!!errors.ack}
                          className="mt-1 h-5 w-5 shrink-0 accent-[#352C46]"
                        />
                        <span className="text-iris">
                          {t({
                            en: 'I understand this is a demonstration. No clinic will be contacted and no real appointment will be booked.',
                            ar: 'أدرك أن هذا عرض توضيحي، ولن يُتواصل مع أي عيادة ولن يُحجز أي موعد حقيقي.',
                          })}
                        </span>
                      </label>
                      <FieldError id="err-ack" msg={errors.ack} />
                    </div>

                    <div className="flex flex-col-reverse gap-3 border-t border-iris/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                      <button type="button" onClick={() => goStep(2)} disabled={draft.status === 'submitting'} className={btnClass('ghost')}>
                        <ArrowIcon size={16} className="-scale-x-100 rtl:scale-x-100" /> {t(ui.common.back)}
                      </button>
                      <button type="button" onClick={submit} disabled={draft.status === 'submitting'} aria-busy={draft.status === 'submitting'} className={`${btnClass('primary', 'lg')} min-w-[240px]`}>
                        {draft.status === 'submitting' ? (
                          <>
                            <motion.span aria-hidden="true" className="block h-5 w-5 rounded-full border-2 border-porcelain/30 border-t-porcelain" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }} />
                            {t({ en: 'Sending demo request…', ar: 'جارٍ إرسال الطلب التجريبي…' })}
                          </>
                        ) : (
                          <>
                            {t({ en: 'Send demo request', ar: 'أرسل الطلب التجريبي' })}
                            <ArrowIcon size={18} />
                          </>
                        )}
                      </button>
                    </div>
                    <p className="sr-only" aria-live="assertive">
                      {draft.status === 'submitting' ? t({ en: 'Sending demo request', ar: 'جارٍ إرسال الطلب التجريبي' }) : ''}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Live summary */}
          <aside className="lg:col-span-4" aria-label={t({ en: 'Your request so far', ar: 'طلبك حتى الآن' })}>
            <div className="rounded-[28px] bg-iris p-7 text-porcelain on-dark lg:sticky lg:top-28">
              <p className="eyebrow text-apricot">{t({ en: 'Your request', ar: 'طلبك' })}</p>
              <ul className="mt-6 space-y-5">
                <SummaryItem label={t({ en: 'Visit', ar: 'الزيارة' })} value={service ? t(service.name) : null} sub={draft.service && draft.service !== GENERAL_CONSULTATION ? t(getFamily(getService(draft.service)?.family)?.name ?? { en: '', ar: '' }) : undefined} />
                <SummaryItem label={t({ en: 'Doctor', ar: 'الطبيب' })} value={doctor ? t(doctor.name) : t({ en: 'No preference', ar: 'بدون تفضيل' })} />
                <SummaryItem label={t({ en: 'When', ar: 'الموعد المفضل' })} value={dayLabel || timeLabel ? `${dayLabel ? t(dayLabel) : '—'} · ${timeLabel ? t(timeLabel) : '—'}` : null} />
                <SummaryItem label={t({ en: 'Contact', ar: 'التواصل' })} value={contact ? `${t(contact.name)}${channel ? ' · ' + t(channel.label) : ''}` : null} />
              </ul>
              <p className="mt-8 border-t border-porcelain/12 pt-5 text-xs leading-relaxed text-porcelain/60">
                {t({ en: 'Held in this browser tab’s memory only. Nothing is stored or transmitted.', ar: 'محفوظ في ذاكرة علامة التبويب هذه فقط، ولا يُخزّن أو يُرسل أي شيء.' })}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* ───────── building blocks ───────── */


const StepHeading = forwardRef<HTMLHeadingElement, { n: number; title: string }>(function StepHeading({ n, title }, ref) {
  const { t } = useLang()
  return (
    <div>
      <p className="text-sm font-semibold text-apricot-deep">
        {t({ en: 'Step', ar: 'الخطوة' })} {n} / 3
      </p>
      <h2 ref={ref} tabIndex={-1} className="h-section mt-2 text-[clamp(1.7rem,3vw,2.4rem)] text-iris outline-none">
        {title}
      </h2>
    </div>
  )
})

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p id={id} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex items-center gap-2 text-sm font-semibold text-apricot-deep">
          <AlertIcon size={16} /> {msg}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

function ChoiceCard({ selected, onSelect, title, text, tag }: { selected: boolean; onSelect: () => void; title: string; text: string; tag?: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`relative flex h-full flex-col rounded-[24px] p-6 text-start transition-all duration-300 ${selected ? 'bg-iris text-porcelain shadow-[0_20px_40px_-24px_rgba(53,44,70,0.7)]' : 'bg-porcelain text-iris ring-1 ring-iris/12 hover:ring-iris/40'}`}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="text-lg font-semibold">{title}</span>
        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${selected ? 'border-apricot bg-apricot text-iris-deep' : 'border-iris/25'}`}>
          {selected && <CheckIcon size={13} />}
        </span>
      </span>
      <span className={`mt-2 text-sm ${selected ? 'text-porcelain/75' : 'text-graphite/70'}`}>{text}</span>
      {tag && <span className={`mt-4 text-xs font-semibold ${selected ? 'text-apricot' : 'text-apricot-deep'}`}>{tag}</span>}
    </button>
  )
}

function DocOption({ selected, onSelect, name, sub, img }: { selected: boolean; onSelect: () => void; name: string; sub: string; img?: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex h-full w-full items-center gap-3 rounded-2xl p-3 text-start transition-all duration-300 ${selected ? 'bg-iris text-porcelain' : 'bg-porcelain text-iris ring-1 ring-iris/12 hover:ring-iris/40'}`}
    >
      {img ? (
        <img src={img} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover object-top" />
      ) : (
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${selected ? 'bg-apricot text-iris-deep' : 'bg-mist'}`}>
          <CheckIcon size={16} />
        </span>
      )}
      <span className="min-w-0">
        <span className="block font-semibold">{name}</span>
        <span className={`block truncate text-xs ${selected ? 'text-porcelain/70' : 'text-muted'}`}>{sub}</span>
      </span>
    </button>
  )
}

function Pill({ selected, onSelect, children }: { selected: boolean; onSelect: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${selected ? 'bg-iris text-porcelain' : 'bg-porcelain text-iris ring-1 ring-iris/12 hover:ring-iris/40'}`}
    >
      {children}
    </button>
  )
}

function StepNav({ onBack, onNext }: { onBack?: () => void; onNext: () => void }) {
  const { t } = useLang()
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-iris/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
      {onBack ? (
        <button type="button" onClick={onBack} className={btnClass('ghost')}>
          <ArrowIcon size={16} className="-scale-x-100 rtl:scale-x-100" /> {t(ui.common.back)}
        </button>
      ) : (
        <span />
      )}
      <button type="button" onClick={onNext} className={btnClass('primary', 'lg')}>
        {t(ui.common.next)} <ArrowIcon size={18} />
      </button>
    </div>
  )
}

function ReviewRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  const { t } = useLang()
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-5">
      <div>
        <dt className="text-xs font-semibold text-muted">{label}</dt>
        <dd className="mt-1 font-semibold text-iris">{value}</dd>
      </div>
      <button type="button" onClick={onEdit} className="shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold text-iris ring-1 ring-iris/15 hover:bg-mist" aria-label={`${t(ui.common.edit)}: ${label}`}>
        {t(ui.common.edit)}
      </button>
    </div>
  )
}

function SummaryItem({ label, value, sub }: { label: string; value: string | null; sub?: string }) {
  return (
    <li>
      <p className="text-xs text-porcelain/55">{label}</p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p key={value ?? 'none'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className={`mt-1 font-semibold ${value ? 'text-porcelain' : 'text-porcelain/35'}`}>
          {value ?? '—'}
        </motion.p>
      </AnimatePresence>
      {sub && <p className="text-xs text-porcelain/55">{sub}</p>}
    </li>
  )
}

function Outcome({ children }: { children: ReactNode }) {
  return <section className="px-5 pb-24 pt-28 sm:px-8 md:pt-36 lg:px-14">{children}</section>
}

function Failure({ onRetry, onEdit }: { onRetry: () => void; onEdit: () => void }) {
  const { t } = useLang()
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <div role="alert" className="rounded-[30px] bg-stone p-8 md:p-12">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-apricot/40 text-iris-deep">
        <AlertIcon size={26} />
      </span>
      <h2 ref={ref} tabIndex={-1} className="h-section mt-6 text-[clamp(1.8rem,3vw,2.6rem)] text-iris outline-none">
        {t({ en: 'Your demo request didn’t go through.', ar: 'لم يكتمل إرسال طلبك التجريبي.' })}
      </h2>
      <p className="mt-4 max-w-xl text-graphite/80">
        {t({
          en: 'This failure was simulated so you can see how recovery works. Your selections are safe — try again, or review your details first.',
          ar: 'تمت محاكاة هذا الفشل لتوضيح طريقة الاستعادة. اختياراتك محفوظة، أعد المحاولة أو راجع تفاصيلك أولاً.',
        })}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={onRetry} className={btnClass('primary', 'lg')}>
          {t({ en: 'Try again', ar: 'أعد المحاولة' })}
        </button>
        <button type="button" onClick={onEdit} className={btnClass('secondary', 'lg')}>
          {t({ en: 'Review my request', ar: 'راجع طلبي' })}
        </button>
      </div>
    </div>
  )
}

function Success({ reference, summary, onNew }: { reference: string; summary: [string, string][]; onNew: () => void }) {
  const { t } = useLang()
  const ref = useRef<HTMLHeadingElement>(null)
  useEffect(() => ref.current?.focus(), [])
  return (
    <div className="mx-auto max-w-[1100px]">
      <div className="on-dark relative overflow-hidden rounded-[40px] bg-iris px-6 py-14 text-porcelain sm:px-12 md:py-20">
        <svg aria-hidden="true" viewBox="0 0 600 340" className="pointer-events-none absolute -end-20 -top-10 w-[560px] opacity-50">
          <motion.path d="M40 90 C 110 270, 330 300, 470 150" stroke="#E8AE92" strokeWidth="2" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: EASE_ARC, delay: 0.2 }} />
          <motion.path d="M300 190 C 380 40, 520 20, 570 190" stroke="#E4DFEE" strokeWidth="2" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, ease: EASE_ARC, delay: 0.6 }} />
        </svg>
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }} className="relative grid h-16 w-16 place-items-center rounded-full bg-apricot text-iris-deep">
          <CheckIcon size={30} />
        </motion.span>
        <h1 ref={ref} tabIndex={-1} className="display relative mt-8 max-w-3xl text-[clamp(2.4rem,5vw,4.4rem)] outline-none">
          {t({ en: 'Demo request received.', ar: 'تم استلام الطلب التجريبي.' })}
        </h1>
        <p className="relative mt-6 max-w-2xl rounded-2xl bg-porcelain/10 p-5 text-lg leading-relaxed ring-1 ring-porcelain/15">
          <strong className="font-semibold text-apricot">{t({ en: 'No clinic was contacted and no real appointment was booked.', ar: 'لم يُتواصل مع أي عيادة ولم يُحجز أي موعد حقيقي.' })}</strong>{' '}
          {t({ en: 'In a real service, the clinic would confirm availability with you directly.', ar: 'في الخدمة الحقيقية، ستؤكد العيادة التوافر معك مباشرة.' })}
        </p>
        <p className="relative mt-6 text-sm text-porcelain/60">
          {t({ en: 'Demo reference', ar: 'المرجع التجريبي' })}: <span dir="ltr" className="font-mono text-porcelain">{reference}</span>
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <dl className="divide-y divide-iris/10 rounded-[28px] ring-1 ring-iris/10 lg:col-span-5">
          {summary.map(([k, v]) => (
            <div key={k} className="px-6 py-4">
              <dt className="text-xs font-semibold text-muted">{k}</dt>
              <dd className="mt-1 font-semibold text-iris">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="lg:col-span-7">
          <h2 className="h-section text-2xl text-iris">{t({ en: 'Meaningful next steps', ar: 'خطوات تالية مفيدة' })}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { to: '/guide/first-visit', title: t({ en: 'Prepare for a first visit', ar: 'استعد للزيارة الأولى' }) },
              { to: '/guide/aftercare/preparing-questions', title: t({ en: 'Write down your questions', ar: 'دوّن أسئلتك' }) },
              { to: '/insurance', title: t({ en: 'Check coverage questions', ar: 'راجع أسئلة التغطية' }) },
              { to: '/', title: t({ en: 'Return home', ar: 'العودة للرئيسية' }) },
            ].map((n, i) => (
              <motion.li key={n.to} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.4 + i * 0.07 }}>
                <ButtonLink to={n.to} variant="secondary" className="w-full !justify-between">
                  {n.title}
                </ButtonLink>
              </motion.li>
            ))}
          </ul>
          <button type="button" onClick={onNew} className="mt-6 text-sm font-semibold text-iris link-underline">
            {t({ en: 'Start a new demo request', ar: 'ابدأ طلباً تجريبياً جديداً' })}
          </button>
        </div>
      </div>
    </div>
  )
}
