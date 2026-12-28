/* =========================================================================
   جورنال السويس — site.js
   -------------------------------------------------------------------------
   وظايفه صغيرة ومحدودة:
   1) يركّب الهيدر والتيكر والفوتر والأكثر قراءة والنشرة من content.js
   2) يعلّم القسم الحالي في النافبار
   3) يشغّل فورم البحث (بيروح لصفحة search.html)
   4) يبعت فورم «اتصل بنا» وفورم النشرة على Formspree ويعرض رسالة النتيجة
   ========================================================================= */

/* حساب Formspree المشترك: رسايل «اتصل بنا» واشتراكات النشرة */
var FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvkrdevw';

/* 1) تركيب الأجزاء المتكررة */
document.querySelectorAll('[data-site="site-header"]').forEach(function (el) { el.innerHTML = renderHeader(); });
document.querySelectorAll('[data-site="ticker"]').forEach(function (el) { el.innerHTML = renderTicker(); });
document.querySelectorAll('[data-site="site-footer"]').forEach(function (el) { el.innerHTML = renderFooter(); });
document.querySelectorAll('[data-site="mostread"]').forEach(function (el) { el.innerHTML = renderMostRead(); });
document.querySelectorAll('[data-site="newsletter"]').forEach(function (el) { el.innerHTML = renderNewsletter(); });

/* 1ب) سرعة شريط العاجل: سرعة ثابتة بالبكسل مهما كان عرض الشاشة */
(function () {
  function setTickerSpeed() {
    document.querySelectorAll('.ticker-track').forEach(function (track) {
      var list = track.querySelector('.ticker-list');
      if (!list) return;
      var w = list.getBoundingClientRect().width;
      if (!w) return;
      var seconds = Math.max(18, w / 70); // 70 بكسل في الثانية
      track.style.animationDuration = seconds.toFixed(1) + 's';
    });
  }
  setTickerSpeed();
  window.addEventListener('load', setTickerSpeed);
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(setTickerSpeed, 200); });
})();

/* 1ج) وقت آخر تحديث حقيقي في شريط «عاجل» بس: بنقرا تاريخ آخر تعديل من هيدر الصفحة
   نفسها (last-modified) وبيتحوّل لتوقيت القاهرة بصيغة 12 ساعة (ص/م). لو القيمة مش
   موجودة أو مش مفهومة، الخانة بتختفي بدل ما نعرض وقت مزيف. */
(function () {
  var tick = document.querySelector('.ticker-time');
  if (!tick) return;
  function hide() { tick.hidden = true; tick.textContent = ''; }
  try {
    fetch(location.href, { method: 'HEAD', cache: 'no-store' })
      .then(function (res) { return res.headers.get('last-modified'); })
      .then(function (lm) {
        if (!lm) return hide();
        var d = new Date(lm);
        if (isNaN(d.getTime())) return hide();
        tick.textContent = 'آخر تحديث ' + new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
          timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit', hour12: true
        }).format(d);
        tick.hidden = false;
      })
      .catch(hide);
  } catch (e) { hide(); }
})();

/* 1د) التاريخ والوقت في الشريط العلوي: بيتحسبوا من نفس اللحظة بتوقيت القاهرة،
   فالوقت بيتحدّث لوحده، ولو اليوم اتغيّر والصفحة مفتوحة التاريخ بيتغيّر معاه.
   لو Intl مش متاح، الوقت بيفضل مخفي والتاريخ الثابت اللي في المحتوى بيفضل زي ما هو. */
(function () {
  var box = document.querySelector('.topline .date');
  if (!box) return;
  var dateEl = box.querySelector('.date-text');
  var clockEl = box.querySelector('.clock');
  if (!dateEl || !clockEl) return;
  var df, tf;
  try {
    df = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
      timeZone: 'Africa/Cairo', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
    /* ساعة 12 ساعة بأرقام لاتينية وحرف ص/م — مثال: 2:50 م */
    tf = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
      timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit', hour12: true
    });
  } catch (e) { clockEl.hidden = true; return; }
  function tick() {
    var now = new Date();
    try {
      dateEl.textContent = df.format(now).replace(/[،,]/g, '');
      clockEl.textContent = '· ' + tf.format(now);
      clockEl.hidden = false;
    } catch (e) { clockEl.hidden = true; }
  }
  tick();
  setInterval(tick, 20000);
})();

