# 🕌 خارطة طريق الموقع الإسلامي الشامل
### ملاحظات + مميزات جديدة + Prompts احترافية لـ Windsurf

---

## 📋 أولاً: الملاحظات على الموقع الحالي

### 🔴 مشاكل عاجزة (يجب إصلاحها أولاً)

| المشكلة | التأثير |
|---------|---------|
| صور الكروت في الصفحة الرئيسية لا تظهر | الواجهة تبدو فارغة وغير مكتملة |
| صفحات المصحف فارغة (الصور لا تُحمَّل) | أهم ميزة في الموقع معطلة |
| الكارت الأخير في الـ Grid وحيد (3-3-1) | تصميم غير متماثل يبدو غريب |

### 🟡 تحسينات مطلوبة

- إضافة Hover animation على كروت الصفحة الرئيسية
- تحسين Spacing في صفحة الصلاة
- إضافة Loading indicator عند تحميل البيانات من APIs
- تحسين التصميم على شاشات الموبايل الصغيرة

---

## 🚀 ثانياً: المميزات الجديدة مرتبة حسب الأولوية

---

### 🔴 أولوية عالية جداً

---

#### ١. إصلاح المصحف الإلكتروني (API موثوقة)

**Windsurf Prompt:**
```
You are working on an Islamic web application. The current Quran reader uses broken image links.

TASK: Replace the broken image-based Quran reader with a fully functional text-based reader using the Quran.com API v4.

REQUIREMENTS:
1. Use Quran.com API: https://api.qurancdn.com/api/qdc/verses/by_chapter/{surah_number}
   - params: words=true&translation_fields=resource_name&per_page=50&fields=text_uthmani
2. Display Quranic text using the authentic Uthmanic script font:
   - Import: https://fonts.googleapis.com/css2?family=Scheherazade+New:wght@400;700&display=swap
   - OR use: font-family: 'KFGQPC Uthmanic Script HAFS'
3. Layout:
   - Two-column layout like a real Mushaf (right page = odd, left page = even)
   - Each verse on its own line with its number in a circle (Unicode: ۝)
   - Surah name header at top of each page
   - Page navigation buttons (السابق / التالي)
   - Jump to page / surah / juz input
4. Styling:
   - Parchment/cream background (#F5F0E8) for pages
   - Dark golden borders
   - Large readable font size (22px minimum)
   - Right-to-left text direction
   - Line height: 2.5 for proper Arabic spacing
5. Data integrity:
   - NEVER hardcode any Quranic text
   - ALL text must come from the API
   - Show loading spinner while fetching
   - Show error message if API fails with retry button
6. Navigation:
   - Sidebar with all 114 Surahs
   - Juz navigation (1-30)
   - Bookmark current position in localStorage
   - Keyboard arrows for page navigation

The final result must look like a beautiful digital Mushaf with 100% authentic text from Quran.com's verified database (sourced from King Fahd Complex).
```

---

#### ٢. السبحة الإلكترونية

**Windsurf Prompt:**
```
Create a beautiful electronic Tasbih (Islamic prayer beads counter) page for an Islamic web application.

FILE: create tasbih.html

DESIGN:
- Dark background (#0a0a0a) matching the existing site theme
- Golden (#C9A84C) and green (#1a5c2a) color scheme
- Large circular counter button in the center (300px diameter)
- Glowing animation on click
- Number display inside the button (large font, 72px)
- Vibration on mobile (navigator.vibrate(50)) on each click

FEATURES:
1. Counter Display:
   - Current count (large, center)
   - Total count (smaller, below)
   - Target count selector: 33 / 99 / 100 / custom
   - Progress bar showing progress toward target
   - Auto-reset at target with a completion sound + animation

2. Dhikr Selector (dropdown or tabs):
   - سبحان الله
   - الحمد لله  
   - الله أكبر
   - لا إله إلا الله
   - سبحان الله وبحمده
   - سبحان الله العظيم
   - اللهم صل على محمد
   - لا حول ولا قوة إلا بالله
   - Custom (user types their own)

3. Session Stats:
   - Today's total count (saved in localStorage)
   - All-time total per dhikr type
   - Reset button with confirmation dialog

4. UI/UX:
   - Huge clickable area (easy to tap repeatedly on mobile)
   - Gentle bead animation on each click (CSS animation)
   - Sound toggle (subtle click sound using Web Audio API)
   - Landscape mode support
   - Wake lock API to prevent screen sleep during dhikr

5. Navigation:
   - Back to home button (← العودة للرئيسية)
   - Page title: السبحة الإلكترونية

Use vanilla JavaScript only. Arabic RTL layout. Match existing site CSS variables.
```

