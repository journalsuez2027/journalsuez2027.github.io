/* =========================================================================
   جورنال السويس — content.js
   -------------------------------------------------------------------------
   الملف ده فيه النصوص اللي بتتكرر في كل الصفحات:
   الهيدر، النافبار، شريط العاجل، الأكثر قراءة، النشرة، والفوتر.
   عدّل هنا مرة واحدة، وهيتغيّر في الموقع كله.

   ملاحظة: نصوص كل صفحة (الخبر، القسم، من نحن...) موجودة في ملف الـ HTML
   بتاعها نفسه، بين تعليقات عربية واضحة.
   ========================================================================= */

/* ---------- بيانات الموقع العامة ---------- */
const SITE = {
  name: "جورنال السويس",
  tagline: "جريدة تدريبية يصدرها طلاب قسم الصحافة والنشر الرقمي بكلية الإعلام وتكنولوجيا الاتصال - جامعة السويس",
  hashtag: "#جورنال_السويس",
  date: "الأحد 27 ديسمبر 2026",
  issue: "العدد 142",
  about: "منصة إخبارية من مدينة السويس: أخبار المدينة والمجرى الملاحي والاقتصاد والثقافة، بتحرير يعتمد على المعلومة الموثقة.",
  copyright: "© 2026 جورنال السويس — جميع الحقوق محفوظة.",
  /* سطر التوضيح اللي بيظهر في فوتر كل الصفحات — غيّر النص هنا وبيتغير في الموقع كله */
  demo: "موقع تدريبي أعدّه طلاب كلية الإعلام — جامعة السويس.",
  latin: "JOURNAL SUEZ"
};

/* ---------- أقسام الموقع (النافبار + الفوتر) ---------- */
/* key: بتربط القسم بالصفحة عشان يتعلّم في النافبار — سيبها زي ما هي */
const NAV = [
  { key: "home",           label: "الرئيسية",      href: "index.html" },
  { key: "news",           label: "أخبار السويس",  href: "section-news.html" },
  { key: "economy",        label: "اقتصاد",        href: "section-economy.html" },
  { key: "sports",         label: "رياضة",         href: "section-sports.html" },
  { key: "culture",        label: "ثقافة",         href: "section-culture.html" },
  { key: "investigations", label: "تقارير وتحقيقات", href: "section-investigations.html" },
  { key: "opinion",        label: "مقالات",        href: "section-opinion.html" },
  { key: "files",          label: "ملفات",         href: "section-investigations.html" },
  /* «المزيد»: مش لينك، زرار بيفتح قائمة الأقسام اللي تحت */
  { key: "more",           label: "المزيد",        href: "#", more: true }
];

/* ---------- قائمة «المزيد» (أقسام زيادة في النافبار) ---------- */
const MORE_LINKS = [
  { label: "تكنولوجيا",     href: "section-tech.html" },
  { label: "أسعار وأسواق",  href: "section-markets.html" },
  { label: "حوادث",         href: "section-accidents.html" },
  { label: "تعليم وجامعات", href: "section-education.html" },
  { label: "محافظات",       href: "section-governorates.html" }
];

/* ---------- حسابات السوشيال ---------- */
/* حطّ لينك الحساب مكان # لما الحسابات تتعمل */
const SOCIAL = [
  { name: "فيسبوك", label: "صفحة جورنال السويس على فيسبوك", url: "https://www.facebook.com/share/19C44EoTET/", icon: "facebook" }
];

/* ---------- شريط العاجل ---------- */
const TICKER = [
  { text: "المنطقة الحرة بالسويس: 5 مشروعات جديدة و166 فرصة عمل", href: "article-cement.html" },
  { text: "المصري يفوز على الجونة 5-2 على استاد السويس", href: "article-academy.html" },
  { text: "خطة السويس 2026/2027: 43 مشروعًا ومنطقة حرة مقترحة", href: "article-kornish.html" }
];

/* ---------- الأكثر قراءة (بيظهر في كل الصفحات) ---------- */
const MOST_READ = [
  { text: "5 مشروعات جديدة بالمنطقة الحرة و166 فرصة عمل", href: "article-cement.html" },
  { text: "افتتاح تطوير ميناء السخنة: 5 أحواض وأرصفة 18 كيلومترًا", href: "article-rainwater.html" },
  { text: "المصري يفوز على الجونة 5-2 على استاد السويس", href: "article-academy.html" },
  { text: "خطة السويس 2026/2027: 43 مشروعًا", href: "article-kornish.html" },
  { text: "أسعار الأسماك في منافذ السويس", href: "article-culture.html" }
];