/* 1و) الطقس: درجة الحرارة الحقيقية في السويس من Open-Meteo (مجاني ومن غير مفتاح).
   بتتحدّث لوحدها كل ١٠ دقايق ومن غير ما الصفحة تترفّرش، ولو المصدر وقع الخانة
   بتفضل مخفية بدل ما تعرض رقم غلط. */
(function () {
  var wrap = document.querySelector('.topline .weather-wrap');
  if (!wrap || !window.fetch) return;
  var el = wrap.querySelector('.weather');
  var API = 'https://api.open-meteo.com/v1/forecast?latitude=29.9668&longitude=32.5498&current=temperature_2m&timezone=Africa%2FCairo';
  function hide() { el.hidden = true; el.textContent = ''; }
  function load() {
    fetch(API, { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('weather http')); })
      .then(function (j) {
        var t = j && j.current ? j.current.temperature_2m : null;
        if (typeof t !== 'number' || !isFinite(t)) return hide();
        /* الرقم مع علامة الدرجة في اتجاه LTR عشان العلامة تطلع بعد الرقم مش قبله */
        el.innerHTML = 'السويس <span dir="ltr">' + Math.round(t) + '&deg;</span>';
        el.title = 'درجة الحرارة دلوقتي في السويس';
        wrap.hidden = false;
      })
      .catch(hide);
  }
  load();
  setInterval(load, 600000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
})();

/* 2) تعليم القسم الحالي في النافبار */
(function () {
  var current = document.body.getAttribute('data-nav');
  if (!current) return;
  document.querySelectorAll('.nav-list li').forEach(function (li) {
    if (li.getAttribute('data-nav') === current) li.classList.add('is-active');
  });
  /* النافبار بيتسحب أفقيًا على الموبايل، فبنقرّب القسم الحالي للعين بدل ما يفضل بره الشاشة.
     بنعيد الحساب بعد ما الخطوط تتحمّل، لأن عرض العناصر بيتغيّر بعد تحميل خط القاهرة. */
  function revealActive() {
    var active = document.querySelector('.nav-list .is-active');
    var strip = document.querySelector('.nav-list');
    if (!active || !strip) return;
    if (strip.scrollWidth <= strip.clientWidth) return;
    var a = active.getBoundingClientRect(), s2 = strip.getBoundingClientRect();
    if (a.left < s2.left || a.right > s2.right) {
      var gap = Math.max(12, (s2.width - a.width) / 2);
      strip.scrollLeft += (a.left - s2.left) - gap;
    }
  }
  revealActive();
  window.addEventListener('load', revealActive);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(revealActive);
})();

/* 2ب) قائمة «المزيد»: بتفتح بالضغط (عشان الموبايل)، وبتقفل بالضغط بره أو بـEsc */
(function () {
  var btn = document.querySelector('.nav-more-btn');
  var menu = document.getElementById('more-menu');
  var nav = document.querySelector('.nav');
  if (!btn || !menu || !nav) return;

  /* الديسكتوب: القائمة بتتظبط تحت الزرار بالظبط وبتتقص على حدود الشاشة.
     الموبايل: بتاخد عرض الشريط كله، سطر لكل قسم. */
  function place() {
    if (window.innerWidth <= 720) {
      menu.style.left = '0';
      menu.style.right = '0';
      return;
    }
    menu.style.right = 'auto';
    var r = btn.getBoundingClientRect(), nr = nav.getBoundingClientRect();
    var w = menu.offsetWidth || 220;
    var left = Math.max(8, Math.min(r.left - nr.left, nr.width - w - 8));
    menu.style.left = left + 'px';
  }
  /* على الموبايل الزرار ممكن يكون بره الشريط، فبنقرّبه للعين قبل ما القائمة تفتح */
  function revealButton() {
    var strip = document.querySelector('.nav-list');
    if (!strip || strip.scrollWidth <= strip.clientWidth) return;
    var r = btn.getBoundingClientRect(), sr = strip.getBoundingClientRect();
    if (r.left < sr.left || r.right > sr.right) {
      strip.scrollLeft += (r.left - sr.left) - Math.max(12, (sr.width - r.width) / 2);
    }
  }
  function open() {
    revealButton();
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    place();
  }
  function close() {
    if (menu.hidden) return;
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  }
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (menu.hidden) { open(); } else { close(); }
  });
  document.addEventListener('click', function (e) {
    if (menu.hidden) return;
    if (menu.contains(e.target) || btn.contains(e.target)) return;
    close();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.key === 'Esc') && !menu.hidden) { close(); btn.focus(); }
  });
  window.addEventListener('resize', function () { if (!menu.hidden) place(); });
})();

