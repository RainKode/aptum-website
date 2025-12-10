# Aptum Global Website

A professional, multi-page HTML website for Aptum Global - a UK-registered buying house connecting global retailers with ethical garment manufacturing in Bangladesh.

## 🌟 Features

- **Multi-page Structure**: Home, About Us, Services, and Contact pages
- **Modern Animations**: GSAP-powered smooth transitions and scroll effects
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile
- **Interactive Elements**: Hover effects, parallax scrolling, animated statistics
- **Professional Design**: Crimson red & beige color scheme with clean typography
- **SEO Optimized**: Proper meta tags, semantic HTML, and structured content

## 📁 Project Structure

```
Aptum/
├── index.html              # Landing page with hero, stats, and company intro
├── about.html              # Company story, timeline, mission, values
├── services.html           # End-to-end services, material sourcing, QA
├── contact.html            # Contact form with validation and map
├── css/
│   ├── style.css          # Main stylesheet with shared components
│   ├── about.css          # About page specific styles
│   ├── services.css       # Services page specific styles
│   └── contact.css        # Contact page specific styles
├── js/
│   ├── main.js            # Main JavaScript with GSAP animations
│   └── contact.js         # Contact form handling and validation
└── assets/
    └── images/            # Image directory (add your photos here)
        └── README.txt     # Image requirements guide
```

## 🚀 Getting Started

### Option 1: Direct File Opening
1. Simply open `index.html` in any modern web browser
2. Navigate between pages using the menu

### Option 2: Local Server (Recommended)
For the best experience, use a local server:

**Using Python:**
```powershell
python -m http.server 8000
```

**Using Node.js (http-server):**
```powershell
npm install -g http-server
http-server
```

**Using VS Code Live Server:**
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

Then visit: `http://localhost:8000` (or the port shown)

## 🎨 Design System

### Color Palette
- **Primary Merlot**: `#862d2d` – Core brand color for CTAs and highlights
- **Midnight Ink**: `#040316` – Deep text/contrast tone
- **Soft Canvas**: `#fbfbfe` – Page background/base surfaces
- **Accent Mist**: `#b1b1b9` – Subtle dividers, outlines, and muted UI
- **Bright White**: `#FFFFFF` – High-contrast elements (icons, overlays)

### Typography
- **Font**: Zain (Google Fonts) – 400 for body copy, 700 for headings
- **Type Scale**: Golden Ratio (1.618)
  - `h1` 2.25rem (36px)
  - `h2` ≈ 1.39rem
  - `h3` ≈ 0.86rem (clamped to ≥1rem in CSS for readability)
  - `h4` ≈ 0.53rem (clamped to ≥0.9rem)
  - `h5` ≈ 0.33rem (clamped to ≥0.8rem)
  - `small` ≈ 0.62rem

## 📸 Adding Images

Place your images in `assets/images/` with these filenames:

### Required Images:
1. **hero-bg.jpg** (1920x1080) - Factory/production background for home hero
2. **uk-bangladesh-map.jpg** (800x600) - UK-Bangladesh connection visual
3. **about-header.jpg** (1920x600) - Professional header for About page
4. **company-story.jpg** (700x500) - Company/team photo
5. **material-sourcing.jpg** (700x500) - Fabric/materials imagery

**Note**: The site works without images using gradient backgrounds as fallbacks.

## ✨ Key Features by Page

### Home Page (index.html)
- Hero section with tagline and CTA
- Animated statistics (#2 global scale, 100+ green factories, 0% duty)
- Aptum Difference section with UK office highlight
- Mission and Core Focus areas
- Smooth scroll animations

### About Us (about.html)
- Company story and heritage
- Interactive timeline (2005-2025)
- Mission & Vision cards
- Core values grid
- Certifications showcase (BSCI, WRAP, LEED, OEKO-TEX, GOTS, ISO 9001)

### Services (services.html)
- 4 main service cards with hover effects:
  - Design & Sampling
  - Vendor & Compliance
  - Production Monitoring
  - Logistics & Export
- Strategic Material Sourcing section
- Three-Point Quality Assurance inspection
- Product expertise categories

### Contact (contact.html)
- Interactive contact form with validation
- UK headquarters information
- Business hours
- Google Maps integration
- Benefits highlight card

## 🔧 Customization

### Changing Colors
Edit `css/style.css` root variables:
```css
:root {
  --text: #040316;
  --background: #fbfbfe;
  --primary: #862d2d;
  --secondary: #040316;
  --accent: #b1b1b9;
}
```

### Modifying Content
- Edit HTML files directly for text content
- Update company information in all footer sections
- Change form fields in `contact.html`

### Adding Pages
1. Create new HTML file (e.g., `portfolio.html`)
2. Copy navigation and footer from existing pages
3. Add link to navigation in all pages
4. Create corresponding CSS file if needed

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## 📞 Contact Information

**UK Head Office:**
59 Union Street, Dunstable, Bedfordshire, UK

**Email:** contact@aptumglobal.com  
**Phone:** +44 20 7946 0888

## 📄 License

© 2025 Aptum Global. All rights reserved.

## 🛠️ Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Interactive functionality
- **GSAP 3.12.5**: Animation library
- **Google Fonts**: Zain typography

## 💡 Tips

1. **Form Submissions**: Currently logs to console. Connect to your backend API in `js/contact.js`
2. **SEO**: Update meta descriptions in each HTML file for your specific keywords
3. **Analytics**: Add Google Analytics or similar by inserting tracking code before `</head>`
4. **Performance**: Consider using WebP format for images (rename and update HTML references)

---

**Built for Aptum Global** - Bridging British Standards with Bangladeshi Craftsmanship