---

#### ٣. القبلة (اتجاه الكعبة)

**Windsurf Prompt:**
```
Create a Qibla direction finder page for an Islamic web application.

FILE: create qibla.html

FUNCTIONALITY:
1. Get user's GPS coordinates using navigator.geolocation
2. Calculate Qibla direction using the Great Circle formula:
   - Kaaba coordinates: lat=21.4225, lng=39.8262
   - Formula: 
     let φ1 = userLat * Math.PI/180
     let φ2 = 21.4225 * Math.PI/180
     let Δλ = (39.8262 - userLng) * Math.PI/180
     let θ = Math.atan2(Math.sin(Δλ)*Math.cos(φ2), Math.cos(φ1)*Math.sin(φ2)-Math.sin(φ1)*Math.cos(φ2)*Math.cos(Δλ))
     let qibla = (θ * 180/Math.PI + 360) % 360
3. Use DeviceOrientationEvent to get compass heading
4. Rotate the compass needle to point toward Qibla in real-time

DESIGN:
- Beautiful circular compass (SVG)
- Kaaba icon (🕋) at the needle tip
- Golden compass ring with Arabic cardinal directions (ش/ج/ش.غ/ش.ش)
- Smooth CSS rotation animation
- Current bearing shown in degrees
- Distance to Mecca in km

STATES:
- Loading state: "جاري تحديد موقعك..."
- Permission denied: Show instructions to enable location + manual city input fallback
- No compass sensor: Show static bearing only
- Success: Live rotating compass

FALLBACK (no gyroscope):
- Show static arrow with exact degree number
- "اتجه نحو X درجة من الشمال"
- Simple map showing user location and direction to Mecca

EXTRA:
- City name display using reverse geocoding (api.bigdatacloud.net/data/reverse-geocode-client)
- Last updated timestamp
- Recalibrate button

Style: Match existing site (dark bg, gold/green). Arabic RTL. Back button to home.
```

---

#### ٤. أسماء الله الحسنى

**Windsurf Prompt:**
```
Create a comprehensive "99 Names of Allah" (أسماء الله الحسنى) page for an Islamic web application.

FILE: create asma-allah.html

CONTENT - Include ALL 99 names with this data structure for each:
{
  number: 1,
  arabic: "الرَّحْمَنُ",
  transliteration: "Ar-Rahman",
  meaning_arabic: "الرحمن الواسع الرحمة للخلق أجمعين",
  dua: "يا رحمن ارحمني برحمتك الواسعة",
  quran_reference: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ"
}

Include all 99 names with accurate Arabic text, meanings, and duas.

DESIGN:
- Grid layout: 3 columns desktop, 2 tablet, 1 mobile
- Each card:
  - Number badge (golden circle, top corner)
  - Large Arabic name (font-size: 28px, Scheherazade font)
  - Transliteration (smaller, golden)
  - Meaning in Arabic
  - Click to expand: shows full meaning + dua + Quran reference
- Card flip animation on click (CSS 3D transform)
- Color coding: Beautiful gradient from dark green to gold

FEATURES:
1. Search bar (البحث في الأسماء)
2. Audio pronunciation button for each name (using: https://cdn.islamic.network/quran/audio/128/ar.alafasy/{verse}.mp3 concept - or just Web Speech API)
3. "اسم اليوم" - highlight today's name based on day of year
4. Progress tracker: checkmark each name you've memorized (saved in localStorage)
5. Memorization quiz mode:
   - Shows meaning → user guesses the name
   - Score tracking
6. Share button for each name (generates beautiful image card)

STATS BAR (top of page):
- عدد الأسماء المحفوظة: X/99
- Progress bar

Style: Match existing site. Dark background, gold/green. Arabic RTL. Amiri font for content.
```

