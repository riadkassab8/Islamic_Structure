/**
 * Azkar Manager - State Management for Azkar Application
 * Handles favorites, counters, and accordion state
 */

class AzkarManager {
    constructor() {
        this.storageKeys = {
            favorites: 'azkarFavorites',
            counters: 'azkarCounters',
            accordion: 'azkarAccordion',
            lastCategory: 'azkarLastCategory'
        };
        
        this.state = {
            favorites: this.loadFavorites(),
            counters: this.loadCounters(),
            accordion: this.loadAccordion(),
            lastCategory: this.loadLastCategory()
        };
    }

    /**
     * Load favorites from localStorage
     */
    loadFavorites() {
        try {
            const stored = localStorage.getItem(this.storageKeys.favorites);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading favorites:', error);
            return [];
        }
    }

    /**
     * Save favorites to localStorage
     */
    saveFavorites() {
        try {
            localStorage.setItem(this.storageKeys.favorites, JSON.stringify(this.state.favorites));
        } catch (error) {
            console.error('Error saving favorites:', error);
        }
    }

    /**
     * Add dhikr to favorites
     */
    addToFavorites(dhikrId) {
        if (!this.state.favorites.includes(dhikrId)) {
            this.state.favorites.push(dhikrId);
            this.saveFavorites();
            return true;
        }
        return false;
    }

    /**
     * Remove dhikr from favorites
     */
    removeFromFavorites(dhikrId) {
        const index = this.state.favorites.indexOf(dhikrId);
        if (index > -1) {
            this.state.favorites.splice(index, 1);
            this.saveFavorites();
            return true;
        }
        return false;
    }

    /**
     * Check if dhikr is in favorites
     */
    isFavorite(dhikrId) {
        return this.state.favorites.includes(dhikrId);
    }

    /**
     * Toggle favorite status
     */
    toggleFavorite(dhikrId) {
        if (this.isFavorite(dhikrId)) {
            this.removeFromFavorites(dhikrId);
            return false;
        } else {
            this.addToFavorites(dhikrId);
            return true;
        }
    }

    /**
     * Load counters from localStorage
     */
    loadCounters() {
        try {
            const stored = localStorage.getItem(this.storageKeys.counters);
            return stored ? JSON.parse(stored) : {};
        } catch (error) {
            console.error('Error loading counters:', error);
            return {};
        }
    }

    /**
     * Save counters to localStorage
     */
    saveCounters() {
        try {
            localStorage.setItem(this.storageKeys.counters, JSON.stringify(this.state.counters));
        } catch (error) {
            console.error('Error saving counters:', error);
        }
    }

    /**
     * Get counter value for a dhikr
     */
    getCounter(dhikrId) {
        return this.state.counters[dhikrId] || 0;
    }

    /**
     * Increment counter for a dhikr
     */
    incrementCounter(dhikrId, maxCount) {
        const current = this.getCounter(dhikrId);
        if (current < maxCount) {
            this.state.counters[dhikrId] = current + 1;
            this.saveCounters();
            return this.state.counters[dhikrId];
        }
        return current;
    }

    /**
     * Reset counter for a dhikr
     */
    resetCounter(dhikrId) {
        this.state.counters[dhikrId] = 0;
        this.saveCounters();
    }

    /**
     * Load accordion state from localStorage
     */
    loadAccordion() {
        try {
            const stored = localStorage.getItem(this.storageKeys.accordion);
            return stored ? JSON.parse(stored) : {};
        } catch (error) {
            console.error('Error loading accordion state:', error);
            return {};
        }
    }

    /**
     * Save accordion state to localStorage
     */
    saveAccordion() {
        try {
            localStorage.setItem(this.storageKeys.accordion, JSON.stringify(this.state.accordion));
        } catch (error) {
            console.error('Error saving accordion state:', error);
        }
    }

    /**
     * Check if category is expanded
     */
    isCategoryExpanded(categoryId) {
        return this.state.accordion[categoryId] !== false;
    }

    /**
     * Toggle category expansion
     */
    toggleCategory(categoryId) {
        this.state.accordion[categoryId] = !this.isCategoryExpanded(categoryId);
        this.saveAccordion();
        return this.state.accordion[categoryId];
    }

    /**
     * Expand category
     */
    expandCategory(categoryId) {
        this.state.accordion[categoryId] = true;
        this.saveAccordion();
    }

    /**
     * Collapse category
     */
    collapseCategory(categoryId) {
        this.state.accordion[categoryId] = false;
        this.saveAccordion();
    }

    /**
     * Load last opened category from localStorage
     */
    loadLastCategory() {
        try {
            return localStorage.getItem(this.storageKeys.lastCategory);
        } catch (error) {
            console.error('Error loading last category:', error);
            return null;
        }
    }

    /**
     * Save last opened category to localStorage
     */
    saveLastCategory(categoryId) {
        try {
            localStorage.setItem(this.storageKeys.lastCategory, categoryId);
        } catch (error) {
            console.error('Error saving last category:', error);
        }
    }

    /**
     * Get all favorites
     */
    getFavorites() {
        return this.state.favorites;
    }

    /**
     * Get all counters
     */
    getAllCounters() {
        return this.state.counters;
    }

    /**
     * Clear all data (for testing)
     */
    clearAllData() {
        localStorage.removeItem(this.storageKeys.favorites);
        localStorage.removeItem(this.storageKeys.counters);
        localStorage.removeItem(this.storageKeys.accordion);
        localStorage.removeItem(this.storageKeys.lastCategory);
        this.state = {
            favorites: [],
            counters: {},
            accordion: {},
            lastCategory: null
        };
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AzkarManager;
}
