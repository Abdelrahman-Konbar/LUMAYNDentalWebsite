import { l, type L } from '../lib/i18n'

export type Who = 'me' | 'child' | 'family'

export const whoOptions: { id: Who; label: L }[] = [
  { id: 'me', label: l('For me', 'لي') },
  { id: 'child', label: l('For my child', 'لطفلي') },
  { id: 'family', label: l('For my family', 'لعائلتي') },
]

export type Intent = {
  id: string
  label: L
  note: L
  families: string[]
  links: { to: string; label: L }[]
}

export const intents: Intent[] = [
  {
    id: 'routine',
    label: l('Keep up with routine care', 'الحفاظ على الرعاية الدورية'),
    note: l('People with this goal often start by browsing everyday care.', 'غالباً ما يبدأ أصحاب هذا الهدف بتصفح الرعاية اليومية.'),
    families: ['general'],
    links: [{ to: '/guide/first-visit', label: l('What a first visit is like', 'كيف تبدو الزيارة الأولى') }],
  },
  {
    id: 'refresh',
    label: l('Learn about refreshing my smile', 'التعرف على تجديد ابتسامتي'),
    note: l('Cosmetic information explains options; suitability is always assessed in person.', 'تشرح المعلومات التجميلية الخيارات، ويُقيّم مدى الملاءمة دائماً حضورياً.'),
    families: ['cosmetic'],
    links: [{ to: '/pricing', label: l('How cosmetic costs are estimated', 'كيف تُقدّر تكاليف التجميل') }],
  },
  {
    id: 'align',
    label: l('Explore straightening options', 'استكشاف خيارات التقويم'),
    note: l('Orthodontic pages describe common approaches and how assessments work.', 'تصف صفحات التقويم الأساليب الشائعة وكيف يجري التقييم.'),
    families: ['orthodontics'],
    links: [{ to: '/insurance', label: l('Coverage questions to ask', 'أسئلة عن التغطية') }],
  },
  {
    id: 'repair',
    label: l('Read about repairing or replacing teeth', 'القراءة عن ترميم الأسنان أو تعويضها'),
    note: l('These categories explain options that a clinician may discuss with you.', 'تشرح هذه الفئات خيارات قد يناقشها الطبيب معك.'),
    families: ['restorative', 'implants'],
    links: [{ to: '/guide/aftercare/preparing-questions', label: l('Preparing your questions', 'تحضير أسئلتك') }],
  },
  {
    id: 'child',
    label: l('Plan a visit for a child', 'التخطيط لزيارة طفل'),
    note: l('Pediatric pages explain how visits are paced around children.', 'تشرح صفحات الأطفال كيف تُضبط الزيارات حول راحة الطفل.'),
    families: ['pediatric'],
    links: [{ to: '/guide/first-visit', label: l('Comfort and first visits', 'الراحة والزيارات الأولى') }],
  },
  {
    id: 'nervous',
    label: l('Feel more at ease about visiting', 'الشعور براحة أكبر تجاه الزيارة'),
    note: l('Our comfort guide explains what to expect and what you can ask for.', 'يشرح دليل الراحة ما تتوقعه وما يمكنك طلبه.'),
    families: ['general'],
    links: [{ to: '/guide/first-visit', label: l('First visit & dental comfort', 'الزيارة الأولى والراحة') }],
  },
  {
    id: 'unsure',
    label: l('I’m not sure where to start', 'لست متأكداً من أين أبدأ'),
    note: l('A general consultation lets a clinician listen first. No category needed.', 'تتيح لك الاستشارة العامة أن يصغي إليك الطبيب أولاً، دون الحاجة لاختيار فئة.'),
    families: ['general'],
    links: [{ to: '/appointment?service=general-consultation', label: l('Request a general consultation', 'اطلب استشارة عامة') }],
  },
  {
    id: 'cost',
    label: l('Understand costs and coverage', 'فهم التكاليف والتغطية'),
    note: l('See how prices are structured and which coverage questions to ask.', 'تعرّف على بنية الأسعار وأسئلة التغطية التي يجدر طرحها.'),
    families: [],
    links: [
      { to: '/pricing', label: l('How pricing works', 'كيف تُحدد الأسعار') },
      { to: '/insurance', label: l('Insurance & payment', 'التأمين والدفع') },
    ],
  },
]
