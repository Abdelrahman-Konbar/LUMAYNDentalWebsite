import { l, type L, type LList } from '../lib/i18n'
import type { SpecialtyId } from './care'
import noura from '../assets/img/dr-noura.jpg'
import arjun from '../assets/img/dr-arjun.jpg'
import layla from '../assets/img/dr-layla.jpg'
import karim from '../assets/img/dr-karim.jpg'
import maria from '../assets/img/dr-maria.jpg'
import daniel from '../assets/img/dr-daniel.jpg'

export type LanguageId = 'ar' | 'en' | 'fr' | 'hi' | 'tl'

export const languages: Record<LanguageId, L> = {
  ar: l('Arabic', 'العربية'),
  en: l('English', 'الإنجليزية'),
  fr: l('French', 'الفرنسية'),
  hi: l('Hindi', 'الهندية'),
  tl: l('Tagalog', 'التاغالوغية'),
}

export type Doctor = {
  id: string
  name: L
  first: L
  specialty: SpecialtyId
  languages: LanguageId[]
  image: string
  tagline: L
  bio: L
  approach: L
  focus: LList
  services: string[]
}

export const doctors: Doctor[] = [
  {
    id: 'noura-almansoori',
    name: l('Dr. Noura Al Mansoori', 'د. نورة المنصوري'),
    first: l('Dr. Noura', 'د. نورة'),
    specialty: 'general',
    languages: ['ar', 'en'],
    image: noura,
    tagline: l('Prevention, explained without jargon.', 'الوقاية، بشرح خالٍ من المصطلحات المعقدة.'),
    bio: l(
      'In this concept, Dr. Noura leads everyday care at LUMAYN: check-ups, cleanings and the conversations that help patients feel in control of their routine.',
      'في هذا التصور، تقود د. نورة الرعاية اليومية في لوماين: الفحوص الدورية والتنظيف والمحادثات التي تساعد المرضى على الشعور بالسيطرة على روتينهم.',
    ),
    approach: l('“I would rather spend five more minutes explaining than leave someone guessing.”', '«أفضّل أن أقضي خمس دقائق إضافية في الشرح على أن أترك أحداً يخمّن.»'),
    focus: {
      en: ['Routine check-ups', 'Preventive care plans', 'Patients returning after a long break'],
      ar: ['الفحوص الدورية', 'خطط الرعاية الوقائية', 'المرضى العائدون بعد انقطاع طويل'],
    },
    services: ['check-up', 'cleaning', 'fillings', 'root-canal', 'extraction'],
  },
  {
    id: 'arjun-mehta',
    name: l('Dr. Arjun Mehta', 'د. أرجون ميهتا'),
    first: l('Dr. Arjun', 'د. أرجون'),
    specialty: 'cosmetic',
    languages: ['en', 'hi'],
    image: arjun,
    tagline: l('Cosmetic choices, never cosmetic pressure.', 'خيارات تجميلية، دون ضغط تجميلي.'),
    bio: l(
      'This example profile represents LUMAYN’s cosmetic conversations: listening first, showing realistic options and respecting a patient’s decision to wait.',
      'يمثل هذا الملف التعريفي النموذجي محادثات لوماين التجميلية: الإصغاء أولاً، وعرض خيارات واقعية، واحترام قرار المريض بالتريث.',
    ),
    approach: l('“The best cosmetic plan is the one you fully understand.”', '«أفضل خطة تجميلية هي تلك التي تفهمها تماماً.»'),
    focus: {
      en: ['Smile consultations', 'Whitening suitability', 'Veneer planning conversations'],
      ar: ['استشارات الابتسامة', 'تقييم ملاءمة التبييض', 'محادثات التخطيط للقشور التجميلية'],
    },
    services: ['smile-consultation', 'whitening', 'veneers'],
  },
  {
    id: 'layla-haddad',
    name: l('Dr. Layla Haddad', 'د. ليلى حداد'),
    first: l('Dr. Layla', 'د. ليلى'),
    specialty: 'orthodontics',
    languages: ['ar', 'en', 'fr'],
    image: layla,
    tagline: l('Alignment journeys, step by visible step.', 'رحلة تقويم، خطوة واضحة تلو الأخرى.'),
    bio: l(
      'A fictional profile illustrating orthodontic care at LUMAYN, where teens and adults explore braces and aligners with clear timelines and honest expectations.',
      'ملف تعريفي خيالي يوضح رعاية التقويم في لوماين، حيث يستكشف المراهقون والبالغون التقويم الثابت والشفاف بمدد واضحة وتوقعات صادقة.',
    ),
    approach: l('“Teenagers deserve explanations too, not just their parents.”', '«المراهقون يستحقون الشرح أيضاً، لا آباؤهم فقط.»'),
    focus: {
      en: ['Orthodontic assessments', 'Clear aligners for adults', 'Braces for teens'],
      ar: ['التقييمات التقويمية', 'التقويم الشفاف للبالغين', 'التقويم الثابت للمراهقين'],
    },
    services: ['orthodontic-assessment', 'braces', 'clear-aligners'],
  },
  {
    id: 'karim-fawzy',
    name: l('Dr. Karim Fawzy', 'د. كريم فوزي'),
    first: l('Dr. Karim', 'د. كريم'),
    specialty: 'surgery',
    languages: ['ar', 'en'],
    image: karim,
    tagline: l('Careful plans, calm conversations.', 'خطط دقيقة ومحادثات هادئة.'),
    bio: l(
      'This example profile represents surgical consultations at LUMAYN: unhurried planning, alternatives laid out side by side and recovery explained in writing.',
      'يمثل هذا الملف النموذجي الاستشارات الجراحية في لوماين: تخطيط متأنٍّ، وبدائل معروضة جنباً إلى جنب، وشرح مكتوب للتعافي.',
    ),
    approach: l('“A good consultation should leave you with fewer worries, not more.”', '«الاستشارة الجيدة يجب أن تتركك بمخاوف أقل، لا أكثر.»'),
    focus: {
      en: ['Implant consultations', 'Wisdom tooth consultations', 'Extractions'],
      ar: ['استشارات الزراعة', 'استشارات ضرس العقل', 'خلع الأسنان'],
    },
    services: ['implant-consultation', 'wisdom-tooth-consultation', 'extraction'],
  },
  {
    id: 'maria-santos',
    name: l('Dr. Maria Santos', 'د. ماريا سانتوس'),
    first: l('Dr. Maria', 'د. ماريا'),
    specialty: 'pediatric',
    languages: ['en', 'tl'],
    image: maria,
    tagline: l('Small visits, big confidence.', 'زيارات صغيرة، وثقة كبيرة.'),
    bio: l(
      'A fictional profile showing how LUMAYN approaches children’s dentistry: short visits, playful explanations and parents who always know what is happening.',
      'ملف تعريفي خيالي يوضح نهج لوماين في طب أسنان الأطفال: زيارات قصيرة، وشرح مرح، ووالدان يعرفان دائماً ما يجري.',
    ),
    approach: l('“If a child leaves curious rather than scared, the visit went well.”', '«إن غادر الطفل فضولياً لا خائفاً، فقد نجحت الزيارة.»'),
    focus: {
      en: ['First visits', 'Preventive care for children', 'Supporting anxious young patients'],
      ar: ['الزيارات الأولى', 'الرعاية الوقائية للأطفال', 'دعم المرضى الصغار القلقين'],
    },
    services: ['first-child-visit', 'child-preventive-care', 'child-restorative-care'],
  },
  {
    id: 'daniel-okafor',
    name: l('Dr. Daniel Okafor', 'د. دانيال أوكافور'),
    first: l('Dr. Daniel', 'د. دانيال'),
    specialty: 'restorative',
    languages: ['en'],
    image: daniel,
    tagline: l('Restoring comfort with quiet precision.', 'استعادة الراحة بدقة هادئة.'),
    bio: l(
      'This example profile illustrates restorative care at LUMAYN: crowns, bridges and root canal treatment, each stage previewed before it happens.',
      'يوضح هذا الملف النموذجي الرعاية الترميمية في لوماين: التيجان والجسور وعلاج العصب، مع عرض كل مرحلة قبل حدوثها.',
    ),
    approach: l('“Knowing what comes next is half of feeling comfortable.”', '«معرفة ما سيأتي هي نصف الشعور بالراحة.»'),
    focus: {
      en: ['Crowns and bridges', 'Root canal treatment', 'Comparing restorative options'],
      ar: ['التيجان والجسور', 'علاج العصب', 'مقارنة الخيارات الترميمية'],
    },
    services: ['crowns', 'bridges', 'root-canal', 'fillings', 'veneers'],
  },
]

export const getDoctor = (id?: string | null) => doctors.find((d) => d.id === id)
export const doctorsForService = (serviceId: string) => doctors.filter((d) => d.services.includes(serviceId))
export const isCompatible = (doctorId: string, serviceId: string | null) => {
  if (!serviceId || serviceId === 'general-consultation') return true
  return !!getDoctor(doctorId)?.services.includes(serviceId)
}
