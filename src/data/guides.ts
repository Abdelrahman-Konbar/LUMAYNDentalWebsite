import { l, type L, type LList } from '../lib/i18n'

export type Article = {
  id: string
  index: string
  title: L
  dek: L
  read: L
  sections: { heading: L; body: L; points?: LList }[]
}

export const articles: Article[] = [
  {
    id: 'understanding-instructions',
    index: '01',
    title: l('Understanding your clinician’s instructions', 'فهم تعليمات طبيبك'),
    dek: l(
      'How to make sense of the guidance you receive after a visit, and what to do when something is unclear.',
      'كيف تفهم الإرشادات التي تتلقاها بعد الزيارة، وماذا تفعل عندما لا يكون أمر ما واضحاً.',
    ),
    read: l('4 min read', 'قراءة في ٤ دقائق'),
    sections: [
      {
        heading: l('Your instructions come first', 'تعليماتك تأتي أولاً'),
        body: l(
          'Aftercare is personal. The instructions your clinician gives you are based on your visit, your history and what was done. They always take precedence over general articles, including this one.',
          'العناية اللاحقة أمر شخصي. تستند التعليمات التي يعطيك إياها طبيبك إلى زيارتك وتاريخك الصحي وما تم إجراؤه، وهي مقدَّمة دائماً على المقالات العامة، بما فيها هذه المقالة.',
        ),
      },
      {
        heading: l('Ask for it in writing', 'اطلبها مكتوبة'),
        body: l(
          'After a visit it is easy to forget details. It is completely reasonable to ask for written instructions, or to write them down yourself before you leave.',
          'من السهل أن تنسى التفاصيل بعد الزيارة. من المعقول تماماً أن تطلب التعليمات مكتوبة، أو أن تدوّنها بنفسك قبل المغادرة.',
        ),
        points: {
          en: ['What to do today and over the next few days', 'What to avoid, and for how long', 'Who to contact if you have questions', 'When your next visit should be'],
          ar: ['ما يجب فعله اليوم وخلال الأيام القليلة المقبلة', 'ما يجب تجنبه، ولأي مدة', 'بمن تتصل إذا كانت لديك أسئلة', 'موعد زيارتك التالية'],
        },
      },
      {
        heading: l('If something is unclear', 'إذا لم يكن أمر ما واضحاً'),
        body: l(
          'Contact the clinic that treated you and ask. There is no such thing as a silly question about your own care. If you are worried about how you feel, seek advice from a licensed dental professional.',
          'تواصل مع العيادة التي عالجتك واسأل. لا يوجد سؤال سخيف عندما يتعلق الأمر برعايتك. وإذا كنت قلقاً بشأن ما تشعر به، فاطلب المشورة من طبيب أسنان مرخّص.',
        ),
      },
    ],
  },
  {
    id: 'follow-up-planning',
    index: '02',
    title: l('Planning your follow-up visits', 'التخطيط لزيارات المتابعة'),
    dek: l(
      'Some care happens over several visits. A little organisation keeps the journey calm and predictable.',
      'بعض أنواع الرعاية تتم على عدة زيارات. القليل من التنظيم يُبقي الرحلة هادئة ومتوقعة.',
    ),
    read: l('3 min read', 'قراءة في ٣ دقائق'),
    sections: [
      {
        heading: l('Know the shape of your plan', 'اعرف شكل خطتك'),
        body: l(
          'If your care involves multiple stages, ask your clinician to outline them: roughly how many visits, what happens at each one, and what can affect the timing.',
          'إذا كانت رعايتك تتضمن عدة مراحل، فاطلب من طبيبك أن يوضحها: عدد الزيارات تقريباً، وما يحدث في كل منها، وما قد يؤثر على التوقيت.',
        ),
      },
      {
        heading: l('Keep one simple record', 'احتفظ بسجل واحد بسيط'),
        body: l(
          'A note on your phone or a small notebook works well. Record dates, what was done and any instructions, so each visit picks up where the last one ended.',
          'تكفي ملاحظة على هاتفك أو دفتر صغير. سجّل التواريخ وما تم إجراؤه وأي تعليمات، لتبدأ كل زيارة من حيث انتهت سابقتها.',
        ),
        points: {
          en: ['Date and purpose of each visit', 'Instructions you were given', 'Questions for next time', 'Coverage or payment notes'],
          ar: ['تاريخ كل زيارة والغرض منها', 'التعليمات التي تلقيتها', 'أسئلة للمرة القادمة', 'ملاحظات التغطية أو الدفع'],
        },
      },
      {
        heading: l('When plans change', 'عندما تتغير الخطط'),
        body: l(
          'Life happens. If you need to move a follow-up, let the clinic know early and ask whether the change affects your care.',
          'تحدث الظروف. إذا احتجت إلى تأجيل زيارة متابعة، أخبر العيادة مبكراً واسأل ما إذا كان التغيير يؤثر على رعايتك.',
        ),
      },
    ],
  },
  {
    id: 'preparing-questions',
    index: '03',
    title: l('Preparing questions for your visit', 'تحضير أسئلتك للزيارة'),
    dek: l(
      'A short list of questions can turn a rushed appointment into a genuinely useful conversation.',
      'قائمة قصيرة من الأسئلة يمكن أن تحوّل الموعد المستعجل إلى محادثة مفيدة حقاً.',
    ),
    read: l('3 min read', 'قراءة في ٣ دقائق'),
    sections: [
      {
        heading: l('Write them before you go', 'اكتبها قبل الذهاب'),
        body: l(
          'Questions are easy to forget in the chair. Writing three to five down beforehand helps you leave with the answers you came for.',
          'من السهل نسيان الأسئلة على كرسي العلاج. كتابة ثلاثة إلى خمسة أسئلة مسبقاً تساعدك على المغادرة بالإجابات التي جئت من أجلها.',
        ),
      },
      {
        heading: l('Useful starting points', 'نقاط بداية مفيدة'),
        body: l('Adapt these to your own situation:', 'كيّف هذه الأسئلة بحسب حالتك:'),
        points: {
          en: [
            'What are my options, including doing nothing for now?',
            'What does each option involve, and how many visits?',
            'How is the cost estimated, and what is not included?',
            'What should I do, or avoid, afterwards?',
          ],
          ar: [
            'ما خياراتي، بما في ذلك عدم فعل شيء حالياً؟',
            'ماذا يتطلب كل خيار، وكم عدد الزيارات؟',
            'كيف تُقدّر التكلفة، وما الذي لا تشمله؟',
            'ماذا يجب أن أفعل أو أتجنب بعد ذلك؟',
          ],
        },
      },
      {
        heading: l('It is fine to pause', 'لا بأس بالتريث'),
        body: l(
          'You do not have to decide on the spot. Asking for time to think, or for information to take home, is part of making a confident choice.',
          'لست مضطراً للقرار فوراً. طلب وقت للتفكير، أو معلومات تأخذها معك، جزء من اتخاذ قرار واثق.',
        ),
      },
    ],
  },
]

export const getArticle = (id?: string) => articles.find((a) => a.id === id)
