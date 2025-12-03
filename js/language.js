/**
 * Language Management System
 * Handles bilingual support (English and Russian)
 */

/**
 * Static UI text translations
 * For text that doesn't come from the API
 */
const translations = {
    en: {
        siteTitle: 'Coffee Shop Menu',
        loading: 'Loading menu...',
        error: 'Unable to load menu. Please try again later.',
        retry: 'Retry',
        outOfStock: 'Out of Stock',
        price: 'som',
        categoryAll: 'All',
        categoryCoffee: 'Coffee',
        categoryDessert: 'Desserts',
        categoryBreakfast: 'Breakfast',
        noItemsInCategory: 'No items in this category'
    },
    ru: {
        siteTitle: 'Меню кофейни',
        loading: 'Загрузка меню...',
        error: 'Не удалось загрузить меню. Пожалуйста, попробуйте позже.',
        retry: 'Повторить',
        outOfStock: 'Нет в наличии',
        price: 'сом',
        categoryAll: 'Все',
        categoryCoffee: 'Кофе',
        categoryDessert: 'Десерты',
        categoryBreakfast: 'Завтраки',
        noItemsInCategory: 'Нет товаров в этой категории'
    }
};

/**
 * LanguageManager - Manages language state and translations
 */
const LanguageManager = {
    currentLanguage: 'en',
    storageKey: 'coffee_shop_language',
    listeners: [],

    /**
     * Initialize language manager
     * Loads saved language preference from localStorage
     */
    init() {
        this.loadPreference();
        this.updateUI();
    },

    /**
     * Switch to a different language
     * @param {string} lang - Language code ('en' or 'ru')
     */
    switchLanguage(lang) {
        if (lang !== 'en' && lang !== 'ru') {
            console.error(`Invalid language: ${lang}. Using 'en' as fallback.`);
            lang = 'en';
        }

        this.currentLanguage = lang;
        this.savePreference();
        this.updateUI();
        this.notifyListeners(lang);
    },

    /**
     * Get the current language
     * @returns {string} Current language code
     */
    getCurrentLanguage() {
        return this.currentLanguage;
    },

    /**
     * Get translated text for static UI elements
     * @param {string} key - Translation key
     * @returns {string} Translated text
     */
    getText(key) {
        return translations[this.currentLanguage][key] || translations.en[key] || key;
    },

    /**
     * Get localized field from API data
     * @param {Object} item - API data object
     * @param {string} field - Field name (e.g., 'name', 'description')
     * @returns {string} Localized field value
     */
    getLocalizedField(item, field) {
        const fieldName = `${field}_${this.currentLanguage}`;
        return item[fieldName] || item[`${field}_en`] || '';
    },

    /**
     * Save language preference to localStorage
     */
    savePreference() {
        try {
            localStorage.setItem(this.storageKey, this.currentLanguage);
        } catch (error) {
            console.warn('Unable to save language preference:', error);
        }
    },

    /**
     * Load language preference from localStorage
     */
    loadPreference() {
        try {
            const saved = localStorage.getItem(this.storageKey);
            if (saved === 'en' || saved === 'ru') {
                this.currentLanguage = saved;
            }
        } catch (error) {
            console.warn('Unable to load language preference:', error);
        }
    },

    /**
     * Update all static UI text elements
     */
    updateUI() {
        // Update all elements with data-i18n attribute
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const text = this.getText(key);
            if (text) {
                element.textContent = text;
            }
        });

        // Update HTML lang attribute
        document.documentElement.lang = this.currentLanguage;
    },

    /**
     * Register a listener for language changes
     * @param {Function} callback - Function to call when language changes
     */
    addListener(callback) {
        if (typeof callback === 'function') {
            this.listeners.push(callback);
        }
    },

    /**
     * Notify all listeners of language change
     * @param {string} lang - New language code
     */
    notifyListeners(lang) {
        this.listeners.forEach(callback => {
            try {
                callback(lang);
            } catch (error) {
                console.error('Error in language change listener:', error);
            }
        });
    },

    /**
     * Remove a listener
     * @param {Function} callback - Callback to remove
     */
    removeListener(callback) {
        const index = this.listeners.indexOf(callback);
        if (index > -1) {
            this.listeners.splice(index, 1);
        }
    }
};

// Make LanguageManager available globally
if (typeof window !== 'undefined') {
    window.LanguageManager = LanguageManager;
    window.translations = translations;
}
