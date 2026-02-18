# Couples Chat - Design System Quick Reference

## 🎨 Color Palette

### Primary Colors
```css
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--primary-dark: #5a67d8;
--primary-light: #7c3aed;
--accent-pink: #ec4899;
--accent-purple: #8b5cf6;
```

### WhatsApp-Inspired
```css
--whatsapp-green: #25D366;
--whatsapp-teal: #128C7E;
--whatsapp-light-green: #dcf8c6;
--whatsapp-dark-teal: #075e54;
```

### Neutral Colors
```css
--bg-primary: #f0f2f5;
--bg-secondary: #ffffff;
--bg-chat: #e5ddd5;
--text-primary: #111827;
--text-secondary: #6b7280;
--text-tertiary: #9ca3af;
--border-color: #e5e7eb;
```

---

## 📏 Spacing System

```css
--spacing-xs: 0.25rem;  /* 4px */
--spacing-sm: 0.5rem;   /* 8px */
--spacing-md: 1rem;     /* 16px */
--spacing-lg: 1.5rem;   /* 24px */
--spacing-xl: 2rem;     /* 32px */
```

---

## 🔲 Border Radius

```css
--radius-sm: 0.375rem;  /* 6px */
--radius-md: 0.5rem;    /* 8px */
--radius-lg: 0.75rem;   /* 12px */
--radius-xl: 1rem;      /* 16px */
--radius-full: 9999px;  /* Fully rounded */
```

---

## 🌑 Shadows

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

---

## ⚡ Transitions

```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-base: 200ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1);
```

---

## 🎭 Glassmorphism

```css
--glass-bg: rgba(255, 255, 255, 0.7);
--glass-border: rgba(255, 255, 255, 0.18);
--glass-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);

/* Usage */
.glass-effect {
  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
}
```

---

## 📝 Typography

### Font Family
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
```

### Font Weights
- **Light**: 300
- **Regular**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700
- **Extrabold**: 800

### Font Sizes
- **xs**: 0.75rem (12px)
- **sm**: 0.875rem (14px)
- **base**: 1rem (16px)
- **lg**: 1.125rem (18px)
- **xl**: 1.25rem (20px)
- **2xl**: 1.5rem (24px)
- **3xl**: 1.875rem (30px)

---

## 🎯 Component Patterns

### Button - Primary
```css
background: linear-gradient(135deg, var(--whatsapp-teal) 0%, var(--whatsapp-dark-teal) 100%);
color: white;
border-radius: var(--radius-lg);
padding: 16px 24px;
font-weight: 600;
transition: all var(--transition-base);
box-shadow: 0 4px 12px rgba(18, 140, 126, 0.3);
```

### Button - Gradient
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
/* or */
background: linear-gradient(to-r, from-purple-600 to-pink-600);
```

### Input Field
```css
border: 2px solid var(--border-color);
border-radius: var(--radius-lg);
padding: 14px 16px;
font-size: 15px;
transition: all var(--transition-base);

/* Focus State */
border-color: var(--whatsapp-teal);
box-shadow: 0 0 0 4px rgba(18, 140, 126, 0.1);
```

### Message Bubble - Own
```css
background: linear-gradient(135deg, #dcf8c6 0%, #d4f4dd 100%);
border-top-right-radius: 4px;
border: 1px solid rgba(37, 211, 102, 0.1);
```

### Message Bubble - Partner
```css
background: white;
border-top-left-radius: 4px;
border: 1px solid rgba(0, 0, 0, 0.05);
```

### Modal Overlay
```css
backdrop-filter: blur(8px);
-webkit-backdrop-filter: blur(8px);
background: rgba(0, 0, 0, 0.5);
animation: fadeIn var(--transition-base);
```

---

## 🎬 Animations

### Message Slide In
```css
@keyframes messageSlideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Pulse (Online Status)
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

### Fade In
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### Slide Up
```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

## ♿ Accessibility Guidelines

### Touch Targets
- **Minimum Size**: 44x44px
- **Recommended**: 48x48px for primary actions

### Color Contrast
- **Normal Text**: 4.5:1 minimum
- **Large Text**: 3:1 minimum
- **UI Components**: 3:1 minimum

### Focus States
```css
.focus-visible:focus {
  outline: 2px solid var(--whatsapp-teal);
  outline-offset: 2px;
}
```

### ARIA Labels
```html
<button aria-label="Close modal">
  <svg>...</svg>
</button>
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile First - Default */
/* 320px - 767px */

/* Tablet */
@media (min-width: 768px) {
  .mobile-container {
    border-radius: var(--radius-xl);
    margin-top: 2vh;
    height: 96vh;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  /* Enhanced spacing, larger fonts */
}
```

---

## 🎨 Gradient Recipes

### Romantic Purple-Pink
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### WhatsApp Teal
```css
background: linear-gradient(135deg, var(--whatsapp-teal) 0%, var(--whatsapp-dark-teal) 100%);
```

### Success Green
```css
background: linear-gradient(135deg, var(--whatsapp-green) 0%, #20c05c 100%);
```

### Message Bubble
```css
background: linear-gradient(135deg, #dcf8c6 0%, #d4f4dd 100%);
```

---

## 🔧 Utility Classes

### Gradient Text
```css
.gradient-text {
  background: var(--primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### Glass Effect
```css
.glass-effect {
  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
}
```

---

## 🎯 Best Practices

### Do's ✅
- Use CSS variables for consistency
- Apply transitions to interactive elements
- Ensure 44x44px minimum touch targets
- Add hover states to all clickable elements
- Use semantic HTML
- Include ARIA labels for icon buttons
- Test on real mobile devices
- Respect `prefers-reduced-motion`

### Don'ts ❌
- Don't use fixed pixel values (use rem/em)
- Don't forget focus states
- Don't use color alone to convey information
- Don't animate layout properties (use transform)
- Don't forget loading states
- Don't skip error states
- Don't ignore accessibility

---

## 🚀 Quick Start

### Adding a New Button
```tsx
<button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105">
  Click Me
</button>
```

### Adding a New Input
```tsx
<div>
  <label className="block text-gray-700 text-sm font-semibold mb-2">
    <div className="flex items-center gap-2">
      <svg className="w-4 h-4 text-purple-600">...</svg>
      Label Text
    </div>
  </label>
  <input
    type="text"
    className="form-input"
    placeholder="Enter text..."
  />
  <p className="text-xs text-gray-500 mt-1">Helper text</p>
</div>
```

### Adding a New Modal
```tsx
{showModal && (
  <div className="modal-overlay fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
    <div className="modal-content bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
        <h3 className="text-xl font-bold text-white">Modal Title</h3>
      </div>
      {/* Body */}
      <div className="p-6">
        Content here
      </div>
    </div>
  </div>
)}
```

---

**Last Updated**: February 16, 2026
**Version**: 1.0.0
