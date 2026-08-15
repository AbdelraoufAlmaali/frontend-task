/* ============================================================
   ملف الجافاسكربت
   فيه 4 وظائف:
   1) قائمة الموبايل
   2) تبديل اللغة عربي/إنجليزي
   3) ظهور العناصر عند التمرير
   4) فحص نموذج التواصل
   ============================================================ */


/* ============================================================
   1) قائمة الموبايل
   ------------------------------------------------------------
   الفكرة: لما نضغط زر القائمة، نضيف كلاس "open" على القائمة.
   والـ CSS هو اللي بينزّلها. الجافاسكربت بس بيضيف/بيشيل الكلاس.
   ============================================================ */

const burger = document.getElementById('burger');   // زر القائمة
const nav    = document.getElementById('nav');      // القائمة نفسها

burger.addEventListener('click', function () {
  // classList.toggle = إذا الكلاس موجود بشيله، إذا مش موجود بضيفه
  nav.classList.toggle('open');
  burger.classList.toggle('active');   // عشان الخطوط تصير X
});

// لما نضغط على أي رابط، نسكّر القائمة (مهم بالموبايل)
const navLinks = nav.querySelectorAll('a');

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener('click', function () {
    nav.classList.remove('open');
    burger.classList.remove('active');
  });
}


/* ============================================================
   2) تبديل اللغة
   ------------------------------------------------------------
   الفكرة: كل عنصر بالـ HTML عنده صفتين:
     data-ar = النص العربي
     data-en = النص الإنجليزي
   لما نضغط الزر، نلف على كل العناصر ونبدّل النص.
   وكمان نغيّر اتجاه الصفحة (rtl / ltr).
   ============================================================ */

const langBtn = document.getElementById('langBtn');

let currentLang = 'ar';   // اللغة الحالية، بتبدأ عربي

langBtn.addEventListener('click', function () {

  // إذا اللغة عربي نحوّلها إنجليزي، والعكس
  if (currentLang === 'ar') {
    currentLang = 'en';
  } else {
    currentLang = 'ar';
  }

  // نجيب كل العناصر اللي عندها صفة data-ar
  const items = document.querySelectorAll('[data-ar]');

  // نلف عليهم واحد واحد ونبدّل النص
  for (let i = 0; i < items.length; i++) {
    const el = items[i];

    if (currentLang === 'en') {
      el.textContent = el.getAttribute('data-en');
    } else {
      el.textContent = el.getAttribute('data-ar');
    }
  }

  // نغيّر اتجاه الصفحة ولغتها
  if (currentLang === 'en') {
    document.documentElement.lang = 'en';
    document.documentElement.dir  = 'ltr';
    document.body.classList.add('en');    // عشان يتغيّر الخط
    langBtn.textContent = 'ع';
  } else {
    document.documentElement.lang = 'ar';
    document.documentElement.dir  = 'rtl';
    document.body.classList.remove('en');
    langBtn.textContent = 'EN';
  }
});


/* ============================================================
   3) ظهور العناصر عند التمرير
   ------------------------------------------------------------
   IntersectionObserver = أداة جاهزة بالمتصفح
   بتراقب العناصر وبتخبرنا لما العنصر يدخل الشاشة.
   وقتها بنضيف كلاس "visible" والـ CSS بيعمل الحركة.
   ============================================================ */

const revealItems = document.querySelectorAll('.reveal');

// نتأكد إن المتصفح بيدعم الأداة، وإلا نظهر كل شي على طول
if ('IntersectionObserver' in window) {

  const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {
      // isIntersecting = هل العنصر ظاهر بالشاشة؟
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);   // نوقف المراقبة، صار ظاهر
      }
    });

  }, {
    threshold: 0,                      // يكفي يلامس الشاشة
    rootMargin: '0px 0px -60px 0px'    // يبدأ الظهور قبل ما يوصل تماماً
  });

  // نبدأ نراقب كل عنصر
  revealItems.forEach(function (item) {
    observer.observe(item);
  });

} else {
  // متصفح قديم: نظهر كل شي بدون حركة
  revealItems.forEach(function (item) {
    item.classList.add('visible');
  });
}


/* ============================================================
   4) فحص نموذج التواصل
   ------------------------------------------------------------
   قبل ما نرسل، نتأكد إن الحقول مش فاضية والإيميل شكله صحيح.
   ============================================================ */

const form    = document.getElementById('contactForm');
const formOk  = document.getElementById('formOk');

// النموذج موجود بصفحة التواصل فقط، فنتأكد إنه موجود قبل ما نشتغل عليه
if (form) {

form.addEventListener('submit', function (e) {

  e.preventDefault();   // نمنع الصفحة من إعادة التحميل

  // نجيب القيم، و trim() بتشيل الفراغات من الأطراف
  const name  = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg   = document.getElementById('msg').value.trim();

  // نمسح رسائل الخطأ القديمة
  document.getElementById('errName').textContent  = '';
  document.getElementById('errEmail').textContent = '';
  document.getElementById('errMsg').textContent   = '';
  formOk.hidden = true;

  let valid = true;   // علم: هل كل شي صحيح؟

  // فحص الاسم
  if (name === '') {
    document.getElementById('errName').textContent =
      currentLang === 'en' ? 'Please enter your name' : 'الرجاء إدخال الاسم';
    valid = false;
  }

  // فحص الإيميل
  // includes بتفحص إذا النص بيحتوي على علامة معينة
  if (email === '' || !email.includes('@') || !email.includes('.')) {
    document.getElementById('errEmail').textContent =
      currentLang === 'en' ? 'Please enter a valid email' : 'الرجاء إدخال بريد صحيح';
    valid = false;
  }

  // فحص الرسالة
  if (msg === '') {
    document.getElementById('errMsg').textContent =
      currentLang === 'en' ? 'Please write a message' : 'الرجاء كتابة رسالة';
    valid = false;
  }

  // إذا كل شي صحيح، نعرض رسالة النجاح ونفضّي النموذج
  if (valid) {
    formOk.hidden = false;
    form.reset();
  }
});

}   // نهاية فحص وجود النموذج
