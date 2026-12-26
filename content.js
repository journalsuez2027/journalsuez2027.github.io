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
  tagline: "جريدة السويس الإلكترونية",
  sub: "أخبار المدينة والمجرى الملاحي منذ 2026",
  hashtag: "#جورنال_السويس",
  date: "السبت 26 ديسمبر 2026",
  issue: "العدد 142",
  weather: "السويس 21°",
  tickerUpdated: "آخر تحديث 16:40",
  about: "منصة إخبارية من مدينة السويس: أخبار المدينة والمجرى الملاحي والاقتصاد والثقافة، بتحرير يعتمد على المعلومة الموثقة.",
  copyright: "© 2026 جورنال السويس — جميع الحقوق محفوظة.",
  /* سطر التوضيح اللي بيظهر في فوتر كل الصفحات — غيّر النص هنا وبيتغير في الموقع كله */
  demo: "محتوى تجريبي أُعد لأغراض التدريب — ليس أخبارًا حقيقية.",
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
  { key: "investigations", label: "تحقيقات",       href: "section-investigations.html" },
  { key: "opinion",        label: "مقالات",        href: "section-opinion.html" },
  { key: "files",          label: "ملفات",         href: "section-investigations.html" }
];

/* ---------- حسابات السوشيال ---------- */
/* حطّ لينك الحساب مكان # لما الحسابات تتعمل */
const SOCIAL = [
  { name: "فيسبوك",   url: "#", icon: "facebook" },
  { name: "إنستجرام", url: "#", icon: "instagram" },
  { name: "يوتيوب",   url: "#", icon: "youtube" }
];

/* ---------- شريط العاجل ---------- */
const TICKER = [
  { text: "جامعة السويس تعلن جدول امتحانات الفصل الدراسي الأول الأسبوع المقبل", href: "section-news.html" },
  { text: "هيئة قناة السويس: 1,842 سفينة عبرت المجرى خلال ديسمبر", href: "section-economy.html" },
  { text: "الأرصاد: طقس مستقر على السويس حتى نهاية الأسبوع", href: "section-news.html" }
];

/* ---------- الأكثر قراءة (بيظهر في كل الصفحات) ---------- */
const MOST_READ = [
  { text: "جدول امتحانات جامعة السويس.. الكليات والمواعيد", href: "section-news.html" },
  { text: "أسعار تذاكر القطار من السويس إلى القاهرة بعد التعديل", href: "section-news.html" },
  { text: "أول صور من تطوير كورنيش السويس", href: "article-kornish.html" },
  { text: "مواعيد تشغيل محطة مياه الشرب الجديدة", href: "section-news.html" },
  { text: "منتخب السويس يضم ثلاثة ناشئين للموسم الجديد", href: "article-academy.html" }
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
  { label: "تحقيقات", href: "section-investigations.html" },
  { label: "مقالات", href: "section-opinion.html" }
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
  instagram: '<svg viewBox="0 0 24 24"><path d="M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17 2.5H7A4.5 4.5 0 0 0 2.5 7v10A4.5 4.5 0 0 0 7 21.5h10a4.5 4.5 0 0 0 4.5-4.5V7A4.5 4.5 0 0 0 17 2.5zm2.9 14.4a2.9 2.9 0 0 1-2.9 2.9H7a2.9 2.9 0 0 1-2.9-2.9V7A2.9 2.9 0 0 1 7 4.1h10A2.9 2.9 0 0 1 19.9 7zM17.6 5.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24"><path d="M21.6 7.2s-.2-1.4-.8-2c-.7-.8-1.5-.8-1.9-.9C16.9 4.1 12 4.1 12 4.1s-4.9 0-6.9.2c-.4 0-1.2.1-1.9.9-.6.6-.8 2-.8 2S2.2 8.8 2.2 10.5v1.6c0 1.6.2 3.3.2 3.3s.2 1.4.8 2c.7.8 1.7.8 2.1.9 1.5.1 6.7.2 6.7.2s4.9 0 6.9-.2c.4 0 1.2-.1 1.9-.9.6-.6.8-2 .8-2s.2-1.6.2-3.3v-1.6c0-1.7-.2-3.3-.2-3.3zM10 14.6V8.9l5.3 2.9z"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
};

function socialHTML(dark) {
  const cls = dark ? "social social-dark" : "social";
  return '<div class="' + cls + '">' + SOCIAL.map(function (s) {
    return '<a href="' + s.url + '" aria-label="' + s.name + '">' + ICONS[s.icon] + '</a>';
  }).join('') + '</div>';
}

/* الهيدر: الشريط العلوي + الماستر + النافبار */
function renderHeader() {
  const nav = NAV.map(function (n) {
    return '<li data-nav="' + n.key + '"><a href="' + n.href + '">' + n.label + '</a></li>';
  }).join('');

  return '' +
  '<div class="topbar">' +
    '<div class="wrap topbar-in">' +
      '<div class="topbar-right">' +
        '<span class="date">' + SITE.date + '</span><span class="sep"></span>' +
        '<span>' + SITE.issue + '</span><span class="sep"></span>' +
        '<span>' + SITE.weather + '</span>' +
      '</div>' +
      '<div class="topbar-left">' +
        '<span class="hashtag">' + SITE.hashtag + '</span>' + socialHTML(false) +
      '</div>' +
    '</div>' +
  '</div>' +

  '<header class="masthead">' +
    '<div class="wrap mast-in">' +
      '<a class="brand" href="index.html"><img src="assets/logo.png" alt="جورنال السويس — Journal Suez"></a>' +
      '<div class="mast-mid">' +
        '<div class="mast-line"></div>' +
        '<p class="mast-kicker">' + SITE.tagline + '</p>' +
        '<p class="mast-sub">' + SITE.sub + '</p>' +
        '<div class="mast-line"></div>' +
      '</div>' +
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
  '</div></nav>';
}

/* شريط العاجل */
function renderTicker() {
  const items = TICKER.map(function (t) {
    return '<li><a href="' + t.href + '">' + t.text + '</a></li>';
  }).join('');
  return '<div class="ticker"><div class="wrap ticker-in">' +
    '<span class="ticker-tag"><span class="dot"></span>عاجل</span>' +
    '<ul class="ticker-list">' + items + '</ul>' +
    '<span class="ticker-time">' + SITE.tickerUpdated + '</span>' +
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
        '<input type="email" placeholder="بريدك الإلكتروني" aria-label="البريد الإلكتروني" required>' +
        '<button type="submit">اشترك</button>' +
        '<p class="form-note" data-news-msg hidden>تم تسجيل بريدك، هنبعتلك النشرة من بكرة الصبح.</p>' +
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
