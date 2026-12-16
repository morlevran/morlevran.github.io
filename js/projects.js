/*
  כל המידע שמשתנה נמצא כאן.
  שדה ריק ('' או []) לא מוצג באתר.

  טקסט באנגלית בתוך משפט בעברית כותבים בין סוגריים כפולים: [[Google Play]]
  כך קוראי מסך יקריאו אותו באנגלית.
*/

window.SITE_CONTACT = {
  email: '',        // לדוגמה: name@example.com
  github: '',       // כתובת מלאה: https://github.com/username
  linkedin: '',     // כתובת מלאה: https://www.linkedin.com/in/username
  formEndpoint: ''  // כתובת הטופס מ-Formspree
};

/*
  show: false מסתיר פרויקט בלי למחוק אותו.
  logo: תמונת לוגו במקום האיור (לא חובה)
  icon: אחד מהאיורים 'times', 'nikud', 'dialer', 'pill', 'tasks'. כל ערך אחר יציג איור כללי.
  screenshots: רשימה של { src: 'images/file.webp', alt: 'מה רואים בתמונה', width: 540, height: 960 }
  links: רשימה של { label: 'טקסט הקישור', url: 'https://...' }
  שימו לב: לא מוסיפים כאן קישורים לקוד מקור או לקובצי התקנה.
*/
window.SITE_PROJECTS = [
  {
    show: true,
    icon: 'times',
    logo: 'images/times-logo.webp',
    name: 'הרפתקאות לוח הכפל ([[Times Tables Realms]])',
    platform: 'אפליקציה לילדים לאנדרואיד',
    status: 'בבדיקה סגורה ב-[[Google Play]]',
    description: 'אוסף משחקים לתרגול כפל וחילוק (לוח הכפל 2–12). רמת הקושי מתאימה את עצמה לילד, מזהה איפה קשה לו ומעודדת הצלחה.',
    features: ['רמת קושי מסתגלת שלומדת את נקודות החולשה', 'עברית ואנגלית', 'לוחות כפל להדפסה', 'החיה נוקי: מגדלים אותה בתלת-ממד ומטפלים בה'],
    screenshots: [
      { src: 'images/times-1.webp', width: 540, height: 1140, alt: 'מסך הבית: אריה תלת-ממדי וכפתורים לאליפות המהירות, לחיה שלך ולמשחקי כפל' },
      { src: 'images/times-2.webp', width: 540, height: 1140, alt: 'תפריט המשחקים: איקס עיגול, דג הכפל, סולמות ונחשים, סנייק, מבוך הכפל, ביצים וציפורים' },
      { src: 'images/times-3.webp', width: 540, height: 1140, alt: 'מבוך הכפל: אריה אוסף כוכבים במבוך ירוק, בין שיחים ודבורה' },
      { src: 'images/times-4.webp', width: 540, height: 960, alt: 'נוקי בגיל שנה: גור טורקיז עם עיניים גדולות ומוצץ, ומלאי של תפוח, בקבוק וכדור' },
      { src: 'images/times-5.webp', width: 540, height: 960, alt: 'נוקי בגיל שלוש, עם אוזניים זקופות ומשקפיים עגולים, ובמלאי המבורגר ופיצה' },
      { src: 'images/times-6.webp', width: 540, height: 960, alt: 'נוקי בגיל חמש לצד בת הזוג הוורודה, עם מתנות במלאי' }
    ],
    en: {
      name: 'Times Tables Realms',
      platform: 'Kids\' app for Android',
      status: 'Closed testing on Google Play',
      description: 'A collection of games for practicing multiplication and division (times tables 2–12). The difficulty adapts to each child, finds where they struggle and encourages success.',
      features: ['Adaptive difficulty that learns the child\'s weak spots', 'Hebrew and English', 'Printable times tables', 'Nuki the pet: raise it in 3D and take care of it'],
      alts: [
        'Home screen: a 3D lion and buttons for the speed championship, your pet and the multiplication games',
        'Games menu: tic-tac-toe, multiplication fish, snakes and ladders, snake, multiplication maze, eggs and birds',
        'Multiplication maze: a lion collecting stars in a green maze, among bushes and a bee',
        'Nuki at age one: a turquoise pup with big eyes and a pacifier, with an apple, a bottle and a ball in the inventory',
        'Nuki at age three, with upright ears and round glasses, with a burger and a pizza in the inventory',
        'Nuki at age five next to his pink partner, with gifts in the inventory'
      ]
    },
    links: []
  },
  {
    show: true,
    icon: 'tasks',
    logo: 'images/taskim-logo.webp',
    name: '[[Taskim]]',
    platform: 'אפליקציה לזוגות לאנדרואיד',
    status: '',
    description: 'אפליקציה לזוג לניהול משותף של הבית: רשימות משימות וקניות, יומן, ומעקב תחזוקה וביטוחים. הכול מסתנכרן בין שני הטלפונים.',
    features: ['רשימות משימות וקניות משותפות', 'יומן משותף', 'מעקב תחזוקה וביטוחים', 'היסטוריה והתראות'],
    screenshots: [
      { src: 'images/taskim-1.webp', width: 540, height: 1110, alt: 'רשימת קניות לשבת, מחולקת לקטגוריות כמו פירות וירקות, מקרר ובשר, עם כמויות ופריט אחד מסומן כבוצע' },
      { src: 'images/taskim-2.webp', width: 540, height: 1110, alt: 'רשימת משימות הבית: כל משימה עם תאריך, מי אחראי עליה וסימון עדיפות, ושלושה מסננים לפי מי שהמשימה שלו' },
      { src: 'images/taskim-3.webp', width: 540, height: 1110, alt: 'יומן זוגי של דצמבר עם נקודות בימים שיש בהם אירועים, ורשימת האירועים הקרובים עם שעה ותזכורת' },
      { src: 'images/taskim-4.webp', width: 540, height: 1110, alt: 'מסך התחזוקה: טיפול שנתי וצמיגים לרכב, ולכל פריט כמה זמן עבר מאז הביצוע האחרון' },
      { src: 'images/taskim-5.webp', width: 540, height: 1110, alt: 'חידוש ביטוחים: ביטוח רכב מקיף וביטוח דירה, עם התאריך שבו הביטוח פג וכמה זמן נשאר' }
    ],
    en: {
      name: 'Taskim',
      platform: 'App for couples, for Android',
      status: '',
      description: 'An app for couples to run the home together: shared task and shopping lists, a calendar, and tracking of maintenance and insurance. Everything syncs between the two phones.',
      features: ['Shared task and shopping lists', 'Shared calendar', 'Maintenance and insurance tracking', 'History and notifications'],
      alts: [
        'A shopping list for Shabbat, split into categories such as fruit and vegetables, fridge and meat, with quantities and one item checked off',
        'The household task list: each task with a date, who is responsible and a priority mark, and three filters by owner',
        'A shared couple calendar for December with dots on the days that have events, and the upcoming events with time and reminder',
        'The maintenance screen: annual service and tires for the car, and for each item the time since it was last done',
        'Insurance renewals: comprehensive car insurance and home insurance, with the expiry date and the time left'
      ]
    },
    links: []
  },
  {
    show: true,
    icon: 'nikud',
    name: 'ניקודים',
    platform: 'אפליקציה לאנדרואיד',
    status: '',
    description: 'אפליקציה חינוכית שעוזרת לתלמידים להבין איך נשמע טקסט מנוקד.',
    features: ['תיבת טקסט גדולה עם גופן ברור', 'מקלדת ניקוד עם מקשים גדולים', 'השמעת הטקסט עם ניקוד ובלי ניקוד', 'מילים מפתיעות: אותן אותיות, משמעות אחרת'],
    screenshots: [
      { src: 'images/nikud-1.webp', width: 540, height: 1140, alt: 'המסך הראשי: המילים שלום עולם בניקוד, כפתורי השמעה ומקלדת ניקוד' },
      { src: 'images/nikud-2.webp', width: 540, height: 1140, alt: 'מילה מפתיעה: דָּבָר לעומת דִּבֵּר, כל אחת עם הסבר וכפתור השמעה' }
    ],
    en: {
      name: 'Nikudim (Hebrew Vowels)',
      platform: 'App for Android',
      status: '',
      description: 'An educational app that helps students hear how vowelized Hebrew text sounds.',
      features: ['A large text box with a clear font', 'A vowel keyboard with big keys', 'Plays the text with and without vowel marks', 'Surprising words: the same letters, a different meaning'],
      alts: [
        'Main screen: the words "hello world" with vowel marks, playback buttons and a vowel keyboard',
        'A surprising word: two readings of the same letters, each with an explanation and a play button'
      ]
    },
    links: []
  },
  {
    show: true,
    icon: 'dialer',
    name: '[[Giant Dialer]]',
    platform: 'אפליקציה לאנדרואיד',
    status: '',
    description: 'חייגן עם כפתורים ומספרים גדולים במיוחד, שקל לראות וללחוץ עליהם.',
    features: [],
    sections: [
      { title: 'מצב נהיגה', text: 'כשהטלפון מתחבר ל-[[Bluetooth]] של הרכב, האפליקציה מזהה את זה ועוברת למצב נהיגה: לחיצה על איש קשר מחייגת מיד, בלי מסך אישור, והמסך נשאר דלוק זמן ארוך יותר. אפשר לבחור אילו מכשירי [[Bluetooth]] נחשבים רכב, ולבקש שהאפליקציה תשאל לפני כל מעבר. כשהחיבור נפסק, ההגדרות חוזרות בדיוק כמו שהיו.' }
    ],
    screenshots: [
      { src: 'images/dialer-1.webp', width: 540, height: 1140, alt: 'מסך הבית בטלפון עם כפתורי תמונה גדולים לאנשי קשר לדוגמה' },
      { src: 'images/dialer-2.webp', width: 540, height: 1140, alt: 'מסך הפתיחה: הסבר וכפתור גדול ליצירת כפתורי חיוג' },
      { src: 'images/dialer-3.webp', width: 540, height: 1140, alt: 'מסך ההגדרות: שפה, אופן החיוג וגודל השם' }
    ],
    en: {
      name: 'Giant Dialer',
      platform: 'App for Android',
      status: '',
      description: 'A dialer with extra-large buttons and numbers that are easy to see and tap.',
      features: [],
      sections: [
        { title: 'Car Mode', text: 'When the phone connects to the car over Bluetooth, the app notices and switches to a driving setup: tapping a contact dials at once, with no confirmation screen, and the screen stays on for longer. You choose which Bluetooth devices count as the car, and can ask the app to check with you first. When the connection ends, the settings go back exactly as they were.' }
      ],
      alts: [
        'Home screen on the phone, with big photo buttons for sample contacts',
        'Welcome screen: an explanation and a big button for creating dial buttons',
        'Settings screen: language, dialing method and name size'
      ]
    },
    links: []
  }
];