---

### 🟡 أولوية متوسطة

---

#### ٥. التقويم الهجري

**Windsurf Prompt:**
```
Create an Islamic Hijri calendar page for an Islamic web application.

FILE: create calendar.html

FEATURES:
1. Dual Calendar Display:
   - Show current Hijri date prominently at top
   - Side by side: Hijri month view + Gregorian month view
   - Sync navigation (when you go to next Hijri month, Gregorian updates too)
   
2. Date Conversion Tool:
   - Input: Gregorian date → Output: Hijri date
   - Input: Hijri date → Output: Gregorian date
   - Use algorithm (not API) for offline support:
     Use the Umm al-Qura calendar algorithm

3. Islamic Events Highlighted:
   Mark these dates on the calendar:
   - 1 Muharram (رأس السنة الهجرية)
   - 10 Muharram (عاشوراء)  
   - 12 Rabi' al-Awwal (المولد النبوي)
   - 1 Rajab (أول رجب)
   - 27 Rajab (الإسراء والمعراج)
   - 15 Sha'ban (النصف من شعبان)
   - 1 Ramadan (أول رمضان)
   - 27 Ramadan (ليلة القدر المرجحة)
   - 1 Shawwal (عيد الفطر)
   - 1-10 Dhul Hijja (العشر الأوائل)
   - 10 Dhul Hijja (عيد الأضحى)

4. Month Names in Arabic with meanings

5. Today Button to jump to current date

6. Print/Export current month

CALCULATION: Use this Hijri conversion algorithm (no external API needed):
function gregorianToHijri(year, month, day) - implement the standard Julian Day Number to Hijri conversion.

DESIGN:
- Calendar grid with Islamic geometric pattern background
- Event days: golden highlight with tooltip showing event name
- Today: green highlight
- Current Hijri date at top: large decorative display
- Mobile responsive

Style: Match existing site theme.
```

---

#### ٦. حاسبة الزكاة

**Windsurf Prompt:**
```
Create a comprehensive Zakat calculator page for an Islamic web application.

FILE: create zakat.html

ZAKAT TYPES - Create a tab for each:

TAB 1: زكاة المال (Money Zakat)
- Input: Total savings amount
- Input: Currency (EGP/SAR/USD/EUR)
- Auto-fetch gold price using: https://api.metals.live/v1/spot/gold (or similar free API)
- Calculate Nisab (value of 85g of gold)
- Check if savings exceed Nisab AND held for 1 Hawl (lunar year)
- Output: Zakat amount (2.5% of total) with explanation

TAB 2: زكاة الذهب والفضة
- Input: Weight of gold in grams
- Input: Karat (18/21/24)
- Calculate pure gold weight
- Compare to Nisab (85g pure gold)
- Output: Zakat due

TAB 3: زكاة التجارة
- Input: Value of inventory
- Input: Value of receivables
- Input: Value of cash
- Minus: Value of debts
- Output: Net zakatable amount and Zakat due

TAB 4: زكاة الفطر
- Info display: current Fitr amount in local currency
- Input: Number of family members
- Output: Total Fitr Zakat

DESIGN:
- Step-by-step wizard UI
- Input fields with Arabic labels
- Live calculation (updates as user types)
- Clear result display:
  - ✅ تجب عليك الزكاة: X جنيه / X ريال
  - ❌ لا تجب عليك الزكاة (with reason)
- Explanation section for each result
- Print result button

INFORMATION SECTIONS:
- شروط وجوب الزكاة
- مصارف الزكاة (8 categories from Quran)
- فضل الزكاة

Style: Match existing dark gold/green theme. Arabic RTL.
```

---

#### ٧. الأربعون النووية

