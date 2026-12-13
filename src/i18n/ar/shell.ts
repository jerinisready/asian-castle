/*
 * Arabic: the site frame (header, footer, small interface words), the hours table and the day's wording.
 * UNREVIEWED DRAFT: a native speaker must read it before launch (see ../status.ts).
 * WhatsApp messages stay in English on purpose: the team reads them, and they carry English dish names.
 */
import { dayparts, seasons } from '../../data/moments'
import { footer, header, site } from '../../data/site'
import { ui } from '../../data/ui'
import { applyPatch } from '../merge'

/** A phone number kept as one left-to-right unit, so "+971 50 907 5349" is not reordered inside Arabic text. */
export const PHONE = '\u2066+971 50 907 5349\u2069'

export function applyShell(): void {
  applyPatch(site, {
    phone: { display: PHONE },
    name: 'آسيان كاسل',
    tagline: 'متعدد المطابخ • بو شغارة',
    logo: { alt: 'شعار مطعم آسيان كاسل' },
    addressLines: ['الشارع 38، بو شغارة', 'الشارقة، الإمارات العربية المتحدة'],
    hoursTable: [
      { label: 'الإثنين – الخميس', hours: '7:00 ص – 12:00 ص' },
      { label: 'الجمعة – الأحد', hours: '7:00 ص – 2:00 ص' },
      { label: 'العطل الرسمية', hours: '7:00 ص – 2:00 ص' },
    ],
    lateHoursNote: 'قائمة المساء حتى وقت الإغلاق',
    // The delivery apps keep their own names; only the WhatsApp entry is a phrase.
    deliveryPartners: [{}, {}, {}, {}, { name: 'راسلنا على واتساب' }],
  })

  applyPatch(header, {
    nav: [{ label: 'القائمة' }, { label: 'اطلب' }, { label: 'احجز' }, { label: 'قصتنا' }, { label: 'زورونا' }],
    more: [{ label: 'الطلبات الكبيرة والمناسبات' }, { label: 'الخصوصية ومسببات الحساسية' }],
    reserve: { label: 'احجز طاولة' },
    cartLabel: 'طلبك',
    skipLink: { label: 'تخطَّ إلى المحتوى الرئيسي' },
    mobileNav: {
      openLabel: 'افتح القائمة',
      closeLabel: 'أغلق القائمة',
      title: 'آسيان كاسل',
      whatsapp: { label: 'تواصل عبر واتساب' },
    },
    theme: {
      label: 'ألوان الموقع',
      modes: {
        auto: { label: 'تلقائي: يتبع شروق الشمس وغروبها في الشارقة' },
        day: { label: 'ألوان النهار' },
        dark: { label: 'ألوان الليل' },
      },
    },
    sound: { label: 'الموسيقى الخلفية' },
  })

  applyPatch(footer, {
    about: {
      description: 'مطبخ متعدد المطابخ في قلب بو شغارة، الشارقة.',
      eyebrow: 'بو شغارة • الشارقة • الإمارات',
    },
    hours: { heading: 'ساعات العمل' },
    contact: { heading: 'تواصل معنا', whatsappLabel: 'تواصل عبر واتساب', emailLabel: 'الولائم الخاصة:' },
    partners: { heading: 'اطلب عبر شركائنا', description: 'خذ طعامنا إلى منزلك عبر تطبيقات التوصيل هذه.' },
    copyright: `© ${new Date().getFullYear()} مطعم آسيان كاسل ذ.م.م. الشارقة، الإمارات. جميع الحقوق محفوظة.`,
    pageLinks: [
      { label: 'القائمة' },
      { label: 'اطلب' },
      { label: 'احجز' },
      { label: 'الطلبات الكبيرة والمناسبات' },
      { label: 'قصتنا' },
      { label: 'زورونا' },
    ],
    legalLinks: [{ label: 'الخصوصية ومسببات الحساسية' }],
    weatherCredit: { label: 'بيانات الطقس من Open-Meteo.com' },
    credits: {
      label: 'الشكر والحقوق',
      title: 'الشكر وحقوق النشر',
      items: [
        { label: 'الطقس', text: 'بيانات الطقس من Open-Meteo.com (ترخيص CC BY 4.0).' },
        { label: 'الخطوط', text: 'كورمورانت غارامون ومانروب وسينزل ونوتو نسخ ونوتو سانس العربي، من خطوط جوجل (ترخيص SIL للخطوط المفتوحة).' },
        { label: 'الأيقونات', text: 'أيقونات Material Symbols من جوجل (ترخيص Apache 2.0).' },
        { label: 'الموسيقى', text: 'موسيقى خلفية بصوت Viacheslav Starostin.' },
      ],
    },
  })

  applyPatch(ui, {
    closing: 'الإغلاق',
    served: 'يُقدَّم {from} – {to}',
    servedToClose: 'يُقدَّم من {from} حتى الإغلاق',
    askPrice: 'اسأل عن سعر اليوم',
    item: 'صنف',
    items: 'أصناف',
    sections: 'الأقسام',
    primary: 'التنقل الرئيسي',
    pages: 'الصفحات',
    legal: 'قانوني',
    close: 'إغلاق',
    privacySection: 'الخصوصية ومسببات الحساسية',
    buildEstimate: 'أنشئ تقديراً',
    askWhatsApp: 'اسأل عبر واتساب',
    whatsapp: 'واتساب',
  })

  applyPatch(dayparts, {
    beforeBreakfast: 'يبدأ الإفطار الساعة {breakfastFrom}',
    breakfast: 'الإفطار متاح حتى {breakfastTo}',
    beforeLunch: 'يبدأ الغداء الساعة {lunchFrom}',
    lunch: 'نقدّم الغداء الآن',
    chai: 'وقت الشاي: المشروبات الساخنة جاهزة',
    grill: 'مشواة الفحم مشتعلة',
    late: 'تبقى مشواة الفحم مشتعلة حتى {closes}',
    closed: 'نفتح الساعة {opens}',
    closedTomorrow: 'نفتح غداً الساعة {opens}',
    elsewhere: 'الساعة الآن {time} في الشارقة',
  })

  applyPatch(seasons, {
    iftarLine: 'الإفطار في الشارقة نحو الساعة {time}',
    weatherNote: {
      hot: 'الحرارة {temp}°م في الشارقة، لذلك نقدّم المشروبات الباردة أولاً.',
      cool: 'الحرارة {temp}°م في الشارقة، لذلك نقدّم المشروبات الساخنة والشوربات أولاً.',
      rain: 'تمطر في الشارقة، لذلك نقدّم المشروبات الساخنة والشوربات أولاً.',
    },
    moments: [
      { label: 'اليوم الوطني الإماراتي', greeting: 'كل عام والإمارات بخير، يوم وطني سعيد من جميع فريقنا.' },
      { label: 'رمضان', greeting: 'رمضان كريم.' },
      { label: 'عيد الفطر', greeting: 'عيد مبارك.' },
      { label: 'عيد الأضحى', greeting: 'عيد مبارك.' },
      { label: 'أونام', greeting: 'أونام سعيد.' },
      { label: 'فيشو', greeting: 'فيشو سعيد.' },
      { label: 'رأس السنة', greeting: 'نتمنى لكم عاماً جديداً سعيداً.' },
    ],
  })
}
