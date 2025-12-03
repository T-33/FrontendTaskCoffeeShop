/**
 * Coffee Shop API Service
 * Handles all communication with the Django REST API backend
 */

const API_BASE_URL = 'http://localhost:8000';
const API_ENDPOINTS = {
    MENU_LIST: '/api/menu/',
    MENU_DETAIL: (id) => `/api/menu/${id}/`
};

/**
 * CoffeeAPI - API service layer
 */
const CoffeeAPI = {
    /**
     * Get all available coffee items (default behavior)
     * @param {boolean} showAll - If true, includes unavailable items
     * @returns {Promise<Array>} Array of coffee items
     */
    async getAllCoffees(showAll = false) {
        try {
            const url = showAll
                ? `${API_BASE_URL}${API_ENDPOINTS.MENU_LIST}?show_all=true`
                : `${API_BASE_URL}${API_ENDPOINTS.MENU_LIST}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data.results || [];
        } catch (error) {
            console.error('Error fetching coffees:', error);
            throw error;
        }
    },

    /**
     * Get all coffee items across all pages (handles pagination)
     * @param {boolean} showAll - If true, includes unavailable items
     * @returns {Promise<Array>} Array of all coffee items from all pages
     */
    async getAllPages(showAll = false) {
        try {
            let allCoffees = [];
            let url = showAll
                ? `${API_BASE_URL}${API_ENDPOINTS.MENU_LIST}?show_all=true`
                : `${API_BASE_URL}${API_ENDPOINTS.MENU_LIST}`;

            while (url) {
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                allCoffees = [...allCoffees, ...(data.results || [])];

                // Move to next page if available
                url = data.next;
            }

            return allCoffees;
        } catch (error) {
            console.error('Error fetching all pages:', error);
            throw error;
        }
    },

    /**
     * Get a single coffee item by ID
     * @param {number} id - Coffee item ID
     * @returns {Promise<Object>} Coffee item object
     */
    async getCoffeeById(id) {
        try {
            const url = `${API_BASE_URL}${API_ENDPOINTS.MENU_DETAIL(id)}`;
            const response = await fetch(url);

            if (response.status === 404) {
                throw new Error('Coffee item not found');
            }

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`Error fetching coffee ${id}:`, error);
            throw error;
        }
    }
};

// Make CoffeeAPI available globally
if (typeof window !== 'undefined') {
    window.CoffeeAPI = CoffeeAPI;
}