**Windsurf Prompt:**
```
Create a page for Imam An-Nawawi's 40 Hadith (الأربعون النووية) for an Islamic web application.

FILE: create nawawi-40.html

CONTENT - Include all 40 hadith with:
{
  number: 1,
  arabic_text: "full hadith text in Arabic",
  narrator: "عمر بن الخطاب رضي الله عنه",
  source: "رواه البخاري ومسلم",
  topic: "النية",
  explanation: "brief explanation in Arabic",
  lessons: ["lesson 1", "lesson 2", "lesson 3"]
}

FEATURES:
1. Beautiful card for each hadith:
   - Number in decorative Arabic (١، ٢، ٣)
   - Hadith text in large Scheherazade font
   - Narrator and source in smaller text
   - Topic badge (golden pill)
   - Expand button for explanation and lessons

2. Filter by topic
3. Search in hadith text
4. Memorization tracker (check off hadith you've memorized) - localStorage
5. "حديث اليوم" - rotating daily hadith (based on day of year mod 40)
6. Share button (copy text to clipboard + share)
7. Progress: X/40 أحاديث محفوظة

DESIGN:
- Each hadith card has subtle decorative Islamic border
- Alternating subtle background shades
- Expand/collapse animation
- Reading progress bar at top

Style: Match site theme. Arabic RTL. Amiri font for hadith text.
```

---

#### ٨. صفة الصلاة الكاملة

**Windsurf Prompt:**
```
Create a detailed "How to Pray" (صفة الصلاة) interactive guide for an Islamic web application.

FILE: create prayer-guide.html

STRUCTURE - Step by step prayer guide:

For each prayer step include:
{
  step: 1,
  title: "النية",
  description: "استحضر في قلبك نية الصلاة...",
  illustration: "CSS/SVG illustration of the position",
  dhikr: { arabic: "...", transliteration: "...", translation: "..." },
  audio_tip: "ملاحظة مهمة",
  common_mistakes: ["خطأ شائع 1", "خطأ شائع 2"]
}

Steps to include:
1. الوضوء (with sub-steps)
2. النية
3. تكبيرة الإحرام
4. دعاء الاستفتاح
5. قراءة الفاتحة
6. قراءة سورة
7. الركوع (ذكر الركوع)
8. الرفع من الركوع
9. السجود (ذكر السجود)
10. الجلسة بين السجدتين
11. التشهد الأول
12. الصلاة الإبراهيمية
13. التسليم

FEATURES:
1. Interactive mode:
   - "ابدأ التعلم" button → step by step with Next/Back
   - Progress indicator (step 3 of 13)
   - Each step has beautiful CSS illustration of the position
   
2. Quick reference mode:
   - All steps on one scrollable page
   - Collapsible sections

3. Prayer selector:
   - Fajr (2 rak'ahs)
   - Dhuhr/Asr/Isha (4 rak'ahs)  
   - Maghrib (3 rak'ahs)
   - Automatically adjusts steps for each prayer

4. Adhkar section:
   - All required dhikr with full text
   - Repetition count for each
   - Audio-friendly display (large text)

5. Common Mistakes section at the end

6. Wudu guide (separate tab) with sub-steps

DESIGN:
- Clean step-by-step wizard
- SVG stick figure illustrations for each position
- Large Arabic text for all dhikr
- Green checkmarks for completed steps in guided mode

Style: Match site theme. Arabic RTL.
```

---

### 🟢 أولوية تكميلية

---

#### ٩. السيرة النبوية

