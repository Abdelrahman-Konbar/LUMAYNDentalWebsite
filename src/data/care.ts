import { l, type L, type LList } from '../lib/i18n'
import imgConsult from '../assets/img/consult.jpg'
import imgProfessional from '../assets/img/professional.jpg'
import imgTeen from '../assets/img/teen.jpg'
import imgScreen from '../assets/img/screen.jpg'
import imgRoom from '../assets/img/room.jpg'
import imgFamily from '../assets/img/family.jpg'

export type SpecialtyId = 'general' | 'cosmetic' | 'orthodontics' | 'restorative' | 'surgery' | 'pediatric'
export type CostBasis = 'visit' | 'assessment' | 'plan'

export const specialties: Record<SpecialtyId, L> = {
  general: l('General & preventive dentistry', 'طب الأسنان العام والوقائي'),
  cosmetic: l('Cosmetic dentistry', 'تجميل الأسنان'),
  orthodontics: l('Orthodontics', 'تقويم الأسنان'),
  restorative: l('Restorative dentistry', 'طب الأسنان الترميمي'),
  surgery: l('Oral surgery & implants', 'جراحة الفم والزراعة'),
  pediatric: l('Pediatric dentistry', 'طب أسنان الأطفال'),
}

export type Family = {
  id: string
  index: string
  name: L
  short: L
  intro: L
  audience: L
  image: string
  imageAlt: L
  services: string[]
}

export type Service = {
  id: string
  family: string
  name: L
  summary: L
  about: L
  discuss: LList
  expect: { title: L; text: L }[]
  basis: CostBasis
  costNote: L
  specialties: SpecialtyId[]
  keywords: string
}

export const families: Family[] = [
  {
    id: 'general',
    index: '01',
    name: l('General & Preventive', 'العامة والوقائية'),
    short: l('The steady rhythm of everyday oral health.', 'الإيقاع الهادئ لصحة الفم اليومية.'),
    intro: l(
      'Regular visits that keep you informed and ahead. Check-ups, cleanings and fillings form the quiet foundation that every other kind of care builds on.',
      'زيارات منتظمة تُبقيك على اطلاع وخطوة إلى الأمام. الفحص الدوري والتنظيف والحشوات هي الأساس الهادئ الذي تُبنى عليه بقية أنواع الرعاية.',
    ),
    audience: l('Adults, professionals and families keeping a routine', 'للبالغين والمهنيين والعائلات الحريصين على روتين منتظم'),
    image: imgConsult,
    imageAlt: l('Concept image: a clinician listening to a seated patient', 'صورة تصورية: طبيبة تُصغي إلى مريضة جالسة'),
    services: ['check-up', 'cleaning', 'fillings'],
  },
  {
    id: 'cosmetic',
    index: '02',
    name: l('Cosmetic', 'التجميلية'),
    short: l('Considered changes, decided together.', 'تغييرات مدروسة، نقررها معاً.'),
    intro: l(
      'For people who want to explore how their smile looks and feels. Every cosmetic conversation begins with listening, honest options and no pressure to proceed.',
      'لمن يرغب في استكشاف مظهر ابتسامته وإحساسه بها. تبدأ كل محادثة تجميلية بالإصغاء وخيارات صريحة، دون أي ضغط للمضي قدماً.',
    ),
    audience: l('Adults exploring the look of their smile', 'للبالغين الراغبين في استكشاف مظهر ابتسامتهم'),
    image: imgProfessional,
    imageAlt: l('Concept image: a patient reviewing options on a tablet', 'صورة تصورية: مريض يستعرض الخيارات على جهاز لوحي'),
    services: ['whitening', 'veneers', 'smile-consultation'],
  },
  {
    id: 'orthodontics',
    index: '03',
    name: l('Orthodontics', 'التقويم'),
    short: l('Alignment, explained at your pace.', 'استقامة الأسنان، بشرح يناسب وتيرتك.'),
    intro: l(
      'Braces and clear aligners for teens and adults. An assessment helps you understand which approaches may be suitable before you commit to anything.',
      'تقويم ثابت وتقويم شفاف للمراهقين والبالغين. يساعدك التقييم على فهم الأساليب التي قد تناسبك قبل أن تلتزم بأي شيء.',
    ),
    audience: l('Teens and adults considering alignment', 'للمراهقين والبالغين المهتمين بتقويم الأسنان'),
    image: imgTeen,
    imageAlt: l('Concept image: a teenager and her mother in a consultation', 'صورة تصورية: مراهقة ووالدتها خلال استشارة'),
    services: ['braces', 'clear-aligners', 'orthodontic-assessment'],
  },
  {
    id: 'restorative',
    index: '04',
    name: l('Restorative', 'الترميمية'),
    short: l('Rebuilding comfort and function.', 'استعادة الراحة ووظيفة الأسنان.'),
    intro: l(
      'Crowns, bridges and root canal treatment aim to restore strength and comfort. Your clinician explains each step so nothing feels like a surprise.',
      'تهدف التيجان والجسور وعلاج العصب إلى استعادة القوة والراحة. يشرح لك الطبيب كل خطوة كي لا يفاجئك شيء.',
    ),
    audience: l('Adults discussing repair of a tooth', 'للبالغين الذين يناقشون ترميم سنّ'),
    image: imgScreen,
    imageAlt: l('Concept image: a clinician explaining imaging to a patient', 'صورة تصورية: طبيب يشرح صور الأشعة لمريضة'),
    services: ['crowns', 'bridges', 'root-canal'],
  },
  {
    id: 'implants',
    index: '05',
    name: l('Implants & Oral Surgery', 'الزراعة وجراحة الفم'),
    short: l('Careful planning, calmly explained.', 'تخطيط دقيق وشرح هادئ.'),
    intro: l(
      'Implant consultations, extractions and wisdom tooth consultations. These start with a thorough conversation and assessment, so you can weigh your options clearly.',
      'استشارات الزراعة وخلع الأسنان واستشارات ضرس العقل. تبدأ جميعها بمحادثة وتقييم شاملين، لتوازن خياراتك بوضوح.',
    ),
    audience: l('Adults discussing surgical options', 'للبالغين الذين يناقشون خيارات جراحية'),
    image: imgRoom,
    imageAlt: l('Concept image: a calm, light-filled treatment room', 'صورة تصورية: غرفة علاج هادئة يغمرها الضوء'),
    services: ['implant-consultation', 'extraction', 'wisdom-tooth-consultation'],
  },
  {
    id: 'pediatric',
    index: '06',
    name: l('Pediatric', 'طب أسنان الأطفال'),
    short: l('Gentle first chapters for young smiles.', 'بدايات لطيفة لابتسامات صغيرة.'),
    intro: l(
      'Visits designed around children and the adults who bring them. Short, friendly and paced so that early experiences feel safe and familiar.',
      'زيارات مصممة حول الأطفال ومن يرافقهم. قصيرة وودودة وبإيقاع يجعل التجارب الأولى آمنة ومألوفة.',
    ),
    audience: l('Children, parents and caregivers', 'للأطفال والآباء ومقدمي الرعاية'),
    image: imgFamily,
    imageAlt: l('Concept image: a father and daughter reading in a waiting lounge', 'صورة تصورية: أب وابنته يقرآن في صالة الانتظار'),
    services: ['first-child-visit', 'child-preventive-care', 'child-restorative-care'],
  },
]