/* ---------- النشرة ---------- */
const NEWSLETTER = {
  title: "نشرة جورنال السويس",
  text: "خبر واحد مختار كل صباح، يصلك قبل القهوة."
};

/* ---------- أعمدة الفوتر ---------- */
const FOOTER_SECTIONS = [
  { label: "أخبار السويس", href: "section-news.html" },
  { label: "اقتصاد", href: "section-economy.html" },
  { label: "رياضة", href: "section-sports.html" },
  { label: "ثقافة", href: "section-culture.html" },
  { label: "تقارير وتحقيقات", href: "section-investigations.html" },
  { label: "مقالات", href: "section-opinion.html" },
  /* الأقسام اللي جوه «المزيد» — بتظهر في الفوتر كمان */
  { label: "تكنولوجيا", href: "section-tech.html" },
  { label: "أسعار وأسواق", href: "section-markets.html" },
  { label: "حوادث", href: "section-accidents.html" },
  { label: "تعليم وجامعات", href: "section-education.html" },
  { label: "محافظات", href: "section-governorates.html" }
];

const FOOTER_PAPER = [
  { label: "من نحن", href: "about.html" },
  { label: "فريق التحرير", href: "about.html#team" },
  { label: "سياسة النشر", href: "about.html#policy" },
  { label: "الإعلان معنا", href: "contact.html" },
  { label: "اتصل بنا", href: "contact.html" }
];

/* =========================================================================
   من هنا لتحت: كود بيبني الهيدر والفوتر. مش محتاج تعدّل فيه.
   ========================================================================= */

const ICONS = {
  facebook: '<svg viewBox="0 0 24 24"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.25-1.5 1.5-1.5H16.6V4.4A21 21 0 0 0 14.3 4.3c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
};

function socialHTML(dark) {
  const cls = dark ? "social social-dark" : "social";
  return '<div class="' + cls + '">' + SOCIAL.map(function (s) {
    return '<a href="' + s.url + '" target="_blank" rel="noopener" aria-label="' + (s.label || s.name) + '">' + ICONS[s.icon] + '</a>';
  }).join('') + '</div>';
}

/* الهيدر: الشريط العلوي + الماستر + النافبار */
function renderHeader() {
  const nav = NAV.map(function (n) {
    if (n.more) {
      return '<li class="nav-more" data-nav="' + n.key + '">' +
        '<button class="nav-more-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="more-menu">' +
        n.label + ICONS.chev + '</button></li>';
    }
    return '<li data-nav="' + n.key + '"><a href="' + n.href + '">' + n.label + '</a></li>';
  }).join('');

  /* القائمة بتتحط جوه .nav مش جوه .nav-list، لأن الشريط بيتسحب أفقيًا وبيقص أي حاجة طالعة منه */
  const moreMenu = '<ul class="nav-more-menu" id="more-menu" hidden>' + MORE_LINKS.map(function (m) {
    return '<li><a href="' + m.href + '">' + m.label + '</a></li>';
  }).join('') + '</ul>';

  return '' +
  '<div class="topline">' +
    '<div class="wrap topline-in">' +
      '<div class="topline-meta">' +
        /* التاريخ + الوقت: site.js بيحدّثهم من توقيت القاهرة، ولو مش اشتغل يفضل التاريخ الثابت */
        '<span class="date"><span class="date-text">' + SITE.date + '</span><span class="clock" hidden></span></span>' +
        /* وقت آخر تحديث حقيقي من هيدر الصفحة — بيتحسب في site.js، ولو مش متاح بيفضل مخفي */
        '<span class="updated-wrap" hidden><span class="sep"></span><span class="updated"></span></span>' +
        '<span class="sep"></span>' +
        '<span class="issue">' + SITE.issue + '</span>' +
        /* الطقس: بيتجاب لحظيًا من Open-Meteo في site.js، ولو المصدر وقع بيفضل مخفي.
           الفاصل جوه الـwrap عشان مايفضلش خط فاضي لما الخانة تختفي */
        '<span class="weather-wrap" hidden><span class="sep"></span><span class="weather"></span></span>' +
      '</div>' +
      '<div class="topline-social">' + socialHTML(false) + '</div>' +
    '</div>' +
  '</div>' +

  '<header class="masthead">' +
    '<div class="wrap mast-in">' +
      '<a class="brand" href="index.html"><img src="assets/logo.png" alt="جورنال السويس — Journal Suez"></a>' +
      '<p class="mast-kicker">' + SITE.tagline + '</p>' +
      '<div class="mast-tools">' +
        '<form class="search" data-search role="search">' +
          '<input type="search" name="q" placeholder="ابحث في جورنال السويس" aria-label="بحث">' +
          '<button type="submit" aria-label="بحث">' + ICONS.search + '</button>' +
        '</form>' +
        '<a class="btn-sub" href="contact.html#subscribe">اشترك</a>' +
      '</div>' +
    '</div>' +
  '</header>' +

  '<nav class="nav"><div class="wrap nav-in">' +
    '<ul class="nav-list">' + nav + '</ul>' +
    '<div class="nav-side">' +
      '<span class="stripes"><i></i><i></i><i></i></span>' +
      '<a href="index.html#most-read" class="nav-extra">الأكثر قراءة</a>' +
    '</div>' +
  '</div>' + moreMenu + '</nav>';
}

