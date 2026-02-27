# Shop UI

A responsive e-commerce shop user interface built with pure HTML, CSS, and JavaScript. Features a modern design with a hero slider, product grid, and interactive components.

## Features

✨ **Hero Slider** - Auto-rotating image carousel with manual controls
🎯 **Responsive Grid** - Product showcase with responsive layout
📱 **Mobile Friendly** - Fully responsive design for all devices
🎨 **Modern UI** - Clean and professional styling
⚡ **Interactive** - Smooth animations and transitions
🔝 **Scroll to Top** - Floating button for easy navigation

## Project Structure

```
shop-ui/
├── index.html       # Main HTML file with page structure
├── style.css        # CSS styling with responsive breakpoints
├── script.js        # JavaScript for interactivity
└── README.md        # Project documentation
```

## Files Overview

### index.html
The main HTML file containing:
- Navigation bar with search functionality
- Hero slider section with promotional content
- Shop by category section
- Products grid display
- Features section
- Footer with newsletter signup
- Scroll to top button

### style.css
Comprehensive styling including:
- Reset and base styles
- Flexbox and Grid layouts
- Navigation bar styling
- Hero slider animations
- Product card designs
- Responsive breakpoints (900px, 520px)
- Mobile-first approach

### script.js
JavaScript functionality for:
- Auto-rotating hero slider (5-second interval)
- Slider button controls (next/previous)
- Pause on hover functionality
- Smooth scroll to top button
- Window scroll event handling

## Getting Started

### Installation
1. Clone the repository
```bash
git clone https://github.com/rishu009i/shop-ui.git
```

2. Navigate to the project directory
```bash
cd shop-ui
```

3. Open `index.html` in your web browser

### Usage
Simply open the `index.html` file in any modern web browser. The page is fully functional with no additional dependencies required.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features Breakdown

### Hero Slider
- Automatic rotation every 5 seconds
- Manual controls with previous/next buttons
- Pause on hover for better UX
- Smooth fade and zoom transitions
- Background images from Unsplash

### Product Grid
- 4-column layout on desktop
- 2-column on tablets (max-width: 900px)
- Single column on mobile (max-width: 520px)
- Product cards with images, names, and prices

### Responsive Design
The layout adapts seamlessly across different screen sizes:
- **Desktop**: Full 4-column product grid
- **Tablet**: 2-column layout
- **Mobile**: Single column layout

## Customization

### Changing Colors
Edit the color variables in `style.css`:
- Primary color: `#ff6b6b` (red)
- Text color: `#222`
- Background: `#f7f7f7`

### Modifying Slider Speed
In `script.js`, change the interval (currently 5000ms):
```javascript
timer = setInterval(next, 5000); // Change 5000 to desired milliseconds
```

### Adding More Slides
Add new `.slide` elements in the `.slides` container:
```html
<div class="slide" style="background-image: url('your-image-url')">
  <div class="slide-content">
    <h1>Your Title</h1>
    <p>Your description</p>
    <a class="btn" href="#">Learn More</a>
  </div>
</div>
```

## Performance

- Lightweight (no external frameworks)
- Fast loading times
- Optimized CSS with minimal overhead
- Vanilla JavaScript (no jQuery or other libraries)

## License

Open source - feel free to use, modify, and distribute

## Author

Created as a demonstration e-commerce UI template for MERN stack learning and portfolio building.

## Future Enhancements

- Shopping cart functionality
- Product filtering and search
- User authentication
- Backend integration
- Payment gateway integration
- Product detail pages

---

**Happy coding!** 🚀
