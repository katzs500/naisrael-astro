// Site-wide settings. Change a phone number, email or logo here once and it
// updates everywhere on the site.

export const site = {
  name: 'מכורים אנונימיים ישראל',
  description:
    'בעיית סמים? אנחנו יכולים ויכולות לעזור. היינו שם. מכורים אנונימיים היא תוכנית תמיכה ללא תשלום המבוססת על עזרה הדדית של מכורים ומכורות.',
  phone: '033-747474',
  phoneTel: '033747474',
  emails: {
    web: 'web@naisrael.org.il',
    info: 'info@naisrael.org.il',
    presentations: 'hello@naisrael.org.il',
  },
  shopUrl: 'https://shop.naisrael.org.il/',

  // Images live at the same /wp-content/uploads/ paths as on the old site,
  // so every old link keeps working (see README: "Copy the files").
  logo: '/wp-content/uploads/2026/08/NA-Logo-HEB.png',
  logoWhite: '/wp-content/uploads/2026/08/NA-Logo-Heb-White.png',
  ogImage: '/wp-content/uploads/2015/12/na-logo-white-new.png',
  favicon: '/wp-content/uploads/2016/01/cropped-מסורת-7-ריבוע-192x192.jpg',
  appleIcon: '/wp-content/uploads/2016/01/cropped-מסורת-7-ריבוע-180x180.jpg',
  bulletIcon: '/wp-content/uploads/2021/09/443-4431039_na-service-symbol-narcotics-anonymous-logo2.png',

  // Google Ads tag the old site loads. Set to '' to remove it.
  googleAdsId: 'AW-979704926',

  // Daily-reading audio files, named MM_DD.mp3 (12_16.mp3 …).
  jftAudioBase: '/jft/',

  otherLanguages: [
    { label: 'العربية', href: '/ar/?page_id=85', lang: 'ar' },
    { label: 'English', href: '/en/meetings/', lang: 'en' },
    { label: 'Pусский', href: '/rus/', lang: 'ru' },
  ],
};
