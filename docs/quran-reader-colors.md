# المصحف الإلكتروني - الألوان والأكواد

## الألوان المستخدمة (Dark & Light Mode)

### CSS Variables المستخدمة في style.css

```css
:root {
    --primary-green: #1a5c2a;
    --gold: #C9A84C;
    --wood-brown: #6B3F1F;
    --background-dark: #0a0a0a;
    --background-light: #F5E6C8;
    --text-gold: #D4AF37;
}

/* ========== THEME VARIABLES ========== */
:root {
    --bg-primary: #060A06;
    --bg-secondary: rgba(26, 92, 42, 0.2);
    --bg-card: rgba(26, 92, 42, 0.1);
    --text-primary: #C9A84C;
    --text-secondary: rgba(201, 168, 76, 0.7);
    --text-body: rgba(201, 168, 76, 0.85);
    --border-color: #C9A84C;
    --border-subtle: rgba(201, 168, 76, 0.3);
    --gold: #C9A84C;
}

body.light-mode {
    --bg-primary: #F5F0E8;
    --bg-secondary: rgba(139, 105, 20, 0.08);
    --bg-card: rgba(139, 105, 20, 0.06);
    --text-primary: #5C3D0A;
    --text-secondary: rgba(92, 61, 10, 0.7);
    --text-body: rgba(92, 61, 10, 0.85);
    --border-color: #8B6914;
    --border-subtle: rgba(139, 105, 20, 0.3);
}
```

### CSS Variables المستخدمة في quran-reader.html

```css
/* الألوان المستخدمة في المصحف */
--gold: #C9A84C
--page-bg: #1C1C1E (fallback)
--border-color: #C9A84C (fallback)
--surah-header-color: (من theme)
--text-color: (من theme)
--verse-hover: (من theme)
--page-shadow: (من theme)
```

## الأكواد المكتوبة في المصحف الشريف

### 1. هيكل الصفحة (HTML Structure)

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>المصحف الإلكتروني</title>
    <link href="https://fonts.googleapis.com/css2?family=Scheherazade+New:wght@400;700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>
    <div class="quran-reader">
        <div class="reader-header">
            <h1>المصحف الإلكتروني</h1>
        </div>
        
        <div class="page-jump">
            <input type="number" id="pageInput" min="1" max="604" placeholder="رقم الصفحة">
            <button onclick="goToPage()">اذهب</button>
        </div>
        
        <div class="page-container">
            <div class="book">
                <div class="page single" id="currentPage">
                    <div class="page-content" id="pageContent"></div>
                    <div class="page-number" id="pageNumber"></div>
                </div>
            </div>
        </div>
        
        <div class="navigation">
            <button class="nav-btn" onclick="prevPage()">← السابق</button>
            <button class="nav-btn" onclick="nextPage()">التالي →</button>
        </div>
    </div>
</body>
</html>
```

### 2. CSS الخاص بالمصحف

```css
/* الحاوية الرئيسية */
.quran-reader {
    padding: 20px;
    max-width: 1400px;
    margin: 0 auto;
    min-height: 100vh;
}

.reader-header h1 {
    font-size: 2.5rem;
    color: var(--gold);
    margin-bottom: 15px;
    font-family: 'Amiri', serif;
}

/* القفز للصفحة */
.page-jump input {
    background: rgba(26, 92, 42, 0.2);
    border: 2px solid var(--gold);
    border-radius: 10px;
    padding: 10px 20px;
    color: var(--gold);
    font-size: 1.1rem;
    font-family: 'Amiri', serif;
    width: 100px;
    text-align: center;
}

.page-jump button {
    background: rgba(201, 168, 76, 0.2);
    border: 2px solid var(--gold);
    border-radius: 10px;
    padding: 10px 20px;
    color: var(--gold);
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 1rem;
    font-family: 'Amiri', serif;
    margin-right: 10px;
}

