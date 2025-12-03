# Coffee Shop Menu - Frontend

A minimalist, view-only coffee shop menu frontend with bilingual support (English/Russian). Built with plain HTML, CSS, and JavaScript.

## Features

- **View Coffee Menu** - Display all available coffee items from API
- **Category Filtering** - Filter items by category (All, Coffee, Desserts, Breakfast)
- **Bilingual Support** - Switch between English and Russian languages
- **Minimalist Design** - Clean, modern interface
- **Responsive Layout** - Works on desktop, tablet, and mobile
- **Image Handling** - Lazy loading with fallback for broken images
- **Loading States** - Visual feedback during data fetching
- **Error Handling** - Graceful error messages with retry option
- **Pagination Support** - Automatically loads all pages from API

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid/Flexbox
- **Vanilla JavaScript** - ES6+ features, no frameworks

## Project Structure

```
coffee_shop_frontend_task/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # All styles
├── js/
│   ├── api.js             # API service layer
│   ├── language.js        # Language management
│   └── app.js             # Main application logic
├── assets/                # Assets folder (placeholder images, etc.)
├── README.md              # This file
└── claude.md              # Project specification
```

## Prerequisites

- **Backend API** - Django REST API must be running on `http://localhost:8000`
- **Modern Browser** - Chrome, Firefox, Safari, or Edge with ES6+ support

## Setup Instructions

### 1. Ensure Backend is Running

First, make sure your Django backend is running:

```bash
# Navigate to your Django project directory
cd path/to/your/django/project

# Start the Django development server
python manage.py runserver

# You should see:
# Starting development server at http://127.0.0.1:8000/
```

### 2. Serve Frontend Files

You have several options to serve the frontend:

#### Option A: Open Directly in Browser (Simplest)

Simply open `index.html` in your browser:

1. Navigate to the project folder
2. Double-click `index.html`
3. Or drag `index.html` into your browser window

#### Option B: Use Python HTTP Server (Recommended)

```bash
# Navigate to the frontend project directory
cd coffee_shop_frontend_task

# Start a simple HTTP server (Python 3)
python -m http.server 8080

# Open browser to:
# http://localhost:8080
```

#### Option C: Use Node.js HTTP Server

```bash
# Install http-server globally (one time)
npm install -g http-server

# Navigate to project directory
cd coffee_shop_frontend_task

# Start server
http-server -p 8080

# Open browser to:
# http://localhost:8080
```

#### Option D: Use Live Server (VS Code)

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

### 3. Verify It's Working

Once the frontend is running, you should see:

1. Coffee items displayed in a grid
2. Language switcher in the header (EN/RU)
3. Coffee names, descriptions, prices, and images

## Usage

### Switching Languages

Click the **EN** or **RU** button in the header to switch between English and Russian. The language preference is saved to localStorage and will persist across sessions.

### Filtering by Category

Click on category buttons to filter items:
- **All** - Show all items
- **Coffee** - Show only coffee drinks
- **Desserts** - Show only desserts
- **Breakfast** - Show only breakfast items

Category labels are automatically translated based on the selected language.

### Viewing Coffee Items

- Browse all available coffee items in the grid
- Items marked "Out of Stock" are displayed with reduced opacity and a badge
- Images load lazily for better performance
- Hover over cards for a subtle animation effect

### Error Handling

If the API is unavailable or there's a network error:

1. An error message will be displayed
2. Click the "Retry" button to attempt loading again

## Configuration

### API Base URL

To change the backend API URL (e.g., for production):

Edit `js/api.js`:

```javascript
// Change this line:
const API_BASE_URL = 'http://localhost:8000';

// To your production URL:
const API_BASE_URL = 'https://your-api-domain.com';
```

### Default Language

To change the default language from English to Russian:

Edit `js/language.js`:

```javascript
// Change this line:
currentLanguage: 'en',

// To:
currentLanguage: 'ru',
```

## Browser Support

This application works on all modern browsers that support:

- ES6+ JavaScript (async/await, arrow functions, template literals)
- CSS Grid and Flexbox
- Fetch API
- localStorage

