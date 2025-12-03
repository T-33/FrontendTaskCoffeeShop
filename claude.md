# Coffee Shop Menu - Frontend Project Specification

**Project Type:** View-Only Menu Display
**Tech Stack:** Plain HTML, CSS, JavaScript (Vanilla - No Frameworks)
**Backend:** Django REST API (Already Implemented)
**Base API URL:** `http://localhost:8000`
**Design Style:** Minimalist

---

## Project Overview

A simple, clean, view-only coffee shop menu frontend that displays coffee items fetched from a Django REST API. The application supports bilingual content (English/Russian) with a minimalist design aesthetic.

### Core Purpose
Display coffee menu items with:
- Coffee name, description, price, and image
- Language switching (English ↔ Russian)
- Clean, minimalist user interface
- Responsive layout for various screen sizes

---

## Technical Requirements

### 1. Technology Stack
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid/Flexbox
- **Vanilla JavaScript** - No frameworks or libraries
- **ES6+ Features** - async/await, arrow functions, template literals

### 2. Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript support required

### 3. Project Structure
```
coffee_shop_frontend_task/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # All styles
├── js/
│   ├── api.js             # API service layer
│   ├── language.js        # Language management
│   └── app.js             # Main application logic
├── assets/
│   └── placeholder.png    # Fallback image for broken images
├── README.md              # Setup and usage instructions
└── claude.md              # This specification document
```

---

## Functional Requirements

### FR-1: Display Coffee Items
**Description:** Show all available coffee items in a grid layout

**Acceptance Criteria:**
- Fetch coffee items from `GET /api/menu/`
- Display each item with:
  - Coffee image
  - Name (localized)
  - Description (localized)
  - Price with currency symbol (сом - Kyrgyz Som)
  - Availability indicator (if unavailable)
- Grid layout that adapts to screen size
- Items displayed in order returned by API

**API Endpoint:** `GET http://localhost:8000/api/menu/`

**Data Displayed:**
```javascript
{
  "id": 1,
  "name_en": "Espresso",
  "name_ru": "Эспрессо",
  "description_en": "Strong concentrated coffee",
  "description_ru": "Крепкий концентрированный кофе",
  "price": "3.50",
  "image": "http://localhost:8000/media/coffee_images/espresso.png",
  "is_available": true
}
```

---

### FR-2: Language Switching
**Description:** Allow users to switch between English and Russian

**Acceptance Criteria:**
- Language switcher visible at top of page
- Two buttons: "English" and "EN" / "Русский" and "RU"
- Active language button highlighted
- All text updates immediately when language changed
- Language preference persisted in localStorage
- Default language: English

**Implementation:**
- Toggle between `name_en`/`name_ru` and `description_en`/`description_ru`
- Static UI text also translated (e.g., "Loading...", "Error", etc.)

---

### FR-3: Image Handling
**Description:** Display coffee images with proper error handling

**Acceptance Criteria:**
- Images loaded from API `image` field (full URL)
- Lazy loading for performance optimization
- Fallback placeholder image if image fails to load
- Images maintain aspect ratio
- Alt text uses coffee name in current language

**Technical Details:**
- Use `loading="lazy"` attribute
- Implement `onerror` handler for broken images
- CSS `object-fit: cover` for consistent sizing

---

### FR-4: Loading States
**Description:** Show feedback while data is being fetched

**Acceptance Criteria:**
- Loading indicator displayed while fetching data
- Loading message localized based on selected language
- Loading state prevents interaction until data loaded
- Smooth transition from loading to content display

**UI Elements:**
- Loading spinner or animated indicator
- Text: "Loading menu..." / "Загрузка меню..."

---

### FR-5: Error Handling
**Description:** Handle and display errors gracefully

**Acceptance Criteria:**
- Network errors caught and displayed
- 404 errors handled (item not found)
- 500 errors handled (server errors)
- User-friendly error messages
- Error messages localized
- Option to retry loading

**Error Scenarios:**
1. API not reachable → "Unable to connect to server"
2. No items returned → "No coffee items available"
3. Image load failure → Show placeholder image

---