/* 3) البحث: أي فورم بحث في الموقع بيودّي لصفحة النتائج */
document.querySelectorAll('form[data-search]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = form.querySelector('input');
    var q = (input && input.value || '').trim();
    window.location.href = 'search.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  });
});

/* 4) فورم النشرة: البريد بيتبعت فعلًا على Formspree (نفس حساب صفحة التواصل) */
document.querySelectorAll('form[data-news]').forEach(function (form) {
  var input = form.querySelector('input[name="email"]');
  var note = form.querySelector('[data-news-msg]');
  var btn = form.querySelector('button[type="submit"]');

  function show(html, cls) {
    if (!note) return;
    note.innerHTML = html;
    note.className = 'form-note' + (cls ? ' ' + cls : '');
    note.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var mail = (input && input.value || '').trim();
    if (!mail || mail.indexOf('@') < 1 || mail.indexOf('.') < 2) {
      show('اكتب بريد إلكتروني صحيح.', 'is-err');
      return;
    }
    if (btn) btn.disabled = true;
    show('بنسجّل بريدك…', '');

    fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; });
    }).then(function (res) {
      if (!res.ok || (res.body && res.body.ok === false)) throw new Error('subscribe failed');
      form.reset();
      show('تم تسجيل بريدك. هنبعتلك النشرة من بكرة الصبح.', 'is-ok');
    }).catch(function () {
      show('ما قدرناش نسجّل بريدك. جرّب تاني بعد شوية.', 'is-err');
    }).then(function () {
      if (btn) btn.disabled = false;
    });
  });
});

/* 5) فورم اتصل بنا: بيتبعت فعلًا على Formspree (من غير ما الصفحة تخرج) */
(function () {
  var form = document.querySelector('#contact-form');
  if (!form) return;
  var ENDPOINT = FORMSPREE_ENDPOINT;
  var note = document.querySelector('#contact-msg');
  var btn = form.querySelector('button[type="submit"]');

  function show(html, cls) {
    if (!note) return;
    note.innerHTML = html;
    note.className = 'form-note' + (cls ? ' ' + cls : '');
    note.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.querySelector('[name="name"]');
    var mail = form.querySelector('[name="email"]');
    var body = form.querySelector('[name="message"]');
    var ok = true;
    [name, mail, body].forEach(function (f) {
      if (!f) return;
      var bad = !f.value.trim() || (f.type === 'email' && f.value.indexOf('@') < 1);
      f.classList.toggle('is-bad', bad);
      if (bad) ok = false;
    });
    if (!ok) { show('راجع الحقول المعلّمة بالأحمر.', 'is-err'); return; }

    var data = new FormData(form);
    if (!data.get('_subject')) data.append('_subject', 'جورنال السويس — رسالة جديدة من الموقع');

    if (btn) { btn.disabled = true; }
    show('بنجهّز رسالتك…', '');

    fetch(ENDPOINT, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; });
    }).then(function (res) {
      if (!res.ok || (res.body && res.body.ok === false)) throw new Error('send failed');
      form.reset();
      show('وصلت رسالتك. هنرد عليك في أقرب وقت.', 'is-ok');
    }).catch(function () {
      show('الرسالة ما وصلتش. جرّب تبعتها تاني، أو ابعتلنا على <a href="https://www.facebook.com/share/19C44EoTET/" target="_blank" rel="noopener">صفحتنا في فيسبوك</a>.', 'is-err');
    }).then(function () {
      if (btn) { btn.disabled = false; }
    });
  });
})();

/* 6) صفحة البحث: بتقرأ الكلمة من اللينك */
(function () {
  var word = document.querySelector('#q-word');
  if (!word) return;
  var q = new URLSearchParams(window.location.search).get('q') || '';
  var input = document.querySelector('#search-page-input');
  if (input && q) input.value = q;
  word.textContent = q ? '«' + q + '»' : 'كل الأخبار';
})();

/* 7) أيقونات المشاركة: بتنسخ رابط الخبر وتطلع رسالة صغيرة */
(function () {
  var links = document.querySelectorAll('[data-share]');
  if (!links.length) return;
  var box = document.createElement('div');
  box.className = 'toast';
  box.setAttribute('role', 'status');
  document.body.appendChild(box);
  var timer;
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(function () {});
      }
      box.textContent = 'تم نسخ رابط الخبر';
      box.classList.add('is-on');
      clearTimeout(timer);
      timer = setTimeout(function () { box.classList.remove('is-on'); }, 2400);
    });
  });
})();

