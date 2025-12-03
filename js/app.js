/**
 * Coffee Shop Menu Application
 * Main application logic that orchestrates the entire frontend
 */

class CoffeeShopApp {
    constructor() {
        // DOM elements
        this.elements = {
            loading: document.getElementById('loading'),
            error: document.getElementById('error'),
            coffeeGrid: document.getElementById('coffee-grid'),
            categoryFilter: document.getElementById('category-filter'),
            retryBtn: null, // Will be set after DOM loads
            langButtons: null, // Will be set after DOM loads
            categoryButtons: null // Will be set after DOM loads
        };

        // Application state
        this.state = {
            coffees: [],
            filteredCoffees: [],
            currentCategory: 'all',
            isLoading: false,
            error: null
        };

        // Placeholder image path
        this.placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="18" dy="10.5" font-weight="bold" x="50%25" y="50%25" text-anchor="middle"%3ECoffee Image%3C/text%3E%3C/svg%3E';
    }

    /**
     * Initialize the application
     */
    async init() {
        try {
            // Initialize language manager
            LanguageManager.init();

            // Setup event listeners
            this.setupLanguageSwitcher();
            this.setupCategoryFilter();
            this.setupRetryButton();

            // Register for language change notifications
            LanguageManager.addListener((lang) => {
                this.handleLanguageChange(lang);
            });

            // Load coffee data
            await this.loadCoffees();
        } catch (error) {
            console.error('Initialization error:', error);
            this.showError(error.message);
        }
    }

    /**
     * Load coffee data from API
     */
    async loadCoffees() {
        try {
            this.showLoading();
            this.state.isLoading = true;
            this.state.error = null;

            // Fetch all pages of coffee data
            const coffees = await CoffeeAPI.getAllPages(false);

            this.state.coffees = coffees;
            this.state.isLoading = false;

            this.hideLoading();

            // Show category filter
            if (this.elements.categoryFilter) {
                this.elements.categoryFilter.classList.remove('hidden');
            }

            // Apply current category filter
            this.applyFilter();
        } catch (error) {
            this.state.isLoading = false;
            this.state.error = error.message;
            this.hideLoading();
            this.showError(error.message);
        }
    }

