# 🚀 NASA Design Quick Reference Card

## Colors (Copy & Paste Ready)

### CSS Variables
```css
/* NASA Official Colors */
--nasa-blue: #0B3D91;         /* Primary brand color */
--nasa-red: #FC3D21;          /* Accent color */
--nasa-light-blue: #4B9FD5;   /* Secondary accent */
--nasa-dark-blue: #093375;    /* Hover states */
--nasa-gold: #FFD700;         /* Highlights */
```

### Quick Copy Hex Codes
```
NASA Blue:       #0B3D91
NASA Red:        #FC3D21
NASA Light Blue: #4B9FD5
NASA Dark Blue:  #093375
NASA Gold:       #FFD700
Space Black:     #000000
Pure White:      #FFFFFF
```

## Typography (Copy & Paste Ready)

### Font Import (HTML <head>)
```html
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap" rel="stylesheet">
```

### Font Family (CSS)
```css
font-family: 'Roboto', 'Helvetica Neue', Helvetica, Arial, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Font Weights
```css
font-weight: 400;  /* Regular - body text */
font-weight: 500;  /* Medium - subheadings */
font-weight: 700;  /* Bold - headings */
font-weight: 900;  /* Black - hero titles */
```

## Common Components

### Primary Button
```css
.button-primary {
    background: var(--nasa-blue);
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
}

.button-primary:hover {
    background: var(--nasa-dark-blue);
}
```

### Badge
```css
.badge {
    background: var(--nasa-red);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 1rem;
    font-size: 0.9rem;
}
```

### Gradient Text
```css
.gradient-text {
    background: linear-gradient(to right, var(--nasa-blue), var(--nasa-light-blue), var(--nasa-red));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
```

## Color Combinations That Work

✅ **High Contrast:**
- NASA Blue (#0B3D91) + White text
- Black background + NASA Blue accent
- White background + NASA Blue text

✅ **Accents:**
- NASA Red for highlights
- NASA Gold for special elements
- NASA Light Blue for subtle accents

❌ **Avoid:**
- NASA Red on white (low contrast)
- Dark colors on dark backgrounds
- Light colors on light backgrounds

## When to Use Each Color

🔵 **NASA Blue** - Buttons, navigation, headers, primary actions  
🔴 **NASA Red** - Call-to-action, badges, Mars sections, highlights  
💙 **NASA Light Blue** - Gradients, icons, secondary elements  
⚫ **NASA Dark Blue** - Hover states only  
🏆 **NASA Gold** - Special achievements, awards, dates  
⚫ **Black** - Main background (space theme)  
⚪ **White** - Text, clean elements

## File Locations

📄 **Main CSS:** `style.css` (lines 1-40 for variables)  
📄 **HTML:** `index.html` (line 12 for fonts)  
📚 **Full Guide:** `NASA_DESIGN_GUIDELINES.md`  
🎨 **Visual Reference:** `nasa-color-reference.html`  
📝 **Summary:** `NASA_DESIGN_SUMMARY.md`

---

**Pro Tip:** Always use CSS variables instead of hardcoding hex values!

```css
/* ✅ GOOD */
background: var(--nasa-blue);

/* ❌ BAD */
background: #0B3D91;
```