/* الصفحة */
.page.single {
    width: 520px;
    min-height: 740px;
    background: var(--page-bg, #1C1C1E);
    border: 2px solid var(--border-color, #C9A84C);
    border-radius: 8px;
    padding: 40px 35px 50px;
    position: relative;
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    overflow-y: auto;
    display: flex;
    flex-direction: column;
}

.page-content {
    width: 100%;
    display: flex;
    flex-direction: column;
    flex: 1;
    overflow-y: auto;
    gap: 0;
}

/* رأس السورة */
.surah-header {
    text-align: center;
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 2px solid var(--gold);
}

.surah-header h2 {
    font-family: 'Scheherazade New', serif;
    font-size: 32px;
    color: var(--surah-header-color);
    margin-bottom: 10px;
    transition: color 0.4s ease;
}

.surah-header .bismillah {
    font-family: 'Scheherazade New', serif;
    font-size: 28px;
    color: var(--surah-header-color);
    transition: color 0.4s ease;
}

/* الآية */
.verse {
    font-family: 'Scheherazade New', serif;
    font-size: 22px;
    line-height: 2.5;
    color: var(--text-color);
    margin-bottom: 15px;
    padding: 10px;
    border-radius: 5px;
    transition: color 0.4s ease;
}

.verse:hover {
    background: var(--verse-hover);
}

.verse-number {
    color: var(--border-color);
    font-size: 20px;
    margin-right: 10px;
}

/* رقم الصفحة */
.page-number {
    position: absolute;
    bottom: 15px;
    left: 50%;
    transform: translateX(-50%);
    color: var(--border-color, #C9A84C);
    font-family: 'Amiri', serif;
    font-size: 1rem;
}

/* أزرار التنقل */
.nav-btn {
    background: rgba(201, 168, 76, 0.2);
    border: 2px solid var(--gold);
    border-radius: 10px;
    padding: 15px 30px;
    color: var(--gold);
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 1.1rem;
    font-family: 'Amiri', serif;
}

.nav-btn:hover {
    background: rgba(201, 168, 76, 0.4);
}
```

### 3. JavaScript Functions

```javascript
// المتغيرات الرئيسية
let currentPage = 1;
let isAnimating = false;
const totalPages = 604;
const pagesPerView = 1;
let allSurahs = [];
let currentSurahData = null;

// جلب جميع السور
async function fetchAllSurahs() {
    try {
        console.log('Fetching all surahs from API...');
        const res = await fetch('https://api.alquran.cloud/v1/surah', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
            mode: 'cors'
        });
        const data = await res.json();
        console.log('Surahs API response:', data);

        if (data.code === 200 && data.data) {
            allSurahs = data.data;
            console.log(`Successfully fetched ${allSurahs.length} surahs`);
            return allSurahs;
        } else {
            console.error('API returned error:', data);
            throw new Error('API returned error: ' + JSON.stringify(data));
        }
    } catch (error) {
        console.error('Error fetching surahs:', error);
        throw error;
    }
}

// جلب آيات سورة محددة
async function fetchSurahVerses(surahNumber) {
    try {
        console.log(`Fetching surah ${surahNumber} from API...`);
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
            mode: 'cors'
        });
        const data = await res.json();
        console.log(`Surah ${surahNumber} API response:`, data);

        if (data.code === 200 && data.data) {
            const surah = data.data;
            console.log(`Surah ${surah.name} has ${surah.ayahs.length} ayahs before sorting`);

            // Sort verses by numberInSurah
            surah.ayahs.sort((a, b) => a.numberInSurah - b.numberInSurah);
            console.log(`Surah ${surah.name} has ${surah.ayahs.length} ayahs after sorting`);

            // Verify Al-Fatihah has exactly 7 ayahs
            if (surahNumber === 1) {
                console.log('Verifying Surah Al-Fatihah ayah count:', surah.ayahs.length);
                if (surah.ayahs.length !== 7) {
                    console.error('ERROR: Surah Al-Fatihah should have 7 ayahs, but got:', surah.ayahs.length);
                }
            }

            return surah;
        } else {
            console.error('API returned error:', data);
            throw new Error('API returned error: ' + JSON.stringify(data));
        }
    } catch (error) {
        console.error('Error fetching surah verses:', error);
        throw error;
    }
}

