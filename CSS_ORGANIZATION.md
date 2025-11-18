# CSS Organization Guide

## File Structure

```
src/styles/
├── base/
│   └── global.css          # Global styles, resets, utilities
├── components/
│   ├── pageHeader.css      # PageHeader component styles
│   ├── dataTableCard.css   # DataTableCard component styles
│   ├── tablePagination.css # TablePagination component styles
│   ├── sidebar.css         # Sidebar component styles
│   └── topnav.css          # TopNav component styles
├── pages/
│   ├── dashboard.css       # Dashboard page-specific styles
│   ├── condoUnits.css      # Condo Units page-specific styles
│   └── login.css           # Login page-specific styles
└── main.css                # CSS variables + imports all other files
```

---

## What Goes Where?

### `base/global.css` - Global Styles
**Purpose:** Styles that apply across the entire application

**Contains:**
- CSS resets (`* { box-sizing: border-box; }`)
- Element defaults (`body`, `main`, `a`, `button`)
- MUI component overrides (`.MuiButton-containedPrimary`)
- **Reusable utility classes** (`.card`, `.container`, etc.)

**Example:**
```css
/* Global element defaults */
main {
  overflow-x: hidden;
  min-width: 0;
}

/* Reusable utility classes */
.card {
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.98);
  border: 1px solid rgba(55, 28, 61, 0.08);
  box-shadow: 0 18px 32px rgba(31, 14, 40, 0.08);
  overflow: hidden;
}

.page-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 52px;
  width: 100%;
  min-width: 0;
  overflow-x: hidden;
}
```

---

### `components/*.css` - Component Styles
**Purpose:** Styles specific to a reusable component

**Contains:**
- Component-specific classes (`.page-header`, `.data-table-card`)
- Component variants and modifiers
- Component responsive styles

**Example:**
```css
/* dataTableCard.css */
.data-table-card {
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.98);
  border: 1px solid rgba(55, 28, 61, 0.08);
  box-shadow: 0 18px 32px rgba(31, 14, 40, 0.08);
  padding-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.data-table-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```

---

### `pages/*.css` - Page Styles
**Purpose:** Styles unique to a specific page

**Contains:**
- Page layout styles (`.dashboard-page`, `.condo-units-page`)
- Page-specific component variations
- Page-specific responsive styles

**Example:**
```css
/* dashboard.css */
.dashboard-page {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 40px 52px;
}

.dashboard-table-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(440px, 1fr));
  gap: 24px;
}
```

---

### `main.css` - Entry Point
**Purpose:** Define CSS variables and import all other stylesheets

**Contains:**
- CSS custom properties (`:root { --color-brand-primary: ... }`)
- `@import` statements for all other CSS files

**Example:**
```css
:root {
  --color-brand-primary: #613c6e;
  --color-surface: #ffffff;
  --font-family-base: "Roboto", sans-serif;
}

@import "./base/global.css";
@import "./components/pageHeader.css";
@import "./components/dataTableCard.css";
/* ... more imports */
```

---

## Decision Tree: Where Should This Style Go?

```
Is it used across multiple pages?
├─ YES → Is it a reusable pattern?
│        ├─ YES → global.css (as utility class)
│        └─ NO → Is it tied to a component?
│                 ├─ YES → components/*.css
│                 └─ NO → Reconsider if it should be a component
└─ NO → pages/*.css
```

---

## Examples

### ✅ Good: Reusable Card Class in `global.css`
```css
/* global.css */
.card {
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.98);
  border: 1px solid rgba(55, 28, 61, 0.08);
  box-shadow: 0 18px 32px rgba(31, 14, 40, 0.08);
}
```

### ❌ Bad: Page-specific class names in global styles
```css
/* ❌ DON'T DO THIS in global.css */
.dashboard-table-card,
.condo-units-table-card {
  border-radius: 22px;
  /* ... */
}
```

### ✅ Good: Component-specific styles
```css
/* components/dataTableCard.css */
.data-table-card {
  /* Component base styles */
}

.data-table-card-header {
  /* Component part styles */
}
```

### ✅ Good: Page-specific layout
```css
/* pages/dashboard.css */
.dashboard-page {
  padding: 40px 52px;
}

.dashboard-table-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(440px, 1fr));
}
```

---

## Naming Conventions

### Global Utilities
- **Simple, generic names:** `.card`, `.container`, `.btn-primary`
- **No page/component prefixes**

### Component Styles
- **Component prefix:** `.page-header`, `.data-table-card`, `.sidebar`
- **BEM-like structure:** `.component-name__element--modifier`
- **Example:** `.page-header-heading-icon`, `.data-table-card-header`

### Page Styles
- **Page prefix:** `.dashboard-page`, `.condo-units-page`
- **Descriptive names:** `.dashboard-table-grid`, `.condo-units-filter-grid`

---

## Best Practices

1. **Avoid duplication** - If the same styles appear in multiple files, extract to `global.css`
2. **Component-first** - If styles are tied to a component, put them in `components/*.css`
3. **Page-specific only** - Only put truly unique styles in `pages/*.css`
4. **Use CSS variables** - Define colors, spacing, fonts in `main.css` `:root`
5. **Mobile-first** - Write base styles first, then add `@media` queries for larger screens
6. **Avoid !important** - Only use for MUI overrides when necessary

---

## Common Mistakes to Avoid

❌ **Creating separate "shared.css" files**
- Use `global.css` for truly global styles
- Use component CSS for component-specific shared styles

❌ **Duplicating card/button/form styles**
- Extract common patterns to utility classes in `global.css`

❌ **Page-specific class names in component CSS**
- Component CSS should be generic and reusable

❌ **Component styles in page CSS**
- If it's a reusable component, styles belong in `components/*.css`

---

## Migration Checklist

When refactoring existing CSS:

- [ ] Identify duplicate styles across files
- [ ] Extract common patterns to `global.css` as utilities
- [ ] Move component-specific styles to `components/*.css`
- [ ] Keep only page-unique styles in `pages/*.css`
- [ ] Update class names to be more generic if needed
- [ ] Remove unused CSS files
- [ ] Update `main.css` imports

---

**Last Updated:** November 18, 2025