const ex = (et: string, at: string, ed: string, ad: string) => ({ title: l(et, at), text: l(ed, ad) })

export const services: Service[] = [
  // General & Preventive
  {
    id: 'check-up',
    family: 'general',
    name: l('Dental check-up', 'الفحص الدوري للأسنان'),
    summary: l('A routine look at the health of your teeth and gums.', 'نظرة روتينية على صحة أسنانك ولثتك.'),
    about: l(
      'A check-up gives your clinician a picture of your oral health over time. It is a chance to ask questions, review your daily routine and hear whether anything needs attention.',
      'يمنح الفحص الدوري طبيبك صورة عن صحة فمك بمرور الوقت. وهو فرصة لطرح الأسئلة ومراجعة روتينك اليومي ومعرفة ما إذا كان هناك ما يستدعي الاهتمام.',
    ),
    discuss: {
      en: ['Any changes you have noticed since your last visit', 'How often check-ups may suit you', 'Your brushing and cleaning routine', 'Whether imaging is suggested and why'],
      ar: ['أي تغييرات لاحظتها منذ زيارتك الأخيرة', 'عدد مرات الفحص الذي قد يناسبك', 'روتين التنظيف والفرشاة لديك', 'ما إذا كانت الأشعة مقترحة ولماذا'],
    },
    expect: [
      ex('Conversation', 'محادثة', 'A short review of your history and anything on your mind.', 'مراجعة قصيرة لتاريخك الصحي وأي أمر يشغلك.'),
      ex('Examination', 'الفحص', 'Your clinician examines your teeth and gums and explains what they see.', 'يفحص الطبيب أسنانك ولثتك ويشرح لك ما يراه.'),
      ex('Next steps', 'الخطوات التالية', 'You leave knowing what, if anything, is suggested next.', 'تغادر وأنت تعرف ما يُقترح لاحقاً، إن وُجد.'),
    ],
    basis: 'visit',
    costNote: l('Typically a defined visit. Imaging or additional care would be discussed first.', 'عادةً زيارة محددة. تُناقش الأشعة أو أي رعاية إضافية معك مسبقاً.'),
    specialties: ['general'],
    keywords: 'check up exam routine فحص دوري',
  },
  {
    id: 'cleaning',
    family: 'general',
    name: l('Professional cleaning', 'التنظيف الاحترافي'),
    summary: l('Clinical cleaning that reaches where daily brushing cannot.', 'تنظيف سريري يصل إلى ما لا تصل إليه الفرشاة اليومية.'),
    about: l(
      'A professional cleaning removes build-up from tooth surfaces and along the gumline. Many people pair it with a check-up, and it is a good moment to refine your home routine.',
      'يزيل التنظيف الاحترافي الترسبات عن أسطح الأسنان وعلى امتداد خط اللثة. يجمعه كثيرون مع الفحص الدوري، وهو وقت مناسب لتحسين روتينك المنزلي.',
    ),
    discuss: {
      en: ['Areas that feel sensitive during cleaning', 'Signals to pause if you need a break', 'Tools and techniques for home care', 'How often cleanings may suit you'],
      ar: ['المناطق الحساسة أثناء التنظيف', 'إشارات التوقف إذا احتجت إلى استراحة', 'أدوات وتقنيات العناية المنزلية', 'عدد مرات التنظيف التي قد تناسبك'],
    },
    expect: [
      ex('Comfort check', 'التأكد من راحتك', 'Agree on a pause signal and mention any sensitivity.', 'تتفقان على إشارة للتوقف وتذكر أي حساسية.'),
      ex('Cleaning', 'التنظيف', 'Build-up is gently removed and surfaces polished.', 'تُزال الترسبات بلطف وتُلمّع الأسطح.'),
      ex('Home routine', 'الروتين المنزلي', 'Practical suggestions to keep things fresh between visits.', 'اقتراحات عملية للحفاظ على النظافة بين الزيارات.'),
    ],
    basis: 'visit',
    costNote: l('Usually a defined visit; the approach can vary with individual needs.', 'عادةً زيارة محددة، وقد يختلف الأسلوب بحسب الاحتياجات الفردية.'),
    specialties: ['general'],
    keywords: 'cleaning hygiene scale polish تنظيف',
  },
  {
    id: 'fillings',
    family: 'general',
    name: l('Fillings', 'الحشوات'),
    summary: l('Restoring a tooth affected by decay or minor damage.', 'ترميم سنّ متأثرة بالتسوس أو بضرر بسيط.'),
    about: l(
      'When a clinician finds an area that needs repair, a filling can restore the tooth’s shape. Material options and what each involves are explained before any work begins.',
      'عندما يجد الطبيب منطقة تحتاج إلى ترميم، يمكن للحشوة أن تعيد للسنّ شكلها. تُشرح لك خيارات المواد وما يتطلبه كل منها قبل بدء أي عمل.',
    ),
    discuss: {
      en: ['Which material options may be suitable', 'Whether numbing is planned', 'How the tooth may feel afterwards', 'Any follow-up that may be needed'],
      ar: ['خيارات المواد التي قد تكون مناسبة', 'ما إذا كان التخدير مخططاً له', 'كيف قد تشعر بالسنّ بعد ذلك', 'أي متابعة قد تكون مطلوبة'],
    },
    expect: [
      ex('Explanation', 'الشرح', 'Your clinician shows the area and explains the options.', 'يوضح الطبيب المنطقة ويشرح الخيارات.'),
      ex('Treatment', 'العلاج', 'The area is prepared and the filling placed and shaped.', 'تُجهّز المنطقة وتوضع الحشوة وتُشكّل.'),
      ex('Instructions', 'التعليمات', 'You receive aftercare guidance specific to your visit.', 'تحصل على إرشادات عناية خاصة بزيارتك.'),
    ],
    basis: 'assessment',
    costNote: l('Depends on the size, location and material, confirmed after examination.', 'تعتمد على الحجم والموقع والمادة، وتُؤكد بعد الفحص.'),
    specialties: ['general', 'restorative'],
    keywords: 'filling cavity decay حشوة تسوس',
  },
  // Cosmetic
  {
    id: 'whitening',
    family: 'cosmetic',
    name: l('Teeth whitening', 'تبييض الأسنان'),
    summary: l('Exploring a brighter shade with professional guidance.', 'استكشاف درجة أفتح بإشراف مهني.'),
    about: l(
      'Whitening is a cosmetic option for some people. A clinician first checks whether it may be suitable and explains realistic expectations, sensitivity and the approaches available.',
      'التبييض خيار تجميلي يناسب بعض الأشخاص. يتحقق الطبيب أولاً من مدى ملاءمته لك ويشرح التوقعات الواقعية والحساسية والأساليب المتاحة.',
    ),
    discuss: {
      en: ['Whether whitening may suit your teeth', 'What results can realistically look like', 'Possible sensitivity and how it is managed', 'In-clinic and take-home approaches'],
      ar: ['ما إذا كان التبييض يناسب أسنانك', 'كيف تبدو النتائج الواقعية', 'الحساسية المحتملة وكيفية التعامل معها', 'أساليب التبييض في العيادة والمنزل'],
    },
    expect: [
      ex('Suitability check', 'التحقق من الملاءمة', 'A short examination before any whitening is discussed.', 'فحص قصير قبل مناقشة أي تبييض.'),
      ex('Shade conversation', 'الحديث عن الدرجة', 'You talk through goals and what may be achievable.', 'تتحدث عن أهدافك وما قد يكون ممكناً.'),
      ex('Plan', 'الخطة', 'If suitable, the approach and aftercare are explained.', 'إن كان مناسباً، يُشرح لك الأسلوب والعناية اللاحقة.'),
    ],
    basis: 'assessment',
    costNote: l('Varies by approach. Suitability is assessed before any quote.', 'تختلف بحسب الأسلوب، ويُقيّم مدى الملاءمة قبل أي تسعير.'),
    specialties: ['cosmetic'],
    keywords: 'whitening bleach brighter shade تبييض',
  },
  {
    id: 'veneers',
    family: 'cosmetic',
    name: l('Veneers', 'القشور التجميلية'),
    summary: l('Thin custom facings that change the look of front teeth.', 'قشور رقيقة مخصصة تغيّر مظهر الأسنان الأمامية.'),
    about: l(
      'Veneers are a considered, often permanent decision. Your clinician walks through suitability, alternatives and long-term care so you can decide without pressure.',
      'القشور التجميلية قرار مدروس وغالباً دائم. يشرح لك الطبيب مدى الملاءمة والبدائل والعناية طويلة المدى لتقرر دون ضغط.',
    ),
    discuss: {
      en: ['Whether veneers are reversible in your case', 'Alternatives that may be worth considering', 'Long-term care and maintenance', 'How the design is agreed with you'],
      ar: ['ما إذا كانت القشور قابلة للعكس في حالتك', 'البدائل التي قد تستحق النظر', 'العناية والصيانة طويلة المدى', 'كيف يُتفق معك على التصميم'],
    },
    expect: [
      ex('Consultation', 'الاستشارة', 'Goals, suitability and alternatives discussed openly.', 'تُناقش الأهداف والملاءمة والبدائل بصراحة.'),
      ex('Planning', 'التخطيط', 'If you proceed, a design is agreed with you.', 'إذا قررت المتابعة، يُتفق معك على التصميم.'),
      ex('Treatment visits', 'زيارات العلاج', 'Several visits, each explained in advance.', 'عدة زيارات، تُشرح كل منها مسبقاً.'),
    ],
    basis: 'plan',
    costNote: l('Quoted only after consultation and a personal treatment plan.', 'تُسعّر فقط بعد الاستشارة ووضع خطة علاج شخصية.'),
    specialties: ['cosmetic', 'restorative'],
    keywords: 'veneers porcelain facing قشور فينير',
  },
  {
    id: 'smile-consultation',
    family: 'cosmetic',
    name: l('Smile consultation', 'استشارة الابتسامة'),
    summary: l('An open conversation about how you would like your smile to feel.', 'محادثة مفتوحة حول ما تريد أن تشعر به تجاه ابتسامتك.'),
    about: l(
      'Not sure where to start? A smile consultation is a relaxed space to share what you would like to change and hear which options exist, including choosing to change nothing.',
      'لا تعرف من أين تبدأ؟ استشارة الابتسامة مساحة هادئة لمشاركة ما تودّ تغييره ومعرفة الخيارات المتاحة، بما فيها خيار عدم تغيير شيء.',
    ),
    discuss: {
      en: ['What you would like to feel more confident about', 'Which options exist and how they differ', 'Timelines and number of visits', 'How cost is estimated for each option'],
      ar: ['ما الذي تودّ أن تشعر بثقة أكبر تجاهه', 'الخيارات المتاحة والفروق بينها', 'المدة الزمنية وعدد الزيارات', 'كيف تُقدّر التكلفة لكل خيار'],
    },
    expect: [
      ex('Listening', 'الإصغاء', 'You share your goals in your own words.', 'تشارك أهدافك بكلماتك.'),
      ex('Assessment', 'التقييم', 'A clinician examines and explains what they notice.', 'يفحص الطبيب ويشرح ما يلاحظه.'),
      ex('Options', 'الخيارات', 'You leave with clear options and time to think.', 'تغادر بخيارات واضحة ووقت للتفكير.'),
    ],
    basis: 'visit',
    costNote: l('A consultation visit. Any treatment options are quoted separately.', 'زيارة استشارية، وتُسعّر أي خيارات علاجية بشكل منفصل.'),
    specialties: ['cosmetic'],
    keywords: 'smile design consultation cosmetic ابتسامة استشارة',
  },
  // Orthodontics
  {
    id: 'braces',
    family: 'orthodontics',
    name: l('Braces', 'التقويم الثابت'),
    summary: l('Fixed orthodontic treatment that gradually moves teeth.', 'علاج تقويمي ثابت يحرك الأسنان تدريجياً.'),
    about: l(
      'Braces are a well-established way to align teeth over time. An orthodontic assessment comes first, then your clinician explains the plan, the visit rhythm and daily care.',
      'التقويم الثابت طريقة راسخة لتعديل اصطفاف الأسنان مع الوقت. يأتي التقييم التقويمي أولاً، ثم يشرح لك الطبيب الخطة وإيقاع الزيارات والعناية اليومية.',
    ),
    discuss: {
      en: ['Whether braces suit your situation', 'Estimated treatment length', 'Cleaning and eating with braces', 'What happens after treatment ends'],
      ar: ['ما إذا كان التقويم الثابت يناسب حالتك', 'المدة التقديرية للعلاج', 'التنظيف وتناول الطعام مع التقويم', 'ما يحدث بعد انتهاء العلاج'],
    },
    expect: [
      ex('Assessment', 'التقييم', 'Records and examination to understand alignment.', 'سجلات وفحص لفهم اصطفاف الأسنان.'),
      ex('Plan', 'الخطة', 'A tailored plan with a clear visit rhythm.', 'خطة مخصصة بإيقاع زيارات واضح.'),
      ex('Adjustments', 'المتابعة', 'Regular visits to adjust and check progress.', 'زيارات منتظمة للتعديل ومتابعة التقدم.'),
    ],
    basis: 'plan',
    costNote: l('Quoted as part of a treatment plan after orthodontic assessment.', 'تُسعّر ضمن خطة علاج بعد التقييم التقويمي.'),
    specialties: ['orthodontics'],
    keywords: 'braces orthodontic align تقويم',
  },
  {
    id: 'clear-aligners',
    family: 'orthodontics',
    name: l('Clear aligners', 'التقويم الشفاف'),
    summary: l('Removable, transparent trays that guide teeth into position.', 'قوالب شفافة قابلة للإزالة توجه الأسنان إلى موضعها.'),
    about: l(
      'Clear aligners can suit some alignment goals, and they rely on consistent daily wear. Your clinician explains whether they may work for you and what commitment they involve.',
      'قد يناسب التقويم الشفاف بعض أهداف التقويم، ويعتمد على الالتزام اليومي بارتدائه. يشرح لك الطبيب ما إذا كان مناسباً لك والالتزام الذي يتطلبه.',
    ),
    discuss: {
      en: ['Whether aligners may suit your goals', 'Daily wear time and routines', 'How progress is monitored', 'How aligners compare to braces for you'],
      ar: ['ما إذا كان التقويم الشفاف يناسب أهدافك', 'مدة الارتداء اليومية والروتين', 'كيف يُتابع التقدم', 'مقارنة التقويم الشفاف بالثابت في حالتك'],
    },
    expect: [
      ex('Assessment', 'التقييم', 'Suitability is checked with records and examination.', 'يُتحقق من الملاءمة بالسجلات والفحص.'),
      ex('Digital plan', 'الخطة الرقمية', 'A planned sequence is reviewed with you.', 'تُراجع معك سلسلة مخططة من المراحل.'),
      ex('Check-ins', 'المتابعات', 'Periodic visits to review fit and progress.', 'زيارات دورية لمراجعة الملاءمة والتقدم.'),
    ],
    basis: 'plan',
    costNote: l('Quoted after assessment as part of a personal plan.', 'تُسعّر بعد التقييم ضمن خطة شخصية.'),
    specialties: ['orthodontics'],
    keywords: 'clear aligners invisible trays شفاف',
  },
  {
    id: 'orthodontic-assessment',
    family: 'orthodontics',
    name: l('Orthodontic assessment', 'التقييم التقويمي'),
    summary: l('The first step to understanding your alignment options.', 'الخطوة الأولى لفهم خيارات التقويم المتاحة لك.'),
    about: l(
      'An assessment gives you a clear understanding of your bite and alignment, and which approaches may be appropriate. There is no expectation to start treatment.',
      'يمنحك التقييم فهماً واضحاً لإطباق أسنانك واصطفافها، والأساليب التي قد تكون مناسبة. لا يُتوقع منك البدء في العلاج.',
    ),
    discuss: {
      en: ['What you would like to change', 'Which approaches may be suitable', 'Typical timelines for each approach', 'How cost is structured for treatment'],
      ar: ['ما الذي تودّ تغييره', 'الأساليب التي قد تكون مناسبة', 'المدد المعتادة لكل أسلوب', 'كيف تُبنى تكلفة العلاج'],
    },
    expect: [
      ex('Conversation', 'المحادثة', 'Your goals and questions come first.', 'أهدافك وأسئلتك أولاً.'),
      ex('Records', 'السجلات', 'Examination and any records your clinician suggests.', 'الفحص وأي سجلات يقترحها الطبيب.'),
      ex('Options', 'الخيارات', 'A clear explanation of possible paths forward.', 'شرح واضح للمسارات الممكنة.'),
    ],
    basis: 'visit',
    costNote: l('A defined assessment visit; treatment is quoted separately.', 'زيارة تقييم محددة، ويُسعّر العلاج بشكل منفصل.'),
    specialties: ['orthodontics'],
    keywords: 'orthodontic assessment bite alignment تقييم تقويم',
  },
  // Restorative
  {
    id: 'crowns',
    family: 'restorative',
    name: l('Crowns', 'التيجان'),
    summary: l('A custom cap that covers and protects a weakened tooth.', 'غطاء مخصص يحمي السنّ الضعيفة ويغطيها.'),
    about: l(
      'A crown may be suggested when a tooth needs more support than a filling can give. Your clinician explains why, which materials may be used and how many visits are involved.',
      'قد يُقترح التاج عندما تحتاج السنّ إلى دعم أكبر مما تقدمه الحشوة. يشرح لك الطبيب السبب والمواد الممكنة وعدد الزيارات.',
    ),
    discuss: {
      en: ['Why a crown is being suggested', 'Material options and appearance', 'Temporary crowns between visits', 'Caring for a crown long-term'],
      ar: ['سبب اقتراح التاج', 'خيارات المواد والمظهر', 'التاج المؤقت بين الزيارات', 'العناية بالتاج على المدى الطويل'],
    },
    expect: [
      ex('Assessment', 'التقييم', 'Examination and explanation of the tooth’s condition.', 'فحص وشرح لحالة السنّ.'),
      ex('Preparation', 'التحضير', 'The tooth is prepared and impressions taken.', 'تُحضّر السنّ وتُؤخذ القوالب.'),
      ex('Fitting', 'التركيب', 'The final crown is fitted and checked for comfort.', 'يُركّب التاج النهائي ويُتحقق من الراحة.'),
    ],
    basis: 'plan',
    costNote: l('Depends on material and complexity; quoted after assessment.', 'تعتمد على المادة ودرجة التعقيد، وتُسعّر بعد التقييم.'),
    specialties: ['restorative'],
    keywords: 'crown cap تاج تلبيس',
  },
  {
    id: 'bridges',
    family: 'restorative',
    name: l('Bridges', 'الجسور'),
    summary: l('A fixed option to fill a gap left by a missing tooth.', 'خيار ثابت لملء فراغ سنّ مفقودة.'),
    about: l(
      'A bridge is one of several ways to address a missing tooth. Your clinician compares it with alternatives such as implants so you understand the trade-offs.',
      'الجسر إحدى الطرق المتعددة لتعويض سنّ مفقودة. يقارنه الطبيب ببدائل مثل الزراعة لتفهم المزايا والاعتبارات.',
    ),
    discuss: {
      en: ['How a bridge compares with an implant', 'Effects on neighbouring teeth', 'Cleaning under and around a bridge', 'Number of visits involved'],
      ar: ['مقارنة الجسر بالزراعة', 'التأثير على الأسنان المجاورة', 'التنظيف تحت الجسر وحوله', 'عدد الزيارات المطلوبة'],
    },
    expect: [
      ex('Options review', 'مراجعة الخيارات', 'Alternatives discussed side by side.', 'تُناقش البدائل جنباً إلى جنب.'),
      ex('Preparation', 'التحضير', 'Supporting teeth are prepared if you proceed.', 'تُحضّر الأسنان الداعمة إذا قررت المتابعة.'),
      ex('Fitting', 'التركيب', 'The bridge is fitted, checked and explained.', 'يُركّب الجسر ويُفحص ويُشرح.'),
    ],
    basis: 'plan',
    costNote: l('Quoted as a treatment plan after examination.', 'تُسعّر كخطة علاج بعد الفحص.'),
    specialties: ['restorative'],
    keywords: 'bridge missing tooth gap جسر',
  },
  {
    id: 'root-canal',
    family: 'restorative',
    name: l('Root canal treatment', 'علاج العصب'),
    summary: l('Treatment inside a tooth, aiming to keep it.', 'علاج داخل السنّ بهدف الحفاظ عليها.'),
    about: l(
      'Root canal treatment has a reputation it rarely deserves today. Your clinician explains each stage, how comfort is managed and what to expect afterwards.',
      'لعلاج العصب سمعة لا يستحقها غالباً اليوم. يشرح لك الطبيب كل مرحلة وكيف تُدار راحتك وما تتوقعه بعد ذلك.',
    ),
    discuss: {
      en: ['Why this treatment is being suggested', 'How comfort is managed throughout', 'Number of visits likely needed', 'Whether a crown may follow'],
      ar: ['سبب اقتراح هذا العلاج', 'كيف تُدار راحتك طوال العلاج', 'عدد الزيارات المرجح', 'ما إذا كان التاج قد يلي العلاج'],
    },
    expect: [
      ex('Explanation', 'الشرح', 'A clear walk-through before anything begins.', 'شرح واضح قبل البدء بأي شيء.'),
      ex('Treatment', 'العلاج', 'Carried out in one or more visits, with breaks when needed.', 'يُجرى في زيارة أو أكثر، مع فترات راحة عند الحاجة.'),
      ex('Follow-up', 'المتابعة', 'Aftercare and any restoration discussed.', 'تُناقش العناية اللاحقة وأي ترميم.'),
    ],
    basis: 'assessment',
    costNote: l('Depends on the tooth and complexity, confirmed after assessment.', 'تعتمد على السنّ ودرجة التعقيد، وتُؤكد بعد التقييم.'),
    specialties: ['restorative', 'general'],
    keywords: 'root canal endodontic nerve عصب',
  },
  // Implants & Oral Surgery
  {
    id: 'implant-consultation',
    family: 'implants',
    name: l('Implant consultation', 'استشارة الزراعة'),
    summary: l('Understanding whether implants may be an option for you.', 'فهم ما إذا كانت الزراعة خياراً ممكناً لك.'),
    about: l(
      'Implants involve careful planning. A consultation explains suitability, the stages involved and alternatives, so you can make an informed decision at your own pace.',
      'تتطلب الزراعة تخطيطاً دقيقاً. تشرح الاستشارة مدى الملاءمة والمراحل والبدائل، لتتخذ قراراً مستنيراً بالوتيرة التي تناسبك.',
    ),
    discuss: {
      en: ['Whether implants may be suitable', 'Stages and overall timeline', 'Alternatives worth comparing', 'How the plan and cost are structured'],
      ar: ['ما إذا كانت الزراعة مناسبة', 'المراحل والمدة الإجمالية', 'البدائل التي تستحق المقارنة', 'كيف تُبنى الخطة والتكلفة'],
    },
    expect: [
      ex('Conversation', 'المحادثة', 'Your goals and history are discussed.', 'تُناقش أهدافك وتاريخك الصحي.'),
      ex('Assessment', 'التقييم', 'Examination and any imaging your clinician advises.', 'الفحص وأي أشعة يوصي بها الطبيب.'),
      ex('Plan options', 'خيارات الخطة', 'A clear outline of possible paths and stages.', 'عرض واضح للمسارات والمراحل الممكنة.'),
    ],
    basis: 'visit',
    costNote: l('A consultation visit; any implant treatment is quoted as a plan.', 'زيارة استشارية، وتُسعّر أي زراعة كخطة علاج.'),
    specialties: ['surgery'],
    keywords: 'implant missing tooth زراعة',
  },
  {
    id: 'extraction',
    family: 'implants',
    name: l('Tooth extraction', 'خلع الأسنان'),
    summary: l('Removing a tooth when your clinician advises it.', 'إزالة السنّ عندما يوصي الطبيب بذلك.'),
    about: l(
      'An extraction is only carried out after assessment and a clear explanation. Your clinician discusses comfort, recovery and what may come next for the space.',
      'لا يُجرى الخلع إلا بعد التقييم وشرح واضح. يناقش الطبيب الراحة والتعافي وما قد يلي ذلك بالنسبة للفراغ.',
    ),
    discuss: {
      en: ['Why extraction is being advised', 'How comfort is managed', 'Recovery and personal instructions', 'Options for the space afterwards'],
      ar: ['سبب التوصية بالخلع', 'كيف تُدار راحتك', 'التعافي والتعليمات الخاصة بك', 'الخيارات المتاحة للفراغ لاحقاً'],
    },
    expect: [
      ex('Assessment', 'التقييم', 'Examination and explanation of the reasons.', 'فحص وشرح للأسباب.'),
      ex('Procedure', 'الإجراء', 'Carried out with comfort measures discussed in advance.', 'يُجرى مع إجراءات راحة متفق عليها مسبقاً.'),
      ex('Recovery', 'التعافي', 'Written instructions from your clinician.', 'تعليمات مكتوبة من طبيبك.'),
    ],
    basis: 'assessment',
    costNote: l('Depends on complexity, confirmed after assessment.', 'تعتمد على درجة التعقيد، وتُؤكد بعد التقييم.'),
    specialties: ['surgery', 'general'],
    keywords: 'extraction remove tooth خلع',
  },
  {
    id: 'wisdom-tooth-consultation',
    family: 'implants',
    name: l('Wisdom tooth consultation', 'استشارة ضرس العقل'),
    summary: l('A conversation about your wisdom teeth and the options.', 'محادثة حول أضراس العقل والخيارات المتاحة.'),
    about: l(
      'Wisdom teeth do not always need treatment. A consultation helps you understand their position and whether monitoring or another approach may be discussed.',
      'لا تحتاج أضراس العقل دائماً إلى علاج. تساعدك الاستشارة على فهم موضعها وما إذا كانت المراقبة أو أسلوب آخر قد يُناقش.',
    ),
    discuss: {
      en: ['Whether imaging is needed', 'Monitoring versus treatment', 'What recovery could involve', 'Questions about timing'],
      ar: ['ما إذا كانت الأشعة مطلوبة', 'المراقبة مقارنة بالعلاج', 'ما قد يتطلبه التعافي', 'أسئلة حول التوقيت'],
    },
    expect: [
      ex('Conversation', 'المحادثة', 'Share any questions or concerns.', 'شارك أسئلتك أو مخاوفك.'),
      ex('Assessment', 'التقييم', 'Examination and any imaging advised.', 'الفحص وأي أشعة يُوصى بها.'),
      ex('Options', 'الخيارات', 'A clear explanation of possible next steps.', 'شرح واضح للخطوات التالية الممكنة.'),
    ],
    basis: 'visit',
    costNote: l('A consultation visit; any treatment is quoted separately.', 'زيارة استشارية، ويُسعّر أي علاج بشكل منفصل.'),
    specialties: ['surgery'],
    keywords: 'wisdom tooth third molar ضرس العقل',
  },
  // Pediatric
  {
    id: 'first-child-visit',
    family: 'pediatric',
    name: l('First child visit', 'الزيارة الأولى للطفل'),
    summary: l('A gentle, friendly introduction to the dental chair.', 'تعارف لطيف وودود مع كرسي الأسنان.'),
    about: l(
      'A first visit is mostly about familiarity. Children meet the team, explore the room and have a short, gentle look, while parents get space to ask questions.',
      'تدور الزيارة الأولى في الغالب حول الألفة. يتعرف الطفل على الفريق ويستكشف الغرفة ويخضع لفحص قصير ولطيف، بينما يجد الوالدان مساحة لطرح أسئلتهم.',
    ),
    discuss: {
      en: ['How to talk about the visit at home', 'Brushing routines at different ages', 'Habits such as thumb-sucking or bottles', 'When to plan the next visit'],
      ar: ['كيف تتحدث عن الزيارة في المنزل', 'روتين الفرشاة في الأعمار المختلفة', 'عادات مثل مصّ الإبهام أو الرضّاعة', 'متى تخطط للزيارة التالية'],
    },
    expect: [
      ex('Hello', 'التعارف', 'Time to settle in and meet the team.', 'وقت للاستقرار والتعرف على الفريق.'),
      ex('A gentle look', 'فحص لطيف', 'A short check, at the child’s pace.', 'فحص قصير بوتيرة الطفل.'),
      ex('Parent time', 'وقت الوالدين', 'Questions answered and home tips shared.', 'إجابة الأسئلة ومشاركة نصائح للمنزل.'),
    ],
    basis: 'visit',
    costNote: l('A defined visit designed around the child’s comfort.', 'زيارة محددة مصممة حول راحة الطفل.'),
    specialties: ['pediatric'],
    keywords: 'child kids first visit toddler أطفال زيارة أولى',
  },
  {
    id: 'child-preventive-care',
    family: 'pediatric',
    name: l('Child preventive care', 'الرعاية الوقائية للأطفال'),
    summary: l('Routine check-ups and preventive options for growing smiles.', 'فحوص دورية وخيارات وقائية للابتسامات النامية.'),
    about: l(
      'Regular visits help children build confidence and good habits. Preventive options are explained to parents and caregivers in plain language before anything is done.',
      'تساعد الزيارات المنتظمة الأطفال على بناء الثقة والعادات الجيدة. تُشرح الخيارات الوقائية للآباء ومقدمي الرعاية بلغة بسيطة قبل القيام بأي شيء.',
    ),
    discuss: {
      en: ['Which preventive options may be suggested', 'Snacks, drinks and daily routines', 'How often visits may suit your child', 'Making brushing easier at home'],
      ar: ['الخيارات الوقائية التي قد تُقترح', 'الوجبات الخفيفة والمشروبات والروتين اليومي', 'عدد الزيارات الذي قد يناسب طفلك', 'تسهيل تنظيف الأسنان في المنزل'],
    },
    expect: [
      ex('Check-up', 'الفحص', 'A friendly examination with simple explanations.', 'فحص ودود مع شرح بسيط.'),
      ex('Prevention', 'الوقاية', 'Any preventive steps explained before they happen.', 'تُشرح أي خطوات وقائية قبل تنفيذها.'),
      ex('Habits', 'العادات', 'Practical tips for the whole family.', 'نصائح عملية للعائلة كلها.'),
    ],
    basis: 'visit',
    costNote: l('Usually a defined visit; preventive additions are discussed first.', 'عادةً زيارة محددة، وتُناقش أي إضافات وقائية مسبقاً.'),
    specialties: ['pediatric'],
    keywords: 'child preventive kids check أطفال وقاية',
  },
  {
    id: 'child-restorative-care',
    family: 'pediatric',
    name: l('Child restorative care', 'الرعاية الترميمية للأطفال'),
    summary: l('Repairing children’s teeth with patience and clear explanation.', 'ترميم أسنان الأطفال بصبر وشرح واضح.'),
    about: l(
      'When a child’s tooth needs repair, the approach is paced around comfort. Parents are involved at every step and options are explained clearly.',
      'عندما تحتاج سنّ الطفل إلى ترميم، يُضبط الأسلوب بحسب راحته. يشارك الوالدان في كل خطوة وتُشرح الخيارات بوضوح.',
    ),
    discuss: {
      en: ['What is suggested and why', 'How to prepare your child', 'Comfort options available', 'Care at home afterwards'],
      ar: ['ما المقترح ولماذا', 'كيف تُهيئ طفلك', 'خيارات الراحة المتاحة', 'العناية في المنزل بعد ذلك'],
    },
    expect: [
      ex('Explanation', 'الشرح', 'Parents hear the plan and options first.', 'يستمع الوالدان إلى الخطة والخيارات أولاً.'),
      ex('Treatment', 'العلاج', 'Carried out gently, with breaks as needed.', 'يُجرى بلطف، مع فترات راحة عند الحاجة.'),
      ex('Aftercare', 'العناية اللاحقة', 'Clear, written instructions for home.', 'تعليمات واضحة ومكتوبة للمنزل.'),
    ],
    basis: 'assessment',
    costNote: l('Depends on what is needed, confirmed after assessment.', 'تعتمد على ما يلزم، وتُؤكد بعد التقييم.'),
    specialties: ['pediatric'],
    keywords: 'child filling restorative kids أطفال ترميم',
  },
]