### FR-6: Pagination Support
**Description:** Handle paginated API responses

**Acceptance Criteria:**
- Fetch all pages if pagination present
- Combine results from all pages
- Display all items together (no manual pagination on frontend)
- Handle `next` and `previous` URLs from API

**API Response Structure:**
```javascript
{
  "count": 25,
  "next": "http://localhost:8000/api/menu/?page=2",
  "previous": null,
  "results": [ /* coffee items */ ]
}
```

---

### FR-7: Availability Indicator
**Description:** Show when items are unavailable

**Acceptance Criteria:**
- Items with `is_available: false` display "Out of Stock" badge
- Badge visually distinct (different color/opacity)
- Badge text localized ("Out of Stock" / "Нет в наличии")
- Unavailable items still fully visible (not hidden)

---

## Non-Functional Requirements

### NFR-1: Performance
- Initial page load < 2 seconds (with backend running)
- Images lazy loaded for better performance
- Minimal JavaScript execution time
- No unnecessary API calls

### NFR-2: Usability
- Intuitive interface requiring no instructions
- Clear visual hierarchy
- Readable typography
- Sufficient color contrast (WCAG AA minimum)

### NFR-3: Maintainability
- Clean, well-commented code
- Modular JavaScript structure
- CSS organized by component
- Consistent naming conventions

### NFR-4: Accessibility
- Semantic HTML elements
- Proper alt text for images
- Keyboard navigation support
- Screen reader friendly

---

## Design Specifications

### Visual Design - Minimalist Style

**Color Palette:**
- Background: `#FFFFFF` (White) or `#F9F9F9` (Off-white)
- Text Primary: `#333333` (Dark gray)
- Text Secondary: `#666666` (Medium gray)
- Accent: `#8B4513` (Coffee brown) or `#4A2C2A` (Dark coffee)
- Border: `#E0E0E0` (Light gray)
- Error: `#D32F2F` (Red)
- Success/Available: `#388E3C` (Green)

**Typography:**
- Font Family: System fonts stack
  ```css
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
               "Helvetica Neue", Arial, sans-serif;
  ```
- Headings:
  - H1 (Site Title): 32px, 600 weight
  - H2 (Coffee Name): 20px, 500 weight
- Body: 16px, 400 weight
- Small text (price): 18px, 600 weight

**Layout:**
- Max content width: 1200px
- Grid: 3 columns on desktop, 2 on tablet, 1 on mobile
- Gap between items: 24px
- Padding: 20px sides, 40px top/bottom
- Card padding: 20px

**Components:**

1. **Header**
   - Centered site title
   - Language switcher on right
   - Fixed or static positioning
   - Subtle bottom border

2. **Coffee Card**
   - White background
   - Subtle border or shadow
   - Border radius: 8px
   - Image at top (full width)
   - Text content below image
   - Price at bottom

3. **Language Switcher**
   - Two buttons side-by-side
   - Active button highlighted (darker background)
   - Smooth transition on hover
   - Clear focus states

4. **Loading Indicator**
   - Centered on page
   - Simple animation (spinner or dots)
   - Minimal and unobtrusive

---

## API Integration Details

### Endpoints Used

**1. List Coffee Items**
```
GET http://localhost:8000/api/menu/
```
- Returns paginated list of available coffee items
- Used on initial page load
- May need to follow `next` links for pagination

**2. Show All Items (Optional)**
```
GET http://localhost:8000/api/menu/?show_all=true
```
- Returns all items including unavailable
- Use if you want to show "Out of Stock" items

### CORS Configuration
- Already configured on backend
- Allows requests from `localhost:3000`, `localhost:5173`, etc.
- No additional configuration needed

### Response Handling

**Success Response:**
```javascript
{
  "count": 10,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "name_en": "Espresso",
      "name_ru": "Эспрессо",
      "description_en": "Strong coffee",
      "description_ru": "Крепкий кофе",
      "price": "3.50",
      "image": "http://localhost:8000/media/...",
      "is_available": true,
      "created_at": "2025-11-20T10:30:00Z",
      "updated_at": "2025-11-20T10:30:00Z"
    }
  ]
}
```

