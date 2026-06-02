# الموقع الإسلامي الشامل

موقع إسلامي شامل يحتوي على القرآن الكريم، الأذكار، الصلاة، وأدوات إسلامية مفيدة.

## 📁 هيكل المشروع

```
Islam_Page/
├── index.html         # صفحة إعادة التوجيه للصفحة الرئيسية
├── pages/              # صفحات HTML
│   ├── index.html     # الصفحة الرئيسية
│   ├── quran-reader.html
│   ├── tasbih.html
│   ├── qibla.html
│   ├── asma-allah.html
│   ├── calendar.html
│   ├── zakat.html
│   ├── nawawi-40.html
│   ├── prayer-guide.html
│   ├── prophet-biography.html
│   ├── prophet-stories.html
│   ├── routine-tracker.html
│   ├── aqeedah.html
│   ├── duas.html
│   ├── athkar.html
│   ├── prayer.html
│   ├── prophet-names.html
│   ├── islamic-art.html
│   └── quran.html
├── css/               # ملفات CSS
│   └── style.css
├── js/                # ملفات JavaScript
│   ├── gallery.js     # معرض الصفحات
│   ├── service-worker.js
│   └── main.js
├── assets/            # الأصول
│   ├── images/       # الصور
│   └── fonts/        # الخطوط
├── docs/              # التوثيق
│   ├── README.md
│   ├── islamic-website-roadmap.md
│   └── islamic-door-website.md
├── manifest.json      # PWA Manifest
└── .gitignore        # ملف gitignore
```

## 🚀 المميزات

- القرآن الكريم مع قراءة سلسة باستخدام Quran.com API v4
- السبحة الإلكترونية مع إحصائيات وتتبع
- اتجاه القبلة مع البوصلة والموقع الجغرافي
- أسماء الله الحسنى مع البحث والتتبع
- التقويم الهجري مع تحويل التواريخ
- حاسبة الزكاة لأنواع مختلفة
- الأربعون النووية مع الشرح والدروس
- صفة الصلاة الكاملة مع دليل تفصيلي
- سيرة النبي محمد ﷺ مع الجدول الزمني
- قصص الأنبياء مع التفاصيل والدروس
- متتبع الروتين اليومي مع الإحصائيات
- العقيدة الإسلامية مع أركان الإيمان
- الأدعية والأذكار
- تطبيق ويب تقدمي (PWA)
- ميزة المشاركة على وسائل التواصل الاجتماعي

## 🛠️ التقنيات المستخدمة

- HTML5
- CSS3
- JavaScript (Vanilla)
- GSAP للأنيميشن
- Quran.com API v4 للقرآن
- Geolocation API للقبلة
- LocalStorage للتخزين المحلي
- PWA (Progressive Web App)

## 📦 التثبيت والتشغيل

1. استنساخ المستودع:
```bash
git clone <repository-url>
```

2. تشغيل خادم محلي:
```bash
# باستخدام Python
python -m http.server 8000

# أو باستخدام Node.js
npx http-server
```

3. فتح المتصفح على:
```
http://localhost:8000
```

## 📱 PWA

الموقع يدعم التثبيت كتطبيق ويب تقدمي (PWA) على الأجهزة المحمولة. يتضمن:
- Service Worker للتخزين المؤقت
- Manifest للتثبيت على الشاشة الرئيسية
- دعم العمل بدون إنترنت (بعد التحميل الأول)

## 🎨 التصميم

- تصميم عربي RTL
- خط Amiri للنصوص العربية
- ألوان ذهبية وخضراء إسلامية
- تصميم متجاوب لجميع الأجهزة
- أنيميشن باستخدام GSAP

## 📄 الترخيص

هذا المشروع مفتوح المصدر ومتاح للاستخدام التعليمي.

## 🤝 المساهمة

المساهمات مرحب بها! يرجى فتح Issue أو Pull Request.