**Windsurf Prompt:**
```
Create a comprehensive Prophet Muhammad's biography (السيرة النبوية) page for an Islamic web application.

FILE: create seerah.html

STRUCTURE - Timeline based:

Organize into chapters/phases:
1. قبل البعثة (Before Prophethood) - Birth to age 40
2. مرحلة مكة (Meccan Period) - 610-622 CE
3. الهجرة (The Migration) - 622 CE
4. مرحلة المدينة (Medinan Period) - 622-632 CE
5. الغزوات والسرايا (Battles)
6. السنوات الأخيرة (Final Years)

For each event include:
{
  year_hijri: "...",
  year_CE: "...",
  title: "...",
  description: "detailed paragraph",
  lessons: ["..."],
  quran_reference: "آية ذات صلة إن وجدت"
}

FEATURES:
1. Interactive Timeline:
   - Horizontal scrolling timeline at top
   - Click event → scrolls to detailed section below
   - Visual dots on timeline for major events

2. Chapter Navigation (sidebar or tabs)

3. Key Facts Cards:
   - اسمه الكريم
   - مولده
   - نسبه الشريف
   - زوجاته أمهات المؤمنين
   - أبناؤه وبناته
   - وفاته

4. Battles Section with details for each major غزوة

5. Character & Manners section (أخلاقه ﷺ):
   - Physical description
   - Character traits with supporting hadith

6. "اعرف سيرتك" Quiz:
   - 20 questions about the Seerah
   - Score tracking

DESIGN:
- Timeline with Islamic decorative elements
- Chapter cards with subtle background patterns
- Highlight boxes for important events (Hijra, Conquest of Mecca, etc.)
- Responsive for mobile

Style: Match existing dark gold/green theme. Scheherazade font for Arabic quotes.
```

---

#### ١٠. قصص القرآن الكريم

**Windsurf Prompt:**
```
Create a Quranic Stories (قصص القرآن) page for an Islamic web application.

FILE: update or enhance prophet-stories.html

STORIES TO INCLUDE (with full details):
1. قصة آدم وحواء
2. قصة نوح والطوفان
3. قصة إبراهيم ونمرود
4. قصة يوسف (أطول قصة)
5. قصة موسى وفرعون
6. قصة داود وجالوت
7. قصة سليمان وبلقيس
8. قصة أيوب والصبر
9. قصة يونس والحوت
10. قصة عيسى والحواريين
11. قصة أصحاب الكهف
12. قصة ذو القرنين
13. قصة لقمان الحكيم
14. قصة مريم العذراء
15. قصة أصحاب الفيل

For each story:
{
  title: "...",
  prophet: "...", // if applicable
  summary: "paragraph",
  full_story: "full detailed narrative",
  quranic_verses: ["Surah:Ayah", ...],
  lessons: ["درس مستفاد 1", ...],
  related_stories: ["..."]
}

FEATURES:
1. Story cards on main page with beautiful thumbnails (CSS geometric art)
2. Full story reader page with:
   - Structured narrative
   - Highlighted Quranic verses (fetched from API)
   - Lessons section
   - Related stories
3. Reading time estimate
4. Read aloud button (Web Speech API)
5. Stories for kids toggle (simplified language)
6. Quiz after each story

DESIGN:
- Story cards with Islamic geometric pattern thumbnails (CSS art, no external images)
- Reading progress bar
- Beautiful pull quotes for key moments
- Night reading mode

Style: Match site theme.
```

---

#### ١١. الورد اليومي (Daily Routine Tracker)

**Windsurf Prompt:**
```
Create a Daily Islamic Routine tracker (الورد اليومي) for an Islamic web application.

FILE: create wird.html

DAILY CHECKLIST - Organized by time of day:

الفجر (Dawn):
☐ صلاة الفجر
☐ أذكار الصباح (button to view them)
☐ قراءة ورد القرآن (input: pages read today)
☐ صلاة الضحى

الظهر والعصر:
☐ صلاة الظهر
☐ صلاة العصر
☐ تسبيح بعد الصلاة (33 سبحان الله، 33 الحمد لله، 33 الله أكبر)

المغرب والعشاء:
☐ صلاة المغرب
☐ أذكار المساء (button to view them)
☐ صلاة العشاء
☐ قراءة سورة الملك
☐ قراءة آية الكرسي

يومي:
☐ الاستغفار (100 مرة)
☐ الصلاة على النبي (100 مرة)
☐ قراءة حديث اليوم
☐ صدقة اليوم

FEATURES:
1. Visual checklist with checkboxes
2. Progress ring (shows % of daily wird completed)
3. Streak counter (consecutive days with 100% completion)
4. Weekly view (7-day grid showing completion per day)
5. Monthly stats chart
6. Custom items (user can add their own wird)
7. Notification reminders (using Notification API)
8. Reset at midnight automatically
9. All data in localStorage

GAMIFICATION:
- Stars/badges for streaks (7 days, 30 days, 100 days)
- "أحسنت!" animation on completing all items
- Motivational hadith on completion

DESIGN:
- Clean checklist UI
- Progress circle (SVG, animated)
- Green checkmarks with subtle animation
- Streak flame icon 🔥
- Calendar heatmap for monthly view

Style: Match site theme. Arabic RTL.
```