/* شريط العاجل */
function renderTicker() {
  const items = TICKER.map(function (t) {
    return '<li><a href="' + t.href + '">' + t.text + '</a></li>';
  }).join('');
  // النسخة التانية للّفة: مخفية عن قارئ الشاشة ومش بتاخد focus بالكيبورد
  const itemsDup = TICKER.map(function (t) {
    return '<li><a href="' + t.href + '" tabindex="-1">' + t.text + '</a></li>';
  }).join('');
  // الشريط بيمشي: نسختين من نفس العناوين جوه مسار واحد، عشان اللفة تبقى seamless
  return '<div class="ticker"><div class="wrap ticker-in">' +
    '<span class="ticker-tag"><span class="dot"></span>عاجل</span>' +
    '<div class="ticker-scroll"><div class="ticker-track">' +
      '<ul class="ticker-list">' + items + '</ul>' +
      '<ul class="ticker-list" aria-hidden="true">' + itemsDup + '</ul>' +
    '</div></div>' +
    /* وقت آخر تحديث: بيتحسب من تاريخ نشر الصفحة نفسه — مش نص ثابت */
    '<span class="ticker-time" hidden></span>' +
  '</div></div>';
}

/* الأكثر قراءة */
function renderMostRead() {
  const items = MOST_READ.map(function (m) {
    return '<li><a href="' + m.href + '">' + m.text + '</a></li>';
  }).join('');
  return '<div class="sec-head"><h2>الأكثر قراءة</h2></div><ol>' + items + '</ol>';
}

/* النشرة */
function renderNewsletter() {
  return '<span class="stripes stripes-bl"><i></i><i></i><i></i><i></i></span>' +
    '<div class="wrap news-in">' +
      '<div><h2>' + NEWSLETTER.title + '</h2><p>' + NEWSLETTER.text + '</p></div>' +
      '<form class="news-form" data-news>' +
        '<div class="news-row">' +
          /* الفورم بيتبعت فعلًا على Formspree — نفس حساب صفحة «اتصل بنا» */
          '<input type="email" name="email" placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني" required>' +
          /* الحقلين المخفيين بيفصلوا اشتراكات النشرة عن رسايل التواصل في صندوق Formspree */
          '<input type="hidden" name="_subject" value="جورنال السويس — اشتراك في النشرة">' +
          '<input type="hidden" name="type" value="newsletter">' +
          '<button type="submit">اشترك</button>' +
        '</div>' +
        '<p class="form-note" data-news-msg hidden role="status" aria-live="polite"></p>' +
      '</form>' +
    '</div>';
}

/* الفوتر */
function renderFooter() {
  const secs = FOOTER_SECTIONS.map(function (l) {
    return '<li><a href="' + l.href + '">' + l.label + '</a></li>';
  }).join('');
  const paper = FOOTER_PAPER.map(function (l) {
    return '<li><a href="' + l.href + '">' + l.label + '</a></li>';
  }).join('');

  return '<footer class="footer"><div class="wrap foot-top">' +
    '<div class="foot-brand">' +
      '<div class="logo-plate"><img src="assets/logo.png" alt="جورنال السويس — Journal Suez"></div>' +
      '<p>' + SITE.about + '</p>' + socialHTML(true) +
    '</div>' +
    '<div class="foot-cols">' +
      '<div class="foot-col"><h5>الأقسام</h5><ul>' + secs + '</ul></div>' +
      '<div class="foot-col"><h5>الجورنال</h5><ul>' + paper + '</ul></div>' +
      '<div class="foot-col foot-tag"><h5>تابعنا</h5>' +
        '<p class="hash">' + SITE.hashtag + '</p>' +
        '<p class="small">تابع التغطية اليومية للمدينة على حساباتنا.</p>' +
      '</div>' +
    '</div>' +
  '</div>' +
  '<div class="wrap foot-demo-wrap"><p class="foot-demo">' + SITE.demo + '</p></div>' +
  '<div class="wrap foot-bottom">' +
    '<span>' + SITE.copyright + '</span>' +
    '<span class="foot-latin">' + SITE.latin + '</span>' +
  '</div></footer>';
}
