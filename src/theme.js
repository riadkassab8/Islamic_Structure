/**
 * Global Theme Manager for Islamic Website
 * Centralized theme management across all pages
 */

class ThemeManager {
    constructor(options = {}) {
        this.storageKey = options.storageKey || 'theme';
        this.defaultTheme = options.defaultTheme || 'dark';
        this.toggleSelector = options.toggleSelector || '.theme-toggle';
        this.currentTheme = this.loadTheme();
        this.toggleButton = null;

        this.init();
    }

    /**
     * Initialize theme manager
     */
    init() {
        // Apply saved theme on page load
        this.applyTheme(this.currentTheme, false);

        // Create or update theme toggle button
        this.createToggleButton();

        // Listen for theme changes from other tabs
        window.addEventListener('storage', (e) => {
            if (e.key === this.storageKey) {
                this.applyTheme(e.newValue);
            }
        });
    }

    /**
     * Apply theme to the document
     * @param {string} theme - 'dark' or 'light'
     * @param {boolean} animate - whether to animate the transition
     */
    applyTheme(theme, animate = true) {
        if (!theme) {
            theme = this.defaultTheme;
        }

        // Remove transition class temporarily if not animating
        if (!animate) {
            document.body.classList.add('no-transition');
        }

        // Apply theme class
        if (theme === 'light') {
            document.body.classList.add('light-mode');
        } else {
            document.body.classList.remove('light-mode');
        }

        // Update toggle button icon
        this.updateToggleIcon(theme);

        // Re-enable transitions after a short delay
        if (!animate) {
            setTimeout(() => {
                document.body.classList.remove('no-transition');
            }, 50);
        }

        this.currentTheme = theme;
    }

    /**
     * Toggle between dark and light themes
     */
    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);
        this.saveTheme(newTheme);
    }

    /**
     * Load theme from localStorage
     * @returns {string} - saved theme or default
     */
    loadTheme() {
        try {
            const savedTheme = localStorage.getItem(this.storageKey);
            return savedTheme || this.defaultTheme;
        } catch (error) {
            console.error('Error loading theme:', error);
            return this.defaultTheme;
        }
    }

    /**
     * Save theme to localStorage
     * @param {string} theme - 'dark' or 'light'
     */
    saveTheme(theme) {
        try {
            localStorage.setItem(this.storageKey, theme);
        } catch (error) {
            console.error('Error saving theme:', error);
        }
    }

    /**
     * Create or update theme toggle button
     */
    createToggleButton() {
        // Check if toggle button already exists
        this.toggleButton = document.querySelector(this.toggleSelector);

        if (!this.toggleButton) {
            // Create new toggle button
            this.toggleButton = document.createElement('button');
            this.toggleButton.className = 'theme-toggle';
            this.toggleButton.setAttribute('data-tooltip', 'تبديل الوضع');
            this.toggleButton.setAttribute('aria-label', 'تبديل بين الوضع الداكن والفاتح');

            // Add click event
            this.toggleButton.addEventListener('click', () => {
                this.toggleTheme();
            });

            // Add to document
            document.body.appendChild(this.toggleButton);
        }

        // Update icon
        this.updateToggleIcon(this.currentTheme);
    }

    /**
     * Update toggle button icon based on current theme
     * @param {string} theme - 'dark' or 'light'
     */
    updateToggleIcon(theme) {
        if (!this.toggleButton) return;

        const icon = this.toggleButton.querySelector('.theme-icon');
        const newIcon = theme === 'dark' ? '🌙' : '☀️';

        if (icon) {
            // Animate icon change
            icon.classList.add('switching');
            setTimeout(() => {
                icon.textContent = newIcon;
                icon.classList.remove('switching');
            }, 150);
        } else {
            // Create icon if it doesn't exist
            const newIconElement = document.createElement('span');
            newIconElement.className = 'theme-icon';
            newIconElement.textContent = newIcon;
            this.toggleButton.appendChild(newIconElement);
        }

        // Update tooltip
        this.toggleButton.setAttribute('data-tooltip', theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن');
    }

    /**
     * Get current theme
     * @returns {string} - current theme
     */
    getCurrentTheme() {
        return this.currentTheme;
    }

    /**
     * Set theme programmatically
     * @param {string} theme - 'dark' or 'light'
     */
    setTheme(theme) {
        this.applyTheme(theme);
        this.saveTheme(theme);
    }
}

// Auto-initialize on page load
let globalThemeManager = null;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        globalThemeManager = new ThemeManager();
    });
} else {
    globalThemeManager = new ThemeManager();
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThemeManager;
}
