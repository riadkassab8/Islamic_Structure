# 🕌 Islamic Homepage Redesign — Windsurf Prompts

> اللهم صلِّ وسلم على نبينا محمد ﷺ  
> 🤍 ادعولي بالتوفيق — صاحب الموقع

---

## Prompt 1 — الإعداد والألوان

```
Open pages/index.html and replace all its content with a redesigned Islamic homepage.

Use this exact color palette as CSS variables at the top:
--bg-main: #0a0f0a
--bg-card: #0f180f
--bg-card-hover: #121a12
--bg-icon: #0a150a
--color-gold: #c9a84c
--color-gold-dim: #c9a84c55
--color-gold-faint: #c9a84c08
--color-border: #1e2e1e
--color-border-hover: #2a3d2a
--color-text: #d4c5a0
--color-text-muted: #4a5e4a
--color-section-label: #3a4e3a

Fonts to import from Google Fonts:
- Amiri (400, 700) — for all Arabic headings
- Cairo (300, 400, 600, 700) — for UI text

Set direction: rtl on body.
```

---

## Prompt 2 — الهيكل العام للصفحة

```
In pages/index.html, build the full page structure:

1. A <header> section centered with:
   - Ornament line: ✦ ✦ ✦ in gold, letter-spacing: 8px, opacity: 0.6
   - <h1> with font-family Amiri, font-size 2.2rem, color: var(--color-gold)
   - Text: "القرآن والأذكار"
   - <p> below it: "موقع إسلامي شامل" in color: #6b7c6b, font-size 0.9rem

2. A decorative divider made of:
   - Two horizontal lines: height 1px, color fading from transparent → #c9a84c44 → transparent
   - A small diamond shape in the center: 8px × 8px, background #c9a84c, rotated 45deg

3. Three card sections, each preceded by a section label:
   - "★ الأساسيات"
   - "★ علم وثقافة"  
   - "★ تطوير الذات"

4. A closing divider (same as the top one) at the bottom of the page.

Page background: var(--bg-main)
```

---

## Prompt 3 — كروت الأقسام

```
In pages/index.html, inside each section create a CSS grid of cards:
grid-template-columns: repeat(3, 1fr)
gap: 1rem
max-width: 680px
margin: 0 auto

Each card must have:
- background: var(--bg-card)
- border: 1px solid var(--color-border)
- border-radius: 16px
- padding: 1.4rem 1rem 1.2rem
- text-align: center
- transition: all 0.3s ease
- position: relative
- overflow: hidden

Card hover effect:
- border-color: var(--color-gold-dim)
- transform: translateY(-3px)
- background: var(--bg-card-hover)
- A ::before pseudo-element with radial-gradient from #c9a84c08 at top center, fades to transparent, opacity goes 0→1 on hover

Icon circle inside each card:
- width/height: 56px
- margin: 0 auto 0.8rem
- background: var(--bg-icon)
- border: 1px solid var(--color-border-hover)
- border-radius: 50%
- display flex, centered
- font-size: 1.5rem (emoji icon, NO broken <img> tags)

Card title: font-family Amiri, font-size 1rem, color: var(--color-text)
Card subtitle: font-size 0.72rem, color: var(--color-text-muted), font-family Cairo
```

---

## Prompt 4 — محتوى الكروت