    /**
     * Render coffee items to the grid
     * @param {Array} coffees - Array of coffee items
     */
    renderCoffees(coffees) {
        if (!coffees || coffees.length === 0) {
            const emptyMessage = this.state.currentCategory === 'all'
                ? (LanguageManager.currentLanguage === 'ru' ? 'Товаров не найдено' : 'No items found')
                : LanguageManager.getText('noItemsInCategory');

            this.elements.coffeeGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                    <p style="font-size: 18px; color: var(--color-text-secondary);">
                        ${emptyMessage}
                    </p>
                </div>
            `;
            return;
        }

        this.elements.coffeeGrid.innerHTML = coffees
            .map(coffee => this.renderCoffeeCard(coffee))
            .join('');
    }

    /**
     * Render a single coffee card
     * @param {Object} coffee - Coffee item data
     * @returns {string} HTML string for coffee card
     */
    renderCoffeeCard(coffee) {
        const lang = LanguageManager.getCurrentLanguage();
        const name = LanguageManager.getLocalizedField(coffee, 'name');
        const description = LanguageManager.getLocalizedField(coffee, 'description');
        const unavailableText = LanguageManager.getText('outOfStock');
        const priceSymbol = LanguageManager.getText('price');

        const unavailableClass = coffee.is_available ? '' : ' unavailable';
        const unavailableBadge = coffee.is_available
            ? ''
            : `<span class="unavailable-badge">${unavailableText}</span>`;

        return `
            <article class="coffee-card${unavailableClass}" data-coffee-id="${coffee.id}">
                <div class="coffee-image-wrapper">
                    <img
                        class="coffee-image"
                        src="${coffee.image}"
                        alt="${name}"
                        loading="lazy"
                        onerror="this.src='${this.placeholderImage}'"
                    />
                </div>
                <div class="coffee-content">
                    <h2 class="coffee-name">${this.escapeHtml(name)}</h2>
                    <p class="coffee-description">${this.escapeHtml(description)}</p>
                    <div class="coffee-footer">
                        <span class="coffee-price">${coffee.price} ${priceSymbol}</span>
                        ${unavailableBadge}
                    </div>
                </div>
            </article>
        `;
    }

    /**
     * Show loading state
     */
    showLoading() {
        this.elements.loading?.classList.remove('hidden');
        this.elements.error?.classList.add('hidden');
        this.elements.coffeeGrid.classList.add('hidden');
    }

    /**
     * Hide loading state
     */
    hideLoading() {
        this.elements.loading?.classList.add('hidden');
        this.elements.coffeeGrid.classList.remove('hidden');
    }

    /**
     * Show error state
     * @param {string} message - Error message
     */
    showError(message) {
        this.elements.error?.classList.remove('hidden');
        this.elements.loading?.classList.add('hidden');
        this.elements.coffeeGrid.classList.add('hidden');

        // Update error message with current language
        const errorMessageEl = this.elements.error?.querySelector('.error-message');
        if (errorMessageEl) {
            errorMessageEl.textContent = LanguageManager.getText('error');
        }
    }

    /**
     * Hide error state
     */
    hideError() {
        this.elements.error?.classList.add('hidden');
    }

    /**
     * Setup language switcher buttons
     */
    setupLanguageSwitcher() {
        this.elements.langButtons = document.querySelectorAll('.lang-btn');

        this.elements.langButtons.forEach(button => {
            const lang = button.getAttribute('data-lang');

            // Set initial active state
            if (lang === LanguageManager.getCurrentLanguage()) {
                button.classList.add('active');
            }

            // Add click handler
            button.addEventListener('click', () => {
                this.handleLanguageButtonClick(button, lang);
            });
        });
    }

    /**
     * Handle language button click
     * @param {HTMLElement} button - Clicked button element
     * @param {string} lang - Language code
     */
    handleLanguageButtonClick(button, lang) {
        // Update active state on buttons
        this.elements.langButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        button.classList.add('active');

        // Switch language
        LanguageManager.switchLanguage(lang);
    }

    /**
     * Handle language change event
     * Re-render coffees with new language
     */
    handleLanguageChange() {
        // Re-render coffees with new language
        this.renderCoffees(this.state.filteredCoffees);

        // Update error message if visible
        if (!this.elements.error?.classList.contains('hidden')) {
            const errorMessageEl = this.elements.error?.querySelector('.error-message');
            if (errorMessageEl) {
                errorMessageEl.textContent = LanguageManager.getText('error');
            }
        }
    }

    /**
     * Setup category filter buttons
     */
    setupCategoryFilter() {
        this.elements.categoryButtons = document.querySelectorAll('.category-btn');

        this.elements.categoryButtons.forEach(button => {
            const category = button.getAttribute('data-category');

            // Add click handler
            button.addEventListener('click', () => {
                this.handleCategoryButtonClick(button, category);
            });
        });
    }

    /**
     * Handle category button click
     * @param {HTMLElement} button - Clicked button element
     * @param {string} category - Category name
     */
    handleCategoryButtonClick(button, category) {
        // Update active state on buttons
        this.elements.categoryButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        button.classList.add('active');

        // Update current category and apply filter
        this.state.currentCategory = category;
        this.applyFilter();
    }

    /**
     * Apply category filter to coffees
     */
    applyFilter() {
        const { coffees, currentCategory } = this.state;

        // Filter coffees by category
        if (currentCategory === 'all') {
            this.state.filteredCoffees = coffees;
        } else {
            this.state.filteredCoffees = coffees.filter(coffee => coffee.category === currentCategory);
        }

        // Render filtered coffees
        this.renderCoffees(this.state.filteredCoffees);
    }

    /**
     * Setup retry button
     */
    setupRetryButton() {
        this.elements.retryBtn = this.elements.error?.querySelector('.retry-btn');

        if (this.elements.retryBtn) {
            this.elements.retryBtn.addEventListener('click', () => {
                this.hideError();
                this.loadCoffees();
            });
        }
    }

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new CoffeeShopApp();
    app.init();

    // Make app available globally for debugging
    if (typeof window !== 'undefined') {
        window.coffeeApp = app;
    }
});
