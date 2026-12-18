import { l, type L } from '../lib/i18n'

export type Faq = { q: L; a: L }

export const insuranceFaqs: { group: L; items: Faq[] }[] = [
  {
    group: l('Coverage', 'التغطية'),
    items: [
      {
        q: l('Does LUMAYN work with my insurer?', 'هل تتعامل لوماين مع شركة التأمين الخاصة بي؟'),
        a: l(
          'LUMAYN is a fictional concept and has no insurer partnerships. For a real clinic, ask them directly and confirm with your insurer before treatment.',
          'لوماين تصور خيالي وليست لديها شراكات مع شركات تأمين. بالنسبة لأي عيادة حقيقية، اسألها مباشرة وتأكد من شركة التأمين قبل العلاج.',
        ),
      },
      {
        q: l('Will my plan cover cosmetic care?', 'هل تغطي خطتي الرعاية التجميلية؟'),
        a: l(
          'Many plans treat cosmetic and medically necessary care differently. Your policy documents and insurer are the only reliable source for your coverage.',
          'تتعامل كثير من الخطط مع الرعاية التجميلية والرعاية الضرورية طبياً بشكل مختلف. وثائق وثيقتك وشركة التأمين هما المصدر الموثوق الوحيد لتغطيتك.',
        ),
      },
      {
        q: l('What is pre-approval?', 'ما هي الموافقة المسبقة؟'),
        a: l(
          'Some insurers ask clinics to request approval before certain treatments. If it applies, the clinic and insurer usually coordinate it, and you can ask for its status.',
          'تطلب بعض شركات التأمين من العيادات الحصول على موافقة قبل علاجات معينة. إن انطبق ذلك، تنسّق العيادة وشركة التأمين عادةً، ويمكنك السؤال عن حالة الطلب.',
        ),
      },
    ],
  },
  {
    group: l('Payment', 'الدفع'),
    items: [
      {
        q: l('Can I pay online here?', 'هل يمكنني الدفع عبر الإنترنت هنا؟'),
        a: l(
          'No. This demonstration site does not take payments or store payment details. Any payment would be agreed directly with a real clinic.',
          'لا. هذا الموقع التوضيحي لا يقبل الدفع ولا يخزّن بيانات الدفع. أي دفع يُتفق عليه مباشرة مع عيادة حقيقية.',
        ),
      },
      {
        q: l('Will I know the cost before treatment?', 'هل سأعرف التكلفة قبل العلاج؟'),
        a: l(
          'LUMAYN’s concept is that you receive an estimate before treatment begins, with what is and is not included written down.',
          'يقوم تصور لوماين على أن تحصل على تقدير قبل بدء العلاج، مع توضيح مكتوب لما يشمله وما لا يشمله.',
        ),
      },
      {
        q: l('What if my plan changes during treatment?', 'ماذا لو تغيرت خطتي أثناء العلاج؟'),
        a: l(
          'If care needs to change, the concept is simple: you are told why, given an updated estimate and asked before anything new happens.',
          'إذا احتاجت الرعاية إلى تغيير، فالتصور بسيط: تُبلَّغ بالسبب، وتحصل على تقدير محدّث، ويُطلب رأيك قبل أي إجراء جديد.',
        ),
      },
    ],
  },
]

export const insurerQuestions: L[] = [
  l('Is this treatment covered under my plan?', 'هل هذا العلاج مشمول في خطتي؟'),
  l('Is pre-approval required?', 'هل تلزم موافقة مسبقة؟'),
  l('Is there a co-payment or annual limit?', 'هل توجد نسبة تحمّل أو حد سنوي؟'),
  l('Are cosmetic treatments treated differently?', 'هل تُعامل العلاجات التجميلية بشكل مختلف؟'),
  l('Which clinics are in my network?', 'ما العيادات المشمولة في شبكتي؟'),
  l('How are claims submitted and reimbursed?', 'كيف تُقدَّم المطالبات وتُسترد؟'),
]