export const GENERAL_CONSULTATION = 'general-consultation'

export const generalConsultation = {
  name: l('General consultation', 'استشارة عامة'),
  summary: l('Not sure what you need? Start with a conversation.', 'لست متأكداً مما تحتاجه؟ ابدأ بمحادثة.'),
}

export const basisInfo: Record<CostBasis, { name: L; text: L }> = {
  visit: {
    name: l('Defined visit', 'زيارة محددة'),
    text: l(
      'A visit with a clear scope. The fee would be shared before booking. Anything additional is discussed and agreed first.',
      'زيارة بنطاق واضح. تُشارك الرسوم قبل الحجز، وتُناقش أي إضافات ويُتفق عليها مسبقاً.',
    ),
  },
  assessment: {
    name: l('Assessment first', 'التقييم أولاً'),
    text: l(
      'Cost depends on what the clinician finds. You receive an estimate after examination, before treatment begins.',
      'تعتمد التكلفة على ما يجده الطبيب. تحصل على تقدير بعد الفحص وقبل بدء العلاج.',
    ),
  },
  plan: {
    name: l('Treatment plan', 'خطة علاج'),
    text: l(
      'Quoted as a personal plan after consultation. Stages, inclusions and exclusions are written down for you to review.',
      'تُسعّر كخطة شخصية بعد الاستشارة. تُكتب المراحل وما يشمله السعر وما لا يشمله لتراجعها.',
    ),
  },
}

export const getFamily = (id?: string) => families.find((f) => f.id === id)
export const getService = (id?: string) => services.find((s) => s.id === id)
export const servicesOf = (familyId: string) => services.filter((s) => s.family === familyId)
