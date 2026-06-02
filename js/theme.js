// Theme Toggle - Shared across all pages
function createThemeToggle() {
    const btn = document.createElement('button');
    btn.id = 'globalThemeToggle';
    btn.className = 'global-theme-toggle';
    btn.setAttribute('aria-label', 'تبديل الثيم');
    btn.innerHTML = `
        <span class="toggle-track">
            <span class="toggle-icon sun">☀️</span>
            <span class="toggle-thumb"></span>
            <span class="toggle-icon moon">🌙</span>
        </span>
    `;
    btn.onclick = toggleTheme;
    document.body.appendChild(btn);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('siteTheme', newTheme);
    updateToggleState(newTheme === 'light');
    
    // Update mobile menu theme toggle if it exists
    const mobileThemeToggle = document.getElementById('mobileThemeToggle');
    if (mobileThemeToggle) {
        const icon = mobileThemeToggle.querySelector('.mobile-menu-icon');
        const text = mobileThemeToggle.querySelector('.mobile-menu-text');
        if (icon && text) {
            if (newTheme === 'light') {
                icon.textContent = '☀️';
                text.textContent = 'الوضع النهاري';
            } else {
                icon.textContent = '🌙';
                text.textContent = 'الوضع الليلي';
            }
        }
    }
}

function updateToggleState(isLight) {
    const btn = document.getElementById('globalThemeToggle');
    if (!btn) return;
    btn.classList.toggle('is-light', isLight);
}

function initTheme() {
    // Apply saved theme immediately to prevent flash
    const saved = localStorage.getItem('siteTheme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    
    // Create toggle button
    createThemeToggle();
    updateToggleState(saved === 'light');
    
    // Add no-transition class initially, then remove after a short delay
    document.body.classList.add('no-transition');
    setTimeout(() => {
        document.body.classList.remove('no-transition');
    }, 50);
}

// Initialize immediately to prevent FOUC
initTheme();

// Also run on DOMContentLoaded for safety
document.addEventListener('DOMContentLoaded', initTheme);
