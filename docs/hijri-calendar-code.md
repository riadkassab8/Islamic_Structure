# Hijri Calendar Code

This document contains the complete Hijri calendar implementation code from the Islamic website.

## Files Modified
- `pages/calendar.html` - Main calendar page with Hijri date calculation and conversion

## Current Implementation

### Hijri Month Names
```javascript
const hijriMonths = [
    'محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر',
    'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان',
    'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
];
```

### Gregorian Month Names
```javascript
const gregorianMonths = [
    'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];
```

### Islamic Events
```javascript
const islamicEvents = [
    { hijriMonth: 1, hijriDay: 1, name: 'رأس السنة الهجرية' },
    { hijriMonth: 1, hijriDay: 10, name: 'عاشوراء' },
    { hijriMonth: 3, hijriDay: 12, name: 'المولد النبوي' },
    { hijriMonth: 7, hijriDay: 1, name: 'أول رجب' },
    { hijriMonth: 7, hijriDay: 27, name: 'الإسراء والمعراج' },
    { hijriMonth: 8, hijriDay: 15, name: 'النصف من شعبان' },
    { hijriMonth: 9, hijriDay: 1, name: 'أول رمضان' },
    { hijriMonth: 9, hijriDay: 27, name: 'ليلة القدر المرجحة' },
    { hijriMonth: 10, hijriDay: 1, name: 'عيد الفطر' },
    { hijriMonth: 12, hijriDay: 1, name: 'أول ذي الحجة' },
    { hijriMonth: 12, hijriDay: 10, name: 'عيد الأضحى' }
];
```

### Gregorian to Hijri Conversion
```javascript
function gregorianToHijri(year, month, day) {
    const jd = gregorianToJulianDay(year, month, day);
    return julianDayToHijri(jd);
}
```

### Hijri to Gregorian Conversion
```javascript
function hijriToGregorian(year, month, day) {
    const jd = hijriToJulianDay(year, month, day);
    return julianDayToGregorian(jd);
}
```

### Gregorian to Julian Day
```javascript
function gregorianToJulianDay(year, month, day) {
    if (month <= 2) {
        year -= 1;
        month += 12;
    }
    const a = Math.floor(year / 100);
    const b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + b - 1524.5;
}
```

### Julian Day to Hijri
```javascript
function julianDayToHijri(jd) {
    jd = Math.floor(jd) + 0.5;
    const daysSinceEpoch = jd - 1948320.5;
    const cycles = Math.floor(daysSinceEpoch / 10631);
    const dayInCycle = daysSinceEpoch % 10631;
    
    let year, month, day;
    
    if (dayInCycle < 5244) {
        year = cycles * 30 + Math.floor(dayInCycle / 354);
        const daysInYear = dayInCycle % 354;
        month = Math.floor(daysInYear / 29.5) + 1;
        day = daysInYear % 29.5 + 1;
    } else {
        year = cycles * 30 + 14 + Math.floor((dayInCycle - 5244) / 355);
        const daysInYear = (dayInCycle - 5244) % 355;
        month = Math.floor(daysInYear / 29.5) + 1;
        day = daysInYear % 29.5 + 1;
    }
    
    return { year: year + 1, month: month, day: Math.floor(day) };
}
```

### Hijri to Julian Day
```javascript
function hijriToJulianDay(year, month, day) {
    const cycles = Math.floor((year - 1) / 30);
    const remainingYears = (year - 1) % 30;
    const days = cycles * 10631 + remainingYears * 354 + Math.floor((3 + 11 * remainingYears) / 30) + day - 1;
    
    let monthDays = 0;
    for (let i = 1; i < month; i++) {
        monthDays += 29 + (i % 2 === 0 && i <= 6 ? 0 : 1);
    }
    
    return 1948320.5 + days + monthDays;
}
```

### Julian Day to Gregorian
```javascript
function julianDayToGregorian(jd) {
    jd = jd + 0.5;
    const Z = Math.floor(jd);
    const F = jd - Z;
    
    let A;
    if (Z < 2299161) {
        A = Z;
    } else {
        const alpha = Math.floor((Z - 1867216.25) / 36524.25);
        A = Z + 1 + alpha - Math.floor(alpha / 4);
    }
    
    const B = A + 1524;
    const C = Math.floor((B - 122.1) / 365.25);
    const D = Math.floor(365.25 * C);
    const E = Math.floor((B - D) / 30.6001);
    
    const day = B - D - Math.floor(30.6001 * E) + F;
    const month = E < 14 ? E - 1 : E - 13;
    const year = month > 2 ? C - 4716 : C - 4715;
    
    return new Date(year, month - 1, Math.floor(day));
}
```