// تحميل الصفحات من API
async function loadPages(pageNum) {
    document.getElementById('pageNumber').textContent = `صفحة ${pageNum} من ${totalPages}`;
    document.getElementById('pageContent').innerHTML = '<div class="loading">جاري التحميل...</div>';

    try {
        const url = `https://api.alquran.cloud/v1/page/${pageNum}/quran-uthmani`;
        console.log('Request URL:', url);
        console.log('Loading page:', pageNum);

        const res = await fetch(url, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
            mode: 'cors'
        });

        console.log('Status:', res.status);

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        console.log('Page API response:', data);

        if (data.code === 200 && data.data) {
            const ayahs = data.data.ayahs;
            console.log(`Page ${pageNum} has ${ayahs.length} ayahs`);
            if (ayahs.length > 0) {
                console.log(`First ayah: Surah ${ayahs[0].surah.number}, Ayah ${ayahs[0].numberInSurah}`);
                console.log(`Last ayah: Surah ${ayahs[ayahs.length - 1].surah.number}, Ayah ${ayahs[ayahs.length - 1].numberInSurah}`);
            }
            renderPage(ayahs);
        } else {
            console.error('API returned error:', data);
            document.getElementById('pageContent').innerHTML = '<div class="error">حدث خطأ في البيانات</div>';
        }
    } catch (error) {
        console.error('Error in loadPages:', error);
        document.getElementById('pageContent').innerHTML = '<div class="error">حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.</div>';
    }

    document.getElementById('pageInput').value = pageNum;
    saveBookmark(pageNum);
}

// عرض الصفحة
function renderPage(ayahs) {
    const content = document.getElementById('pageContent');
    let html = '';
    let currentSurah = null;

    ayahs.forEach(ayah => {
        const surahNum = ayah.surah.number;
        const verseNum = ayah.numberInSurah;

        if (surahNum !== currentSurah) {
            if (currentSurah !== null) {
                console.log(`Surah transition: from Surah ${currentSurah} to Surah ${surahNum}`);
            }
            currentSurah = surahNum;
            html += `<div class="surah-header"><h2>${ayah.surah.name}</h2>`;
            if (verseNum === 1 && surahNum !== 1 && surahNum !== 9) {
                html += `<div class="bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>`;
            }
            html += `</div>`;
        }

        html += `<div class="verse"><span class="verse-number">﴿${verseNum}﴾</span> ${ayah.text}</div>`;
    });

    content.innerHTML = html;
}

// التنقل
function nextPage() {
    if (currentPage < totalPages) {
        currentPage += 1;
        loadPages(currentPage);
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage -= 1;
        loadPages(currentPage);
    }
}

function goToPage() {
    const pageNum = parseInt(document.getElementById('pageInput').value);
    if (pageNum >= 1 && pageNum <= totalPages) {
        currentPage = pageNum;
        loadPages(currentPage);
    } else {
        alert('الرجاء إدخال رقم صفحة صحيح (1-604)');
    }
}

// Bookmark
function saveBookmark(pageNum) {
    localStorage.setItem('quranBookmark', pageNum);
}

function loadBookmark() {
    const bookmark = parseInt(localStorage.getItem('quranBookmark'));
    if (bookmark && !isNaN(bookmark) && bookmark >= 1 && bookmark <= totalPages) {
        currentPage = bookmark;
    } else {
        currentPage = 1;
    }
}

// Initialize
window.onload = function() {
    loadSurahList();
    loadJuzList();
    loadBookmark();
    loadPages(currentPage);
};
```

### 4. API Endpoints المستخدمة

```javascript
// جلب جميع السور
GET https://api.alquran.cloud/v1/surah

// جلب آيات سورة محددة
GET https://api.alquran.cloud/v1/surah/{surahNumber}

// جلب صفحة محددة
GET https://api.alquran.cloud/v1/page/{pageNumber}/quran-uthmani

// جلب القرآن كامل للبحث
GET https://api.alquran.cloud/v1/quran/quran-uthmani
```

### 5. الخطوط المستخدمة

```css
/* Google Fonts */
font-family: 'Scheherazade New', serif;  /* للآيات والنصوص العربية */
font-family: 'Amiri', serif;              /* للعناوين والأرقام */
```

### 6. Responsive Design

```css
@media (max-width: 768px) {
    .page.single {
        width: 95vw;
        min-height: 85vh;
        padding: 25px 20px 40px;
    }
}
```

## ملخص الألوان

### Dark Mode (الوضع الداكن)
- الخلفية الرئيسية: `#060A06`
- الخلفية الثانوية: `rgba(26, 92, 42, 0.2)`
- النص الأساسي: `#C9A84C`
- النص الثانوي: `rgba(201, 168, 76, 0.7)`
- الحدود: `#C9A84C`
- الذهبي: `#C9A84C`
- خلفية الصفحة: `#1C1C1E`

### Light Mode (الوضع الفاتح)
- الخلفية الرئيسية: `#F5F0E8`
- الخلفية الثانوية: `rgba(139, 105, 20, 0.08)`
- النص الأساسي: `#5C3D0A`
- النص الثانوي: `rgba(92, 61, 10, 0.7)`
- الحدود: `#8B6914`
