// Main menu – same structure as the old WordPress menu.
// An item without `href` is a label that only opens its sub-menu.

export interface NavItem {
  label: string;
  href?: string;
  external?: boolean;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  { label: 'דף הבית', href: '/' },
  {
    label: 'אודות',
    href: '/about-na/',
    children: [
      { label: 'מה זה מכורים אנונימיים?', href: '/about-na/what-is-na/' },
      { label: 'האם זה מתאים לי?', href: '/about-na/am-i-an-addict/' },
      { label: 'איך זה עובד?', href: '/about-na/how-it-works/' },
      { label: 'מידע למשפחות', href: '/about-na/families/' },
      { label: 'שאלות נפוצות', href: '/about-na/faq/' },
      { label: 'אנ-איי בעולם', href: '/about-na/na-world-sites/' },
      { label: '40 שנות אנ-איי ישראל', href: '/40years/' },
    ],
  },
  { label: 'פגישות', href: '/meetings/' },
  { label: 'רק להיום', href: '/just-for-today/' },
  {
    label: 'לחברי אנ-איי',
    href: '/for-na-members/',
    children: [
      { label: 'הודעות ואירועים', href: '/for-na-members/events-and-announcements/' },
      {
        label: 'שירות באנ-איי',
        href: '/for-na-members/service-in-na/',
        children: [
          { label: 'הצטרפות לשירות בקבוצה', href: '/for-na-members/service-in-na/group/' },
          { label: 'הצטרפות לשירות באיזור', href: '/for-na-members/service-in-na/area/' },
          {
            label: 'הצטרפות לשירות בוועדה המחוזית',
            href: '/for-na-members/service-in-na/region/',
            children: [
              { label: 'טופס הגשת מועמדות – ועדה מחוזית', href: '/for-na-members/service-in-na/region/tofes/' },
            ],
          },
          { label: 'הצטרפות לשירות בפורום הבינלאומי', href: '/for-na-members/service-in-na/world-forum/' },
        ],
      },
      { label: 'עדכון פגישות', href: '/for-na-members/meetings-updates-2/' },
      { label: 'הורדות', href: '/for-na-members/docs/' },
      { label: 'דוחות', href: '/for-na-members/reports/' },
    ],
  },
  { label: 'חנות', href: 'https://shop.naisrael.org.il/', external: true },
  {
    label: 'ספרות',
    children: [
      { label: 'ספרות להורדה', href: '/literature-downloads/' },
      { label: 'חנות אנ-איי', href: '/store/' },
      { label: 'מחירון', href: '/store/מחירון-ספרות/' },
      { label: 'חנויות', href: '/stores/' },
      { label: 'מגזין “הפעם האחרונה”', href: '/lasttime/' },
    ],
  },
  { label: 'לאנשי מקצוע', href: '/professionals/' },
  { label: 'צרו קשר', href: '/contact/' },
];

export const footerNav: NavItem[] = [
  { label: 'דף הבית', href: '/' },
  { label: 'פגישות', href: '/meetings/' },
  { label: 'רק להיום', href: '/just-for-today/' },
  { label: 'אירועים', href: '/for-na-members/events-and-announcements/' },
  { label: 'ספרות', href: '/store/' },
  { label: 'מידע למשפחות', href: '/about-na/families/' },
  { label: 'לאנשי ונשות מקצוע', href: '/professionals/' },
  { label: 'צור קשר', href: '/contact/' },
];