### Update Current Hijri Date
```javascript
function updateCurrentHijriDate() {
    const today = new Date();
    const hijri = gregorianToHijri(today.getFullYear(), today.getMonth() + 1, today.getDate());
    currentHijriDate = hijri;
    
    const monthName = hijriMonths[hijri.month - 1];
    document.getElementById('currentHijriDate').textContent = `${hijri.day} ${monthName} ${hijri.year} هـ`;
}
```

### Render Hijri Calendar
```javascript
function renderHijriCalendar() {
    const grid = document.getElementById('hijriGrid');
    const monthName = hijriMonths[currentHijriDate.month - 1];
    document.getElementById('hijriMonthYear').textContent = `${monthName} ${currentHijriDate.year}`;
    
    grid.innerHTML = '';
    
    // Add day headers
    const days = ['سبت', 'أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'];
    days.forEach(day => {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day header';
        dayEl.textContent = day;
        grid.appendChild(dayEl);
    });
    
    // Calculate first day of month
    const firstDay = new Date(hijriToGregorian(currentHijriDate.year, currentHijriDate.month, 1));
    const startDay = firstDay.getDay();
    
    // Add empty cells for days before first day
    for (let i = 0; i < startDay; i++) {
        const emptyEl = document.createElement('div');
        emptyEl.className = 'calendar-day empty';
        grid.appendChild(emptyEl);
    }
    
    // Add days
    const daysInMonth = 29 + (currentHijriDate.month % 2 === 1 ? 1 : 0);
    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        dayEl.textContent = day;
        
        // Check if today
        const today = new Date();
        const todayHijri = gregorianToHijri(today.getFullYear(), today.getMonth() + 1, today.getDate());
        if (day === todayHijri.day && 
            currentHijriDate.month === todayHijri.month && 
            currentHijriDate.year === todayHijri.year) {
            dayEl.classList.add('today');
        }
        
        // Check if event
        const event = islamicEvents.find(e => e.hijriMonth === currentHijriDate.month && e.hijriDay === day);
        if (event) {
            dayEl.classList.add('event');
            dayEl.title = event.name;
        }
        
        grid.appendChild(dayEl);
    }
}
```

### Convert Date
```javascript
function convertDate() {
    const type = document.getElementById('conversionType').value;
    const day = parseInt(document.getElementById('dayInput').value);
    const month = parseInt(document.getElementById('monthInput').value);
    const year = parseInt(document.getElementById('yearInput').value);
    
    if (!day || !month || !year) {
        document.getElementById('conversionResult').textContent = 'الرجاء إدخال جميع الحقول';
        return;
    }
    
    let result;
    if (type === 'g2h') {
        const hijri = gregorianToHijri(year, month, day);
        const monthName = hijriMonths[hijri.month - 1];
        result = `${day}/${month}/${year} م = ${hijri.day} ${monthName} ${hijri.year} هـ`;
    } else {
        const gregorian = hijriToGregorian(year, month, day);
        const monthName = gregorianMonths[gregorian.getMonth()];
        result = `${day}/${month}/${year} هـ = ${gregorian.getDate()} ${monthName} ${gregorian.getFullYear()} م`;
    }
    
    document.getElementById('conversionResult').textContent = result;
}
```

## Issues with Current Implementation

1. **Simplified Algorithm**: The current Hijri date calculation uses a simplified algorithm that may not be accurate for all dates
2. **No API Integration**: The dates are calculated locally without using a reliable API
3. **No Moon Sighting**: The algorithm doesn't account for actual moon sighting which is required for accurate Islamic dates
4. **Hardcoded Events**: Islamic events are hardcoded and don't adjust based on actual moon sighting

## Recommended Improvements

1. Use Aladhan API for accurate Hijri dates: `https://api.aladhan.com/v1/gToH`
2. Implement caching to reduce API calls
3. Add error handling for API failures
4. Allow manual date adjustment for moon sighting