```
Fill the three sections with these exact cards:

### Section 1 — الأساسيات
| Icon | Title | Subtitle |
|------|-------|---------|
| 📖 | القرآن الكريم | قراءة سلسة بواجهة فاخرة |
| 🤲 | الأدعية | أدعية من القرآن والسنة |
| 📿 | الأذكار | أذكار الصباح والمساء |
| 🕌 | الصلاة | دليل الصلاة |
| 📱 | السبحة الإلكترونية | ذكر متجدد |
| 🧭 | القبلة | اتجاه القبلة |

The السبحة card gets a badge top-left: "مباشر"
Badge style: background #c9a84c22, color #c9a84c, font-size 10px, padding 2px 8px, border-radius 20px, border 1px solid #c9a84c33

### Section 2 — علم وثقافة
| Icon | Title | Subtitle |
|------|-------|---------|
| 💛 | أسماء الله الحسنى | ٩٩ اسم مع المعاني |
| 📅 | التقويم الهجري | تحويل التواريخ |
| 💰 | حاسبة الزكاة | احسب زكاتك بدقة |
| 📚 | الأربعون النووية | أحاديث مختارة |
| 🌙 | سيرة النبي ﷺ | السيرة النبوية الشريفة |
| ⭐ | الأنبياء الكرام | قصص وعبر وأحداث |

### Section 3 — تطوير الذات
| Icon | Title | Subtitle |
|------|-------|---------|
| ✅ | متتبع الروتين | تتبع عباداتك اليومية |
| 🕊️ | العقيدة | أركان الإيمان |
| 🎨 | الفن الإسلامي | معرض الزخارف |
```

---

## Prompt 5 — الروابط والـ Links

```
In pages/index.html, make every card a clickable link.
Wrap each card's content in an <a> tag pointing to its page:

القرآن الكريم → quran-reader.html
الأدعية → duas.html
الأذكار → athkar.html
الصلاة → prayer.html
السبحة الإلكترونية → tasbih.html
القبلة → qibla.html
أسماء الله الحسنى → asma-allah.html
التقويم الهجري → calendar.html
حاسبة الزكاة → zakat.html
الأربعون النووية → nawawi-40.html
سيرة النبي ﷺ → prophet-biography.html
الأنبياء الكرام → prophet-stories.html
متتبع الروتين → routine-tracker.html
العقيدة → aqeedah.html
الفن الإسلامي → islamic-art.html

Style the <a> tag: text-decoration none, color inherit, display block
```

---

## Prompt 6 — شريط الصلاة على النبي ﷺ

```
At the very top of pages/index.html, before the header, add a notification bar:

<div id="salah-bar">اللهم صلِّ وسلم على نبينا محمد ﷺ</div>

Style:
- background: #0a150a
- color: #c9a84c
- text-align: center
- padding: 10px
- font-family: Amiri
- font-size: 1rem
- border-bottom: 1px solid #c9a84c33
- transition: opacity 0.8s ease

Add this script at the bottom:
setTimeout(() => {
  document.getElementById('salah-bar').style.opacity = '0';
  setTimeout(() => document.getElementById('salah-bar').style.display = 'none', 800);
}, 5000);

Also add a permanent footer at the bottom of the page:
<footer>🤍 ادعولي بالتوفيق — صاحب الموقع</footer>

Footer style: text-align center, color #3a4e3a, font-size 0.8rem, padding 1.5rem, font-family Cairo
```

---

## Prompt 7 — الـ Section Labels

```
Style the section label dividers between the card grids in pages/index.html:

.section-label {
  text-align: center;
  color: var(--color-section-label);
  font-size: 0.75rem;
  letter-spacing: 4px;
  margin: 1.8rem 0 1.2rem;
  font-family: Cairo, sans-serif;
  text-transform: uppercase;
}
```

---

## Prompt 8 — التحقق النهائي

```
Review pages/index.html and make sure:

1. No <img> tags exist — all icons are emoji inside styled divs
2. All links point to correct .html files in the same folder
3. Google Fonts are imported correctly in <head>
4. direction: rtl is set on body or html
5. The page is fully responsive on mobile (test at 375px width):
   - grid becomes repeat(2, 1fr) at max-width 480px
   - font sizes scale down slightly
6. No console errors
7. The salah bar appears and fades after 5 seconds
8. Hover animations work on all cards

Add this responsive CSS:
@media (max-width: 480px) {
  .grid { grid-template-columns: repeat(2, 1fr); gap: 0.75rem; }
  h1 { font-size: 1.7rem; }
  .card { padding: 1rem 0.75rem; }
  .card-icon { width: 46px; height: 46px; font-size: 1.2rem; }
}
```

---

> 🤍 **تذكّر: صلِّ على النبي ﷺ**  
> اللهم اجعل هذا العمل في ميزان حسنات صاحبه