/* =========================================================================
   8) فهرس البحث
   -------------------------------------------------------------------------
   كل خبر في الموقع مسجّل هنا بسطر واحد: العنوان، الملخص، اللينك، القسم،
   وكلمات مفتاحية بتساعد البحث. لما تنشر خبر جديد، ضيف سطر جديد في الآخر
   وهيظهر في نتائج البحث تلقائيًا.
   ========================================================================= */
const SEARCH_INDEX = [
  {
    title: "5 مشروعات جديدة بالمنطقة الحرة بالسويس باستثمارات 8.5 مليون دولار و166 فرصة عمل",
    deck: "مجلس إدارة المنطقة الحرة وافق في اجتماعه 121 على إقامة 5 مشروعات برؤوس أموال 6.4 مليون دولار وتكاليف 8.5 مليون دولار على مساحة 14.9 ألف متر مربع.",
    href: "article-cement.html", section: "اقتصاد",
    tags: "المنطقة الحرة استثمار فرص عمل مصانع الأدبية عتاقة بورتوفيق"
  },
  {
    title: "محافظ السويس يبحث مع الغرف التجارية جذب استثمارات جديدة وطرح أراضي المحافظة أمام المستثمرين",
    deck: "لقاء اقتصادي بمقر الغرفة التجارية المصرية بحضور رؤساء غرف المحافظات ورجال وسيدات أعمال، وعرض للخريطة الاستثمارية للمحافظة.",
    href: "article-opinion.html", section: "اقتصاد",
    tags: "الغرفة التجارية استثمار أراضي مستثمرين المحافظ خريطة استثمارية"
  },
  {
    title: "افتتاح تطوير ميناء السخنة: 5 أحواض جديدة وأرصفة بطول 18 كيلومترًا",
    deck: "وزارة النقل: التطوير يستهدف رفع الطاقة الاستيعابية إلى 11 مليون حاوية مكافئة سنويًا، والميناء يمتد على 29 كيلومترًا مربعًا.",
    href: "article-rainwater.html", section: "اقتصاد",
    tags: "ميناء السخنة قناة السويس حاويات لوجستيات المنطقة الاقتصادية ترانزيت"
  },
  {
    title: "المصري يفوز على الجونة 5-2 على استاد السويس في الجولة 12",
    deck: "علي سليمان سجل هدفين، والمصري رفع رصيده إلى 17 نقطة في المركز الثامن، بينما توقف رصيد الجونة عند 4 نقاط في قاع الجدول.",
    href: "article-academy.html", section: "رياضة",
    tags: "المصري الجونة الدوري المصري كرة القدم استاد السويس مباراة"
  },
  {
    title: "خطة السويس 2026/2027: 43 مشروعًا ومنطقة حرة مقترحة على 142 فدانًا",
    deck: "رئيس الوزراء تابع الموقف التنفيذي للمشروعات، والمحافظ استعرض خطة 43 مشروعًا ومقترح منطقة حرة على 142 فدانًا وطرح أرض جنيفة.",
    href: "article-kornish.html", section: "أخبار السويس",
    tags: "الخطة الاستثمارية مشروعات عتاقة جنيفة حياة كريمة التصالح مخالفات البناء"
  },
  {
    title: "أسعار الأسماك في منافذ السويس: الوزفة 20 جنيهًا والشبار 40 والسهلية 180",
    deck: "انخفاض طفيف في أسعار الأسماك بالمنافذ الثلاثة في الأربعين والمثلث والسلام، وإقبال من المواطنين بعد صلاة الجمعة على الأنواع الأقل سعرًا.",
    href: "article-culture.html", section: "أخبار السويس",
    tags: "أسعار الأسماك منافذ سوق سمك الأربعين المثلث السلام السردين الجمبري"
  },
  {
    title: "«تبرعك مش لعبة»: حملة طلابية لمواجهة الاحتيال في التبرعات ونشر ثقافة التحقق",
    deck: "طلاب الفرقة الثالثة بقسم الصحافة والنشر الرقمي يحوّلون مشروعهم في مقرر «الحملات الصحفية» إلى حملة توعوية بمخاطر الاحتيال المرتبط بالتبرعات، تحت شعار «أتتبرع بقلبك.. واتأكد بعقلك».",
    href: "article-donate.html", section: "ثقافة",
    tags: "تبرعك مش لعبة حملات صحفية كلية الإعلام وتكنولوجيا الاتصال الصحافة والنشر الرقمي تبرعات احتيال تحقق حملة توعوية"
  },
  {
    title: "سوق العقارات في المنصورة: انتقائية وحذر والطلب لم يعد اندفاعيًا",
    deck: "عمر محمد عبد الغني المسيري، صاحب «المسيري للاستثمار والتطوير العقاري»، يشرح حالة السوق العقاري في المنصورة، وما يرفع الأسعار، وكيف تغيّر الطلب.",
    href: "article-messiri.html", section: "تقارير وتحقيقات",
    tags: "عقارات المنصورة المسيري للاستثمار والتطوير العقاري أسعار العقارات وساطة عقارية سوق العقار تسويق رقمي"
  },
  {
    title: "تكنولوجيا", deck: "كل ما يخص التكنولوجيا والاتصالات والخدمات الرقمية في المدينة.",
    href: "section-tech.html", section: "تكنولوجيا",
    tags: "تكنولوجيا تقنية اتصالات إنترنت موبايل خدمات رقمية"
  },
  {
    title: "أسعار وأسواق", deck: "حركة الأسعار في الأسواق والسلع والخدمات.",
    href: "section-markets.html", section: "أسعار وأسواق",
    tags: "أسعار أسواق سلع خدمات سوق تجارة"
  },
  {
    title: "حوادث", deck: "الحوادث والقضايا وخدمات الطوارئ.",
    href: "section-accidents.html", section: "حوادث",
    tags: "حوادث قضايا طوارئ إسعاف مطافئ أمن"
  },
  {
    title: "تعليم وجامعات", deck: "المدارس والجامعات والتعليم الفني.",
    href: "section-education.html", section: "تعليم وجامعات",
    tags: "تعليم مدارس جامعات جامعة السويس تعليم فني طلاب"
  },
  {
    title: "محافظات", deck: "أخبار المحافظات والمدن في الإقليم.",
    href: "section-governorates.html", section: "محافظات",
    tags: "محافظات مدن إقليم السويس الإسماعيلية بورسعيد"
  }
];