/* טקסטים קבועים בשתי השפות */
window.SITE_TEXT = {
  he: {
    lang: 'he', dir: 'rtl',
    title: 'מור לברן ורסנו – תיק עבודות',
    description: 'תיק העבודות של מור לברן ורסנו, מהנדסת תוכנה.',
    skip: 'דלג לתוכן הראשי',
    brand: 'מור לברן ורסנו · מהנדסת תוכנה',
    heroTitle: 'הפרויקטים שלי',
    noscript: 'רשימת הפרויקטים לא נטענה. נסו לרענן את הדף או לפתוח אותו בדפדפן אחר.',
    footer: 'מור לברן ורסנו · כל הזכויות שמורות',
    viewer: 'צילום מסך מוגדל',
    close: 'סגירה'
  },
  en: {
    lang: 'en', dir: 'ltr',
    title: 'Mor Levran Versano – Portfolio',
    description: 'The portfolio of Mor Levran Versano, software engineer.',
    skip: 'Skip to main content',
    brand: 'Mor Levran Versano · Software Engineer',
    heroTitle: 'My Projects',
    noscript: 'The project list did not load. Try refreshing the page or opening it in another browser.',
    footer: 'Mor Levran Versano · All rights reserved',
    viewer: 'Enlarged screenshot',
    close: 'Close'
  }
};