---

#### ١٢. العقيدة الإسلامية

**Windsurf Prompt:**
```
Create a comprehensive Islamic Aqeedah (العقيدة الإسلامية) educational page.

FILE: create aqeedah.html

SECTIONS:

1. أركان الإسلام (Pillars of Islam):
   - Detailed explanation of all 5 pillars
   - Supporting Hadith (Hadith of Jibreel)
   - Infographic style cards

2. أركان الإيمان (Pillars of Faith):
   For each of the 6 pillars:
   - Detailed explanation
   - Quranic references
   - What denying it means
   
3. الإيمان بالله:
   - أسماء الله الحسنى (link to that page)
   - الصفات الواجبة والمستحيلة والجائزة

4. الإيمان باليوم الآخر:
   - علامات الساعة الصغرى (list all)
   - علامات الساعة الكبرى (list 10)
   - أحداث يوم القيامة (timeline: النفخ في الصور → الحشر → الميزان → الصراط → الجنة أو النار)

5. الجنة والنار:
   - وصف الجنة من القرآن والسنة
   - أبواب الجنة الثمانية
   - وصف النار
   - أبواب النار السبعة

6. الملائكة:
   Table of major angels:
   | الاسم | المهمة |
   |-------|--------|
   | جبريل | الوحي |
   | ميكائيل | المطر والرزق |
   | إسرافيل | النفخ في الصور |
   ...etc

DESIGN:
- Section tabs or long scroll with sticky navigation
- Infographic-style cards for pillars
- Timeline component for Day of Judgment events
- Accordion for detailed explanations
- Beautiful Islamic geometric dividers between sections
- Quote boxes for Quranic verses (large, centered, gold)

Style: Match site theme. Arabic RTL. Scheherazade font for verses.
```

---

#### ١٣. PWA - تطبيق على الجوال

**Windsurf Prompt:**
```
Convert the existing Islamic web application into a Progressive Web App (PWA) so users can install it on their phones.

TASK: Add PWA support to the existing project.

FILES TO CREATE:
1. manifest.json
2. sw.js (Service Worker)
3. Update index.html to register service worker

manifest.json content:
{
  "name": "القرآن والأذكار",
  "short_name": "القرآن",
  "description": "تطبيق إسلامي شامل - قرآن وأذكار وصلاة",
  "start_url": "/index.html",
  "display": "standalone",
  "background_color": "#0a0a0a",
  "theme_color": "#C9A84C",
  "orientation": "portrait",
  "icons": [
    {"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"}
  ]
}

SERVICE WORKER (sw.js):
- Cache first strategy for: HTML, CSS, JS, fonts
- Network first strategy for: API calls (Quran API, Prayer times API)
- Offline fallback page: show cached content with "أنت غير متصل بالإنترنت" message
- Cache version management (increment on updates)

OFFLINE CAPABILITIES:
- All static pages work offline
- Last fetched prayer times cached for 24 hours
- Last read Quran page cached
- Athkar and duas (static content) always available offline

ICONS:
- Create simple Islamic icon using Canvas API (green background, golden crescent and star)
- Export as 192x192 and 512x512 PNG

ADD TO HTML (index.html):
- Link to manifest: <link rel="manifest" href="manifest.json">
- Register service worker in <script>
- Add meta theme-color tag
- Add apple-touch-icon for iOS support

TEST:
After implementation, the app should:
✅ Show "Add to Home Screen" prompt on mobile
✅ Work offline for static content
✅ Show cached prayer times when offline
✅ Have a proper app icon
✅ Open in standalone mode (no browser UI)
```

---

#### ١٤. خاصية المشاركة (Share Cards)

