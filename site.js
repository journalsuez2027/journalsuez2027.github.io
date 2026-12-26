/* =========================================================================
   جورنال السويس — site.js
   -------------------------------------------------------------------------
   وظايفه صغيرة ومحدودة:
   1) يركّب الهيدر والتيكر والفوتر والأكثر قراءة والنشرة من content.js
   2) يعلّم القسم الحالي في النافبار
   3) يشغّل فورم البحث (بيروح لصفحة search.html)
   4) يعرض رسايل تأكيد للفورمات (مفيش سيرفر — الشكل بس)
   ========================================================================= */

/* 1) تركيب الأجزاء المتكررة */
document.querySelectorAll('[data-site="site-header"]').forEach(function (el) { el.innerHTML = renderHeader(); });
document.querySelectorAll('[data-site="ticker"]').forEach(function (el) { el.innerHTML = renderTicker(); });
document.querySelectorAll('[data-site="site-footer"]').forEach(function (el) { el.innerHTML = renderFooter(); });
document.querySelectorAll('[data-site="mostread"]').forEach(function (el) { el.innerHTML = renderMostRead(); });
document.querySelectorAll('[data-site="newsletter"]').forEach(function (el) { el.innerHTML = renderNewsletter(); });

/* 2) تعليم القسم الحالي في النافبار */
(function () {
  var current = document.body.getAttribute('data-nav');
  if (!current) return;
  document.querySelectorAll('.nav-list li').forEach(function (li) {
    if (li.getAttribute('data-nav') === current) li.classList.add('is-active');
  });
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

/* 4) فورم النشرة: رسالة تأكيد بدون سيرفر */
document.querySelectorAll('form[data-news]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = form.querySelector('input');
    if (!input || !input.value) return;
    var msg = form.parentNode.querySelector('[data-news-msg]');
    if (msg) msg.hidden = false;
    input.value = '';
    input.setAttribute('placeholder', 'تم التسجيل ✓');
  });
});

/* 5) فورم اتصل بنا: تحقق بسيط + رسالة نجاح */
(function () {
  var form = document.querySelector('#contact-form');
  if (!form) return;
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
    var note = document.querySelector('#contact-msg');
    if (!ok) { if (note) { note.textContent = 'راجع الحقول المعلّمة بالأحمر.'; note.className = 'form-note is-err'; note.hidden = false; } return; }
    form.reset();
    if (note) {
      note.textContent = 'وصلت رسالتك. هنرد على البريد اللي كتبته في أقرب وقت.';
      note.className = 'form-note is-ok';
      note.hidden = false;
    }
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
