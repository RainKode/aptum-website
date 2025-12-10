# Button System - Quick Start Guide

## 🎯 The Smart Way to Use Buttons

All button styling is **100% global** via `css/style.css`. You never need to add custom CSS for buttons!

## 📁 Where to Find Button Templates

**File:** `components/button-templates.html`

This file contains 3 ready-to-use button templates. Just copy and paste!

## 🚀 How to Add a Button (3 Steps)

### Step 1: Choose Your Template

Open `components/button-templates.html` and copy:
- **Template 1** - Red button (for light backgrounds)
- **Template 2** - White button (for dark backgrounds)
- **Template 3** - Form submit button

### Step 2: Paste & Customize

Paste into your HTML and change only 2 things:
```html
<a href="YOUR-LINK-HERE" class="animated-button">
    <!-- SVGs stay the same -->
    <span class="text">YOUR TEXT HERE</span>
    <!-- SVGs stay the same -->
</a>
```

### Step 3: Choose Color Variant

- Light background (white/beige) → `class="animated-button"`
- Dark background (red/dark) → `class="animated-button btn-light"`

**That's it!** All animations work automatically.

## 🎨 What You Get Automatically

✅ Animated arrows on hover  
✅ Expanding circle background  
✅ Smooth text slide  
✅ Proper colors for any background  
✅ Active/pressed states  
✅ Mobile responsive  

## ❌ What NOT to Do

- ❌ Don't add inline styles to buttons
- ❌ Don't create custom button CSS
- ❌ Don't modify the SVG code
- ❌ Don't forget the `.btn-light` class on dark backgrounds

## 📋 Common Button Texts

- Get In Touch
- Contact Us
- Learn More
- Request Quote
- Send Inquiry
- Explore Solutions
- View Services
- Download Catalog

## 🔍 Examples in the Codebase

See live examples:
- `index.html` line 41 (hero button - dark background)
- `index.html` line 130 (CTA button - light background)
- `contact.html` line 79 (form button)

## 🆘 Troubleshooting

**Button looks wrong?**
1. Check background color of the section
2. Use `btn-light` for dark backgrounds
3. Use no modifier for light backgrounds

**Animation not working?**
- Make sure GSAP script is loaded
- Check browser console for errors
- Ensure all SVG code is included

## 💡 Pro Tip

Copy the button template once, then use VS Code's "Find and Replace" to change text across multiple buttons at once!
