/**
 * Universal Search Module for Islamic Website
 * Provides reusable search functionality with Arabic normalization
 */

class UniversalSearch {
    constructor(options = {}) {
        this.searchInput = options.searchInput;
        this.searchResults = options.searchResults;
        this.data = options.data || [];
        this.searchFields = options.searchFields || [];
        this.resultTemplate = options.resultTemplate || this.defaultResultTemplate;
        this.onResultClick = options.onResultClick || (() => {});
        this.debounceTime = options.debounceTime || 300;
        this.debounceTimer = null;
        this.isOpen = false;

        this.init();
    }

    init() {
        if (!this.searchInput || !this.searchResults) {
            console.error('Search input or results container not provided');
            return;
        }

        // Add event listeners
        this.searchInput.addEventListener('input', (e) => this.handleInput(e));
        this.searchInput.addEventListener('focus', () => this.openSearch());
        
        // Add clear button
        this.addClearButton();

        // Add keyboard shortcut support
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcut(e));

        // Auto-focus on page load
        this.searchInput.focus();
    }

    /**
     * Normalize Arabic text for search
     * - Treats ا / أ / إ / آ the same
     * - Treats ي / ى the same
     * - Removes tashkeel
     */
    normalizeArabic(text) {
        if (!text) return '';
        return text
            .replace(/[أإآ]/g, 'ا')
            .replace(/[ىي]/g, 'ي')
            .replace(/[\u064B-\u065F\u0670]/g, '') // Remove tashkeel
            .toLowerCase()
            .trim();
    }

    /**
     * Highlight matching words in text
     */
    highlightMatch(text, query) {
        if (!text || !query) return text;
        
        const normalizedQuery = this.normalizeArabic(query);
        const normalizedText = this.normalizeArabic(text);
        
        // Find all occurrences
        const regex = new RegExp(`(${this.escapeRegex(normalizedQuery)})`, 'gi');
        let match = regex.exec(normalizedText);
        
        if (!match) return text;
        
        // Reconstruct text with highlights
        let result = '';
        let lastIndex = 0;
        const originalText = text;
        
        // Map indices from normalized to original
        let originalIndex = 0;
        let normalizedIndex = 0;
        
        while (match) {
            const matchStart = match.index;
            const matchEnd = match.index + match[1].length;
            
            // Find corresponding position in original text
            let originalMatchStart = 0;
            let originalMatchEnd = 0;
            let charCount = 0;
            
            for (let i = 0; i < originalText.length && charCount < matchEnd; i++) {
                const normalizedChar = this.normalizeArabic(originalText[i]);
                if (normalizedChar && normalizedIndex < matchStart) {
                    originalMatchStart = i + 1;
                }
                if (normalizedChar && normalizedIndex < matchEnd) {
                    originalMatchEnd = i + 1;
                }
                if (normalizedChar) {
                    normalizedIndex++;
                }
            }
            
            // Add text before match
            result += originalText.substring(lastIndex, originalMatchStart);
            
            // Add highlighted match
            result += `<mark class="search-highlight">${originalText.substring(originalMatchStart, originalMatchEnd)}</mark>`;
            
            lastIndex = originalMatchEnd;
            normalizedIndex = 0;
            
            match = regex.exec(normalizedText);
        }
        
        // Add remaining text
        result += originalText.substring(lastIndex);
        
        return result;
    }

    /**
     * Escape special regex characters
     */
    escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    /**
     * Filter results based on search query
     */
    filterResults(query) {
        if (!query || query.length < 1) {
            return this.data;
        }

        const normalizedQuery = this.normalizeArabic(query);
        
        return this.data.filter(item => {
            return this.searchFields.some(field => {
                const fieldValue = item[field];
                if (!fieldValue) return false;
                const normalizedValue = this.normalizeArabic(String(fieldValue));
                return normalizedValue.includes(normalizedQuery);
            });
        });
    }

    /**
     * Render search results
     */
    renderSearchResults(results) {
        this.searchResults.innerHTML = '';

        if (results.length === 0) {
            this.searchResults.innerHTML = `
                <div class="search-empty">
                    <div class="search-empty-icon">🔍</div>
                    <div class="search-empty-text">لا توجد نتائج</div>
                </div>
            `;
            return;
        }

        const resultsContainer = document.createElement('div');
        resultsContainer.className = 'search-results-list';

        results.forEach((item, index) => {
            const resultElement = document.createElement('div');
            resultElement.className = 'search-result-item';
            resultElement.style.animationDelay = `${index * 50}ms`;
            resultElement.innerHTML = this.resultTemplate(item, this.searchInput.value);
            resultElement.onclick = () => this.onResultClick(item);
            resultsContainer.appendChild(resultElement);
        });

        this.searchResults.appendChild(resultsContainer);

        // Update result counter
        this.updateResultCounter(results.length);
    }

    /**
     * Default result template
     */
    defaultResultTemplate(item, query) {
        return `
            <div class="search-result-content">
                ${this.searchFields.map(field => {
                    const value = item[field];
                    if (!value) return '';
                    return `<div class="search-result-field">${this.highlightMatch(String(value), query)}</div>`;
                }).join('')}
            </div>
        `;
    }

    /**
     * Update result counter
     */
    updateResultCounter(count) {
        let counter = this.searchResults.querySelector('.search-result-counter');
        if (!counter) {
            counter = document.createElement('div');
            counter.className = 'search-result-counter';
            this.searchResults.insertBefore(counter, this.searchResults.firstChild);
        }
        counter.textContent = `${count} نتيجة`;
    }

    /**
     * Handle input with debounce
     */
    handleInput(e) {
        clearTimeout(this.debounceTimer);
        
        const query = e.target.value;
        
        this.debounceTimer = setTimeout(() => {
            const filteredResults = this.filterResults(query);
            this.renderSearchResults(filteredResults);
        }, this.debounceTime);
    }

    /**
     * Add clear button to search input
     */
    addClearButton() {
        const clearBtn = document.createElement('button');
        clearBtn.className = 'search-clear-btn';
        clearBtn.innerHTML = '×';
        clearBtn.style.display = 'none';
        clearBtn.onclick = () => {
            this.searchInput.value = '';
            this.searchInput.focus();
            this.renderSearchResults(this.data);
            clearBtn.style.display = 'none';
        };

        this.searchInput.parentNode.style.position = 'relative';
        this.searchInput.parentNode.appendChild(clearBtn);

        // Show/hide clear button based on input
        this.searchInput.addEventListener('input', () => {
            clearBtn.style.display = this.searchInput.value ? 'block' : 'none';
        });
    }

    /**
     * Handle keyboard shortcut (Ctrl + K)
     */
    handleKeyboardShortcut(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            this.searchInput.focus();
            this.openSearch();
        }
    }

    /**
     * Open search
     */
    openSearch() {
        this.isOpen = true;
        this.searchResults.classList.add('active');
    }

    /**
     * Close search
     */
    closeSearch() {
        this.isOpen = false;
        this.searchResults.classList.remove('active');
    }

    /**
     * Update search data
     */
    updateData(newData) {
        this.data = newData;
        this.renderSearchResults(this.data);
    }

    /**
     * Set search fields
     */
    setSearchFields(fields) {
        this.searchFields = fields;
    }

    /**
     * Set custom result template
     */
    setResultTemplate(template) {
        this.resultTemplate = template;
    }

    /**
     * Set result click handler
     */
    setOnResultClick(handler) {
        this.onResultClick = handler;
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UniversalSearch;
}
