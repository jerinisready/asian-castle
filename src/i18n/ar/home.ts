/*
 * Arabic: the home page sections, the order desk, the reservation form and the table-order sheet.
 * UNREVIEWED DRAFT: a native speaker must read it before launch (see ../status.ts).
 * Messages that open in WhatsApp (message, whatsappMessage, greeting, closing) are left in English on purpose.
 */
import { chefSelections, menuRegistry } from '../../data/dishes'
import {
  community,
  dispatch,
  doors,
  eventsStrip,
  findUs,
  hero,
  homeStory,
  integrity,
  nowServing,
  proximity,
  reservation,
  signature,
  tableOrderCopy,
} from '../../data/home'
import { menuChapters } from '../../data/menu'
import { applyPatch } from '../merge'
import { PHONE } from './shell'

export function applyHome(): void {
  applyPatch(hero, {
    pill: { label: 'مطعم متعدد المطابخ • بو شغارة' },
    pillShort: 'متعدد المطابخ • بو شغارة',
    headline: { lead: 'قلعة واحدة.', accent: 'مطابخ كثيرة.' },
    description: 'مطبخ متعدد المطابخ في قلب بو شغارة، الشارقة.',
    metrics: [{ label: 'طهي دَم بطيء' }, { label: 'لحم حلال مبرّد' }, { label: 'طعام ساخن وسريع' }],
    parking: { title: 'مواقف وخدمة صف السيارات', subtitle: 'مواقف مخصصة في الشارع 38', action: { label: 'اتجاهات' } },
    reserveAction: { label: 'احجز طاولة' },
    menuAction: { label: 'شاهد القائمة' },
    whatsappAction: { label: `واتساب: ${PHONE}` },
    partners: { label: 'نخدمكم عبر:', items: [{}, {}, {}, {}, { label: 'راسلنا على واتساب' }] },
    showcase: {
      status: {
        title: 'المطبخ مفتوح',
        closedTitle: 'المطبخ مغلق',
        subtitle: 'بو شغارة • تناول الطعام في المطعم أو خذه معك',
        lateSubtitle: 'قائمة المساء حتى وقت الإغلاق',
        closesPrefix: 'حتى',
        opensPrefix: 'نفتح',
      },
    },
    rating: {
      label: 'أكثر من 10,000 ضيف',
      source: 'تقييم جوجل من 37 مراجعة. وهناك مراجعات على مواقع أخرى أيضاً.',
    },
  })

  applyPatch(integrity, {
    eyebrow: { label: 'وعدنا' },
    title: 'ما نعدكم به',
    tags: ['بلا مواد حافظة', 'بلا ألوان صناعية', 'لحم طازج'],
    badges: [
      { value: 'بلا ألوان صناعية', title: 'ألوان طبيعية', description: 'لا نضيف أي ألوان صناعية' },
      { value: 'بلا مواد حافظة', title: 'طازج دائماً', description: 'لا مواد حافظة في طعامنا' },
      { value: 'حلال 100%', title: 'لحم طازج مبرّد', description: 'لحم حلال مبرّد وطازج دائماً' },
      { value: 'مواقف وخدمة صف السيارات', title: 'وصول مريح', description: 'مواقف في بو شغارة' },
      { value: 'قاعدة الساعتين', title: 'قاعدة الدَّم الطازج', description: 'نتخلص من الأواني المختومة مجدداً سريعاً' },
      { value: '7 ص – حتى وقت متأخر', title: 'من الإفطار إلى آخر الليل', description: 'من الأبام الطازج إلى مشويات آخر الليل' },
      { value: 'بلا MSG', title: 'مرق عظام 12 ساعة', description: 'مرق بنكهة طبيعية' },
    ],
  })

  applyPatch(signature, {
    panel: {
      title: 'أرز كايما جيراكاسالا',
      subtitle: 'سمن نقي • بهارات مالابار المطحونة يدوياً',
    },
    eyebrow: { label: 'طبقنا المميز' },
    title: { lead: 'برياني دم مالابار.', accent: 'يُختم بالعجين ويُفتح على طاولتك.' },
    specs: [
      { title: 'أرز كايما عطِر', description: 'من مرتفعات واياناد مباشرة' },
      { title: 'طهي دَم بطيء', description: 'حرارة هادئة تحافظ على رطوبة الأرز واللحم' },
      { title: 'بلا ألوان صناعية', description: 'وعد بيتنا في كل قدر' },
      { title: 'توصيل في بو شغارة', description: 'اطلب عبر واتساب أو عبر أحد تطبيقات التوصيل' },
    ],
    addAction: { label: `أضف إلى طلب الطاولة (${signature.panel.price})` },
    sidesAction: {
      label: 'ماذا يأتي معه',
      intro: 'يُقدَّم كل قدر من برياني دم مالابار كاملاً مع:',
      items: ['زبادي رايتا بالخيار والبصل منعش', 'مخلل تمر مالابار حامض بالتوابل', 'رقائق البابادوم المقرمشة', 'صلصة الدجاج المشوي (سالنا)'],
    },
  })

  applyPatch(chefSelections, {
    eyebrow: { label: 'أطباق الشيف الخاصة' },
    title: 'أطباق الشيف الخاصة',
    description: 'أطباق يختارها شيفنا من مختلف أنحاء القائمة.',
    badge: { label: 'تُحضَّر يدوياً كل يوم بكميات محدودة' },
  })

  applyPatch(dispatch, {
    eyebrow: { label: 'اطلب عبر واتساب' },
    title: 'اطلب مباشرة عبر واتساب',
    description: 'راسلنا لطلب التوصيل في بو شغارة. نرد لتأكيد طلبك والوقت.',
    cta: { label: `تواصل عبر واتساب (${PHONE})` },
    offers: [
      {
        tag: { label: 'قدر سريع' },
        title: 'قدر برياني دم مالابار',
        description: 'يشمل برياني دجاج دم ساخناً في قدر فخاري، ورايتا بصل منعشة، ومخللاً، وبابادوم مقرمشاً.',
        perks: ['يُقدَّم ساخناً', 'توصيل في بو شغارة'],
        action: { label: 'اطلب عبر واتساب' },
      },
      {
        tag: { label: 'وجبة عائلية' },
        title: 'وليمة العائلة',
        description: 'مندي فحم كامل، وبيف كيرالا دراي فراي، و4 أرغفة بوروتا مالابار، وداقوس وصلصة النعناع.',
        perks: ['تكفي 4-5 بالغين', 'توصيل في بو شغارة'],
        action: { label: 'اطلب عبر واتساب' },
      },
      {
        tag: { label: 'طلب خاص' },
        price: 'اطلب عرض سعر',
        title: 'طلبات خاصة',
        description: 'ولائم عشاء، وأطباق للحفلات، وخروف كامل متبّل أو أطباق بحرية عند الطلب.',
        perks: ['أخبرنا عن البهارات والحمية', 'نرد بعرض سعر'],
        action: { label: 'تحدث معنا' },
        link: { label: 'تخطط لمناسبة؟ أنشئ تقديراً' },
      },
    ],
  })

  applyPatch(proximity, {
    eyebrow: { label: 'التوصيل' },
    title: 'خذه إلى المنزل',
    description: 'نوصّل بأنفسنا داخل بو شغارة. وفي أي مكان آخر، اطلب عبر أحد شركاء التوصيل.',
    ownDelivery: {
      title: 'توصيلنا الخاص',
      area: 'بو شغارة',
      question: 'هل أنت في بو شغارة؟',
      yes: 'نعم',
      no: 'لا، في مكان آخر',
      distance: { label: 'كم تبعد عنا؟', unit: 'كم' },
      inside: {
        title: 'يمكننا التوصيل إليك',
        text: 'أرسل طلبك عبر واتساب. نرد لتأكيد الطلب والوقت.',
        action: { label: 'اطلب عبر واتساب' },
      },
      outside: {
        title: 'يرجى استخدام أحد شركاء التوصيل',
        text: 'توصيلنا الخاص داخل بو شغارة فقط. يمكنك الطلب منا عبر التطبيقات أدناه.',
      },
    },
    partners: {
      title: 'نخدمكم عبر',
      description: 'اطلب من آسيان كاسل عبر هذه التطبيقات.',
      openLabel: 'افتح',
      appLabel: { ios: 'حمّل من App Store', android: 'حمّل من Google Play' },
    },
    location: { title: 'آسيان كاسل', subtitle: 'الشارع 38، بو شغارة' },
    parking: { title: 'مواقف وخدمة صف السيارات', subtitle: 'بو شغارة', action: { label: 'افتح الموقع في خرائط جوجل' } },
  })

  applyPatch(reservation, {
    eyebrow: { label: 'حجز طاولة' },
    title: 'احجز طاولتك',
    badge: { label: 'الحجز عبر واتساب' },
    fields: {
      name: { label: 'اسمك', placeholder: 'اسمك' },
      contact: { label: 'رقم التواصل (جوال إماراتي)', placeholder: '+971 50 ...' },
      partySize: {
        label: 'عدد الضيوف',
        options: ['طاولة صغيرة (1-2 ضيف)', 'طاولة عائلية (3-5 ضيوف)', 'مجموعة كبيرة (6-12 ضيفاً)', 'حفلة كبيرة (15 ضيفاً فأكثر)'],
      },
      date: { label: 'تاريخ الزيارة' },
      timeSlot: {
        label: 'وقت الزيارة',
        options: ['الإفطار (7:30 ص - 11:00 ص)', 'الغداء (12:30 م - 3:30 م)', 'المساء (6:00 م - 8:30 م)', 'آخر الليل (9:00 م - 11:30 م)'],
      },
      preference: {
        label: 'تفضيل الجلوس',
        options: ['منطقة الطعام الرئيسية', 'منطقة عائلية خاصة', 'كرسي أطفال لطفل صغير', 'طاولة في ركن هادئ'],
      },
    },
    note: { label: 'نؤكد طاولتك بالرد عبر واتساب.' },
    submit: { label: 'اطلب الطاولة عبر واتساب' },
    confirmation: {
      title: 'فُتح واتساب',
      message: 'اضغط إرسال هناك لمشاركة طلبك مع فريقنا. سنؤكد عبر واتساب. لا يُحجز شيء قبل أن نرد.',
      reopenLabel: 'افتح واتساب مرة أخرى',
    },
  })

  applyPatch(tableOrderCopy, {
    fallbackTitle: 'تمت الإضافة',
    toastMessage: 'أُضيف إلى اختيارات طاولتك',
    onTable: 'على طاولتك',
    removedMessage: 'أُزيل من اختيارات طاولتك',
    undoLabel: 'تراجع',
    maxHint: 'الحد الأقصى لكل طلب',
    selectedLabel: 'مختار للطهي',
    fab: { label: 'طلب طاولتك', peekLabel: 'في طلبك', more: 'أخرى', open: 'افتح طلبك' },
    sheet: {
      title: 'طلب طاولتك',
      closeLabel: 'أغلق طلب الطاولة',
      empty: {
        title: 'طاولتك فارغة',
        message: 'أضف أطباقاً من القائمة وستجتمع هنا.',
        action: { label: 'استكشف القائمة' },
      },
      quantityLabel: 'الكمية',
      decreaseLabel: 'أقل بواحد',
      increaseLabel: 'أكثر بواحد',
      removeLabel: 'إزالة',
      totalLabel: 'الإجمالي التقديري',
      note: 'الأسعار بالدرهم. يُرسَل طلبك كرسالة واتساب؛ ونؤكد بالرد.',
      send: { label: 'أرسل الطلب عبر واتساب' },
      clearLabel: 'امسح الطلب',
      sentNotice: {
        title: 'طلبك جاهز في واتساب',
        message: 'اضغط إرسال في واتساب لمشاركته مع فريقنا. لا يُطلب شيء قبل أن نرد.',
      },
    },
  })

  applyPatch(community, {
    eyebrow: { label: 'تابعنا' },
    title: 'تابعونا على إنستغرام:',
    description: 'شاهد الأطباق الجديدة ولحظات المطبخ وقصص الضيوف من بو شغارة.',
    proofs: [{ label: 'قناة رسمية موثقة' }, { label: '4.7 في مراجعات جوجل' }],
    action: { label: `زر ${community.action.label.replace('Visit ', '')}` },
    qr: { caption: 'امسح الرمز للمتابعة على إنستغرام' },
  })

  applyPatch(nowServing, {
    eyebrow: { label: 'يُقدَّم الآن' },
    title: 'من المطبخ في هذه الساعة',
    askLabel: 'اسأل عن سعر اليوم',
    none: {
      open: 'تتغير القائمة على مدار اليوم. اسألنا عما هو جاهز الليلة.',
      closed: 'المطبخ مغلق. يفتح غداً بأبام طازج.',
    },
    action: { label: 'شاهد القائمة كاملة' },
  })

  applyPatch(homeStory, {
    eyebrow: { label: 'قصتنا' },
    title: 'بدأها ثلاثة أصدقاء',
    paragraphs: [
      ['بدأ آسيان كاسل في يوليو 2026 بثلاثة أصدقاء وأمنية واحدة: طعم أصيل في كل طبق.'],
      ['تتصدر أطباق كيرالا والأطباق العربية قائمة متعددة المطابخ، وبجانبها المشويات وأطباق الحي الصيني المحببة.'],
      ['لحم طازج مختار بعناية. بلا مواد حافظة. بلا ألوان صناعية.'],
    ],
    actions: [{ label: 'اقرأ قصتنا' }],
  })

  applyPatch(doors, {
    eyebrow: { label: 'طاولتك، بطريقتك' },
    title: 'تناول طعامك هنا أو خذه إلى المنزل',
    doors: [
      {
        title: 'في المطعم',
        text: 'أرسل طلب طاولة عبر واتساب. تُؤكَّد طاولتك عندما نرد.',
        action: { label: 'احجز طاولة' },
      },
      {
        title: 'خذه إلى المنزل',
        text: 'اطلب عبر واتساب، أو عبر تطبيق توصيل.',
        action: { label: 'اطلب طعامك' },
      },
    ],
    partnersLabel: 'نخدمكم عبر:',
  })

  applyPatch(eventsStrip, {
    eyebrow: { label: 'الأعراس والمناسبات' },
    title: 'الأعراس والاحتفالات',
    text: 'قدّمنا طعاماً لمناسبات تتراوح بين 500 و2,000 طبق تقريباً.',
    action: { label: 'الطلبات الكبيرة والمناسبات' },
  })

  applyPatch(findUs, {
    eyebrow: { label: 'زورونا' },
    title: 'اعثر علينا في بو شغارة',
    action: { label: 'الساعات والمواقف والاتجاهات' },
  })

  applyPatch(menuRegistry, {
    eyebrow: { label: 'قائمتنا' },
    title: 'اختر وجبتك',
    priceNote: 'جميع الأسعار بالدرهم الإماراتي.',
    indexLabel: 'أقسام القائمة',
    servingNow: {
      label: 'يُقدَّم الآن',
      hint: 'الأطباق التي تبدأ لاحقاً تبقى في القائمة باهتة مع وقتها.',
      unavailable: { from: 'من', tomorrow: 'غداً من' },
    },
    closing: {
      text: 'تطلب لمناسبة؟',
      bulk: { label: 'الطلبات الكبيرة والمناسبات' },
      order: { label: 'اطلب لليوم' },
    },
    print: { heading: 'آسيان كاسل · القائمة', details: `الشارع 38، بو شغارة، الشارقة، الإمارات العربية المتحدة · ${PHONE} · الأسعار بالدرهم` },
  })

  const chapters = ['الصباح', 'للبداية', 'مائدة كيرالا', 'مشويات الفحم', 'الحي الصيني', 'حلويات ومبرّدات', 'المشروبات الساخنة']
  chapters.forEach((label, index) => {
    menuChapters[index].label = label
  })
}
