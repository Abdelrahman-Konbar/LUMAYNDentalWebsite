import { l, type L } from '../lib/i18n'

export const days: { id: string; label: L }[] = [
  { id: 'flexible', label: l('Any day', 'أي يوم') },
  { id: 'mon', label: l('Monday', 'الاثنين') },
  { id: 'tue', label: l('Tuesday', 'الثلاثاء') },
  { id: 'wed', label: l('Wednesday', 'الأربعاء') },
  { id: 'thu', label: l('Thursday', 'الخميس') },
  { id: 'fri', label: l('Friday', 'الجمعة') },
  { id: 'sat', label: l('Saturday', 'السبت') },
  { id: 'sun', label: l('Sunday', 'الأحد') },
]

export const times: { id: string; label: L; hint: L }[] = [
  { id: 'flexible', label: l('Flexible', 'مرن'), hint: l('Any time', 'أي وقت') },
  { id: 'morning', label: l('Morning', 'صباحاً'), hint: l('Early in the day', 'في بداية اليوم') },
  { id: 'afternoon', label: l('Afternoon', 'بعد الظهر'), hint: l('Middle of the day', 'منتصف اليوم') },
  { id: 'evening', label: l('Evening', 'مساءً'), hint: l('Later in the day', 'في آخر اليوم') },
]

export type SampleContact = { id: string; name: L; email: string; phone: string; note: L }

export const sampleContacts: SampleContact[] = [
  { id: 'sara', name: l('Sara Al Hashimi', 'سارة الهاشمي'), email: 'sara.sample@example.com', phone: '+971 •• ••• ••21', note: l('Sample adult · Arabic & English', 'بالغة نموذجية · العربية والإنجليزية') },
  { id: 'omar', name: l('Omar Rahman', 'عمر رحمن'), email: 'omar.sample@example.com', phone: '+971 •• ••• ••48', note: l('Sample adult · English', 'بالغ نموذجي · الإنجليزية') },
  { id: 'priya', name: l('Priya Nair', 'بريا ناير'), email: 'priya.sample@example.com', phone: '+971 •• ••• ••63', note: l('Sample adult · English & Hindi', 'بالغة نموذجية · الإنجليزية والهندية') },
]

export const channels: { id: string; label: L; icon: 'mail' | 'chat' | 'phone' }[] = [
  { id: 'email', label: l('Email (sample)', 'بريد إلكتروني (نموذجي)'), icon: 'mail' },
  { id: 'sms', label: l('Text message (sample)', 'رسالة نصية (نموذجية)'), icon: 'chat' },
  { id: 'call', label: l('Phone call (sample)', 'مكالمة هاتفية (نموذجية)'), icon: 'phone' },
]