**Supported Browsers:**
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## API Integration

This frontend connects to the Coffee Shop Django REST API:

### Endpoints Used

**List All Coffee Items:**
```
GET http://localhost:8000/api/menu/
```

**With Pagination:**
The app automatically fetches all pages if pagination is present.

### Expected Data Format

```json
{
  "count": 10,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "name_en": "Espresso",
      "name_ru": "Эспрессо",
      "description_en": "Strong concentrated coffee",
      "description_ru": "Крепкий концентрированный кофе",
      "price": "3.50",
      "image": "http://localhost:8000/media/coffee_images/espresso.png",
      "is_available": true,
      "created_at": "2025-11-20T10:30:00Z",
      "updated_at": "2025-11-20T10:30:00Z"
    }
  ]
}
```

## Troubleshooting

### Coffee Items Not Loading

**Problem:** "Unable to load menu" error appears

**Solutions:**
1. Verify Django backend is running on `http://localhost:8000`
2. Test the API directly: Open `http://localhost:8000/api/menu/` in browser
3. Check browser console for CORS errors
4. Ensure CORS is properly configured in Django settings

### Images Not Displaying

**Problem:** Coffee images show placeholder

**Solutions:**
1. Check that `MEDIA_URL` is configured in Django
2. Verify images exist in the backend media folder
3. Check image URLs in API response (should be full URLs)
4. Look for 404 errors in browser Network tab

### Language Not Switching

**Problem:** Clicking EN/RU buttons doesn't change language

**Solutions:**
1. Check browser console for JavaScript errors
2. Verify `language.js` is loaded before `app.js`
3. Clear browser cache and localStorage
4. Ensure API returns both `name_en`/`name_ru` fields

### CORS Errors

**Problem:** Console shows "CORS policy blocked" errors

**Solutions:**
1. Verify Django has `django-cors-headers` installed
2. Check `CORS_ALLOWED_ORIGINS` in Django settings includes your frontend URL
3. For localhost testing, add `http://localhost:8080` to allowed origins

## Development

### Code Structure

**api.js** - API Service Layer
- `CoffeeAPI.getAllCoffees()` - Fetch available items
- `CoffeeAPI.getAllPages()` - Fetch all pages
- Error handling and HTTP status checks

**language.js** - Language Management
- `LanguageManager.switchLanguage()` - Change language
- `LanguageManager.getLocalizedField()` - Get translated field
- localStorage persistence

**app.js** - Main Application
- `CoffeeShopApp` class orchestrates everything
- Renders coffee grid
- Handles loading/error states
- Category filtering logic
- Language switcher integration

### Adding New Features

To add features like search or advanced filters:

1. Add UI elements to `index.html`
2. Add styles to `css/styles.css`
3. Add logic to `js/app.js`
4. Update translations in `js/language.js` if needed

**Note:** Category filtering is already implemented!

## Performance Optimization

The app includes several optimizations:

- **Lazy Loading** - Images load as they come into viewport
- **CSS Grid** - Efficient responsive layouts
- **Minimal JavaScript** - No heavy frameworks
- **LocalStorage Caching** - Language preference saved
- **Efficient API Calls** - Single request for all data

## Deployment

### Production Deployment

1. Update API base URL in `js/api.js`
2. Upload all files to your static hosting service:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3
   - Any static file host

3. Ensure backend CORS allows your production domain

### Example Netlify Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd coffee_shop_frontend_task
netlify deploy --prod
```

## License

This project is open source and available for educational purposes.

## Support

For issues related to:

- **Frontend** - Check browser console for errors
- **Backend API** - Verify Django server is running
- **CORS** - Check Django CORS configuration

## Future Enhancements

Potential features that could be added:

- Search functionality
- Sort by price/name
- Coffee detail modal
- Dark mode
- Print-friendly view
- Share buttons
- Favorites (localStorage)
- Multi-select category filtering

---

**Developed with:** Vanilla JavaScript, HTML5, CSS3
**API:** Django REST Framework
**Version:** 1.0.0
**Last Updated:** 2025-11-21