**Error Responses:**
- 404: Item not found
- 405: Method not allowed (API is read-only)
- 500: Internal server error

---

## JavaScript Architecture

### Module Structure

**1. api.js - API Service Layer**
```javascript
// Handles all API communication
const API_BASE_URL = 'http://localhost:8000';

const CoffeeAPI = {
  async getAllCoffees() { /* ... */ },
  async getAllPages() { /* ... */ },
  // Error handling included
};
```

**2. language.js - Language Management**
```javascript
// Manages language state and translations
const LanguageManager = {
  currentLanguage: 'en',
  switchLanguage(lang) { /* ... */ },
  getLocalizedField(item, field) { /* ... */ },
  savePreference() { /* ... */ },
  loadPreference() { /* ... */ }
};

// Static UI translations
const translations = {
  en: { loading: "Loading...", error: "Error..." },
  ru: { loading: "Загрузка...", error: "Ошибка..." }
};
```

**3. app.js - Main Application**
```javascript
// Orchestrates everything
class CoffeeShopApp {
  constructor() { /* ... */ }
  async init() { /* ... */ }
  async loadCoffees() { /* ... */ }
  renderCoffees(coffees) { /* ... */ }
  renderCoffeeCard(coffee) { /* ... */ }
  showLoading() { /* ... */ }
  showError(message) { /* ... */ }
  setupLanguageSwitcher() { /* ... */ }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  const app = new CoffeeShopApp();
  app.init();
});
```

---

## Implementation Guidelines

### Code Standards

**HTML:**
- Use semantic elements (`<header>`, `<main>`, `<section>`, `<article>`)
- Valid HTML5 markup
- Proper heading hierarchy
- Descriptive class names

**CSS:**
- Mobile-first approach
- Use CSS Grid for layout
- CSS custom properties for theming
- BEM naming convention optional but recommended
- No inline styles

**JavaScript:**
- ES6+ syntax
- async/await for API calls
- Error handling with try/catch
- No global variables (use modules or IIFE)
- Comments for complex logic

### File Organization

**css/styles.css sections:**
1. CSS Variables / Custom Properties
2. Reset / Base Styles
3. Layout (Grid, Container)
4. Components (Header, Card, Button, etc.)
5. Utilities (Loading, Error states)
6. Media Queries

**JavaScript execution order:**
1. Load `api.js` first
2. Load `language.js` second
3. Load `app.js` last

---

## Testing Checklist

### Functionality Testing
- [ ] Coffee items load and display correctly
- [ ] Language switching works (EN ↔ RU)
- [ ] All text updates when language changes
- [ ] Images display correctly
- [ ] Broken images show placeholder
- [ ] Price displays with сом symbol (Kyrgyz Som)
- [ ] "Out of Stock" badge shows for unavailable items
- [ ] Loading indicator appears during fetch
- [ ] Error message shows if API fails
- [ ] Pagination handled (all pages loaded)

### Visual Testing
- [ ] Grid layout responsive (3/2/1 columns)
- [ ] Cards have consistent sizing
- [ ] Images maintain aspect ratio
- [ ] Typography is readable
- [ ] Colors match minimalist design
- [ ] Hover states work on buttons
- [ ] Active language button highlighted

### Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Edge Cases
- [ ] Empty API response (no items)
- [ ] API server not running
- [ ] Very long coffee names
- [ ] Very long descriptions
- [ ] Missing images
- [ ] 1 item vs 100 items

---

## Deployment Instructions

### Development Setup
1. Ensure Django backend is running:
   ```bash
   python manage.py runserver
   ```

2. Serve frontend files:
   - Option A: Open `index.html` directly in browser
   - Option B: Use local server (python, Node, etc.)
   ```bash
   python -m http.server 8080
   # Then open http://localhost:8080
   ```

3. Verify CORS is working (check browser console)

### Production Deployment
1. Update API_BASE_URL in `js/api.js`:
   ```javascript
   const API_BASE_URL = 'https://your-api-domain.com';
   ```

2. Deploy static files to:
   - Netlify
   - Vercel
   - GitHub Pages
   - Any static hosting service

