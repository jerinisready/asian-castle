/*
 * Arabic tab titles and descriptions for each page. UNREVIEWED DRAFT: a native speaker must read it before launch.
 * This file imports nothing from the app, so the build can read it to write the /ar/ HTML files.
 */
const BRAND = 'آسيان كاسل'

export const arPages: Record<string, { title: string; description: string }> = {
  home: {
    title: `مطعم ${BRAND} · الشارقة`,
    description: 'من نكهات كيرالا إلى أشهى المأكولات من مختلف أنحاء العالم. اكتشفوا مطعم آسيان كاسل في الشارقة، الإمارات العربية المتحدة.',
  },
  menu: {
    title: `قائمة الطعام · ${BRAND}`,
    description: 'قائمة آسيان كاسل: أطباق كيرالا والأطباق العربية والمشويات وأطباق الحي الصيني بأسعار بالدرهم الإماراتي.',
  },
  order: {
    title: `اطلب · ${BRAND}`,
    description: 'اطلب من آسيان كاسل عبر واتساب، أو خذ طلبك إلى المنزل عبر شركاء التوصيل في بو شغارة.',
  },
  reserve: {
    title: `احجز طاولة · ${BRAND}`,
    description: 'أرسل طلب حجز طاولة في آسيان كاسل، بو شغارة، الشارقة. نؤكد الحجز عبر واتساب.',
  },
  bulk: {
    title: `تموين الأعراس والمناسبات في الشارقة · ${BRAND}`,
    description: 'تموين لحفلات الزفاف والنكاح والخطوبة وأعياد الميلاد والفعاليات والإفطار الرمضاني في الشارقة والإمارات. أنشئ تقديراً وأرسله عبر واتساب.',
  },
  story: {
    title: `قصتنا · ${BRAND}`,
    description: 'آسيان كاسل في بو شغارة، الشارقة: مطعم متعدد المطابخ أسسه ثلاثة أصدقاء، وما نعد به في مطبخنا.',
  },
  visit: {
    title: `زورونا · ${BRAND}`,
    description: 'ساعات العمل والعنوان والمواقف والاتجاهات إلى آسيان كاسل، الشارع 38، بو شغارة، الشارقة.',
  },
  privacy: {
    title: `الخصوصية ومسببات الحساسية · ${BRAND}`,
    description: 'كيف يتعامل آسيان كاسل مع معلوماتك، وكيف تسألنا عن مسببات الحساسية.',
  },
}
