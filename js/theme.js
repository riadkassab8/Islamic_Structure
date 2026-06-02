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
    const isLight = document.body.classList.toggle('light-mode');
    localStorage.setItem('siteTheme', isLight ? 'light' : 'dark');
    updateToggleState(isLight);
}

function updateToggleState(isLight) {
    const btn = document.getElementById('globalThemeToggle');
    if (!btn) return;
    btn.classList.toggle('is-light', isLight);
}

function initTheme() {
    createThemeToggle();
    const saved = localStorage.getItem('siteTheme');
    const isLight = saved === 'light';
    if (isLight) document.body.classList.add('light-mode');
    updateToggleState(isLight);
}

document.addEventListener('DOMContentLoaded', initTheme);