(function () {
  var box = document.querySelector('#search-results');
  if (!box) return;
  var q = (new URLSearchParams(window.location.search).get('q') || '').trim();
  var num = document.querySelector('#res-num');
  var empty = document.querySelector('#res-empty');
  function clean(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  var words = q.toLowerCase().split(/\s+/).filter(Boolean);
  var hits = SEARCH_INDEX.filter(function (item) {
    if (!words.length) return true;
    var hay = (item.title + ' ' + item.deck + ' ' + item.tags + ' ' + item.section).toLowerCase();
    return words.some(function (w) { return hay.indexOf(w) > -1; });
  });
  if (num) num.textContent = hits.length;
  if (empty) empty.hidden = hits.length > 0;
  box.innerHTML = hits.map(function (item) {
    return '<article class="result"><div class="line">' + clean(item.section) + ' / جورنال السويس</div>' +
      '<h3><a href="' + item.href + '">' + clean(item.title) + '</a></h3>' +
      '<p>' + clean(item.deck) + '</p></article>';
  }).join('');
})();

/* ---------------------------------------------------------------------------
   إحصائيات الزوار: GoatCounter — مجاني، من غير كوكيز، ومن غير أي بيانات شخصية
   (مش بيسجّل IP ولا بيعمل بصمة للجهاز). بيعدّ كل فتح صفحة، وبيحسب الزائر
   الفريد في اليوم من غير ما يخزّن حاجة على جهاز الزائر.
   بنسمّي الصفحة بعنوانها العربي من غير «— جورنال السويس» عشان لوحة الإحصائيات
   تبان مفهومة بدل أسماء الملفات.
   لو السكربت اتمنع (أدبلوكر) أو النت قطع، مفيش أي حاجة في الصفحة بتتعطل.
   --------------------------------------------------------------------------- */
(function () {
  try {
    window.goatcounter = {
      path: function (p) {
        /* اسم الجورنال بيبقى في أول العنوان في الرئيسية وفي آخره في الصفحات الداخلية، فبنشيله من الطرفين */
        var t = (document.title || '')
          .replace(/^\s*جورنال السويس\s*[—–-]\s*/, '')
          .replace(/\s*[—–-]\s*جورنال السويس\s*$/, '')
          .trim();
        return t ? '/' + t : p;
      }
    };
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://journalsuez.goatcounter.com/count');
    (document.body || document.documentElement).appendChild(s);
  } catch (e) { /* الإحصائيات ما تعطّلش الموقع */ }
})();