**Windsurf Prompt:**
```
Create a beautiful Islamic content sharing system for the web application.

TASK: Add a share button to all content pages (athkar, duas, quran verses, hadiths) that generates a beautiful shareable image card.

IMPLEMENTATION:
Use html2canvas library (load from CDN: https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js)

SHARE CARD DESIGN:
- Size: 1080x1080px (Instagram square format)
- Background: Dark (#0a0a0a) with subtle Islamic geometric pattern
- Golden border with decorative corners
- Top: Small mosque icon + "القرآن والأذكار" branding
- Center: The content (verse/dhikr/hadith) in large Scheherazade font
- Source attribution (below content)
- Bottom: Decorative golden line + website URL

FUNCTION: generateShareCard(content, source, type)
- Creates hidden div with card design
- Renders it with html2canvas
- Returns canvas as PNG blob

SHARE OPTIONS (using Web Share API):
1. تنزيل الصورة (download as PNG)
2. مشاركة (navigator.share with image)
3. نسخ النص (copy text to clipboard)

FALLBACK (if Web Share API not supported):
- Show modal with the generated image
- Download button
- WhatsApp share link: https://wa.me/?text=encoded_text

ADD TO THESE PAGES:
- athkar.html: share button on each dhikr card
- duas.html: share button on each dua card  
- nawawi-40.html: share button on each hadith
- asma-allah.html: share button on each name card

Style the share button: small golden icon button (🔗 or share icon SVG) in top-right of each card.
```

---

## 📊 ملخص الأولويات

```
المرحلة الأولى (الأهم - أصلح أولاً):
├── ✅ إصلاح صور الصفحة الرئيسية
├── ✅ إصلاح المصحف الإلكتروني (Quran.com API)
└── ✅ السبحة الإلكترونية

المرحلة الثانية (إضافات أساسية):
├── 🕌 القبلة
├── 📿 أسماء الله الحسنى
├── 🗓️ التقويم الهجري
└── 💰 حاسبة الزكاة

المرحلة الثالثة (محتوى تعليمي):
├── 📚 الأربعون النووية
├── 🕐 صفة الصلاة الكاملة
├── 🌙 السيرة النبوية
└── 📖 قصص القرآن (توسعة)

المرحلة الرابعة (تكامل وتجربة):
├── ✔️ الورد اليومي
├── 🧠 العقيدة الإسلامية
├── 📱 PWA
└── 🔗 خاصية المشاركة
```

---

## 🗺️ الخريطة الكاملة للموقع بعد الإضافات

```
index.html (الرئيسية)
│
├── 📖 القرآن
│   ├── quran-reader.html    (مصحف إلكتروني - Quran.com API)
│   └── quran.html           (السور والتفاصيل)
│
├── 🤲 العبادات
│   ├── prayer.html          (مواقيت الصلاة)
│   ├── prayer-guide.html    (صفة الصلاة) ← جديد
│   ├── zakat.html           (حاسبة الزكاة) ← جديد
│   └── qibla.html           (اتجاه القبلة) ← جديد
│
├── 📿 الأذكار والأدعية
│   ├── athkar.html          (الأذكار)
│   ├── duas.html            (الأدعية)
│   └── tasbih.html          (السبحة الإلكترونية) ← جديد
│
├── 📚 العلم الشرعي
│   ├── asma-allah.html      (أسماء الله الحسنى) ← جديد
│   ├── nawawi-40.html       (الأربعون النووية) ← جديد
│   ├── aqeedah.html         (العقيدة) ← جديد
│   └── wird.html            (الورد اليومي) ← جديد
│
├── 🌍 السيرة والتاريخ
│   ├── seerah.html          (السيرة النبوية) ← جديد
│   ├── prophet-stories.html (قصص الأنبياء)
│   └── prophet-names.html   (أسماء الأنبياء)
│
├── 🗓️ الأدوات
│   ├── calendar.html        (التقويم الهجري) ← جديد
│   └── islamic-art.html     (الفن الإسلامي)
│
└── ⚙️ PWA Support
    ├── manifest.json        ← جديد
    └── sw.js                ← جديد
```

---

*تم إعداد هذه الخارطة لمشروع إسلامي شامل — بالتوفيق في التطوير 🌿*