3. Ensure backend CORS allows production domain

---

## Future Enhancements (Out of Scope)

These features are **NOT** included in this version but could be added later:

- Search/filter functionality
- Category organization
- Sorting (by price, name, etc.)
- Shopping cart
- Order placement
- User authentication
- Admin interface
- Favorites/wishlist
- Reviews/ratings
- Dark mode
- Animations/transitions
- Coffee detail modal/page

---

## File-by-File Specification

### index.html
**Purpose:** Main HTML structure

**Structure:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Meta tags, title, CSS link -->
</head>
<body>
  <header>
    <!-- Site title, language switcher -->
  </header>

  <main>
    <div id="app">
      <!-- Loading/Error/Content renders here -->
      <div id="loading" class="hidden">...</div>
      <div id="error" class="hidden">...</div>
      <div id="coffee-grid" class="coffee-grid"></div>
    </div>
  </main>

  <footer>
    <!-- Optional footer -->
  </footer>

  <!-- JavaScript files -->
  <script src="js/api.js"></script>
  <script src="js/language.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

### css/styles.css
**Purpose:** All styling

**Sections:**
1. Variables
2. Reset & Base
3. Layout
4. Header & Navigation
5. Coffee Grid & Cards
6. Language Switcher
7. Loading & Error States
8. Responsive Design

### js/api.js
**Purpose:** API communication

**Exports:**
- `CoffeeAPI.getAllCoffees(showAll = false)`
- `CoffeeAPI.getAllPages()`

### js/language.js
**Purpose:** Language management

**Exports:**
- `LanguageManager.currentLanguage`
- `LanguageManager.switchLanguage(lang)`
- `LanguageManager.getLocalizedField(item, field)`
- `translations` object

### js/app.js
**Purpose:** Main application logic

**Class: CoffeeShopApp**
- `constructor()`
- `init()`
- `loadCoffees()`
- `renderCoffees(coffees)`
- `renderCoffeeCard(coffee)`
- `showLoading()`
- `hideLoading()`
- `showError(message)`
- `setupLanguageSwitcher()`

---

## Success Criteria

The project is complete when:

1. ✅ All coffee items display correctly from API
2. ✅ Language switching works without page reload
3. ✅ Images load with fallback for errors
4. ✅ Loading and error states implemented
5. ✅ Minimalist design achieved
6. ✅ Responsive layout works on different screen sizes
7. ✅ No console errors in browser
8. ✅ Code is clean and well-organized
9. ✅ README.md documents setup process
10. ✅ Successfully tested with running backend

---

## Development Timeline Estimate

**Total Tasks:** 15

**Breakdown:**
1. Setup & Documentation - 2 tasks
2. HTML Structure - 1 task
3. CSS Styling - 1 task
4. JavaScript Core - 3 tasks (api, language, app)
5. UI Features - 4 tasks (loading, error, grid, images)
6. Polish & Testing - 4 tasks

---

## Questions & Decisions Log

**Q1: Core Features?**
A: View-only menu display - no cart, no orders, no auth

**Q2: API Specification?**
A: Provided complete Django REST API documentation

**Q3: User Authentication?**
A: No authentication needed - public read-only

**Q4: Shopping Cart?**
A: No - view only

**Q5: Admin Interface?**
A: No - handled by backend

**Q6: Design Style?**
A: Minimalist

**Q7: Menu Organization?**
A: No filters, no categories - simple grid display

**Q8: Order Management?**
A: None - no order placement

**Q9: Payment Integration?**
A: No

**Q10: Additional Features?**
A: No - keep it simple

---

## Notes for Claude

- This is a simple, straightforward project
- Focus on clean, readable code
- No over-engineering needed
- Vanilla JavaScript only (no frameworks)
- Minimalist = clean, simple, functional
- Backend already done and documented
- CORS already configured
- Just build the view layer

---

## Contact & Support

**Backend API:** Already implemented and running
**Backend Server:** `python manage.py runserver`
**Admin Panel:** `http://localhost:8000/admin/`

---

**Document Version:** 1.0
**Last Updated:** 2025-11-21
**Status:** Ready for Implementation
