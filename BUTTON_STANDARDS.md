# Button Standards

## Overview
All buttons across the application use **global styles only**. No custom button classes should be added in page or component CSS files.

---

## Button Variants

### Primary Button (Contained)
**Usage:** Main actions, CTAs, important operations

```jsx
<Button variant="contained" startIcon={<AddRoundedIcon />}>
  Add condo unit
</Button>
```

**Styling (Global):**
- Background: `var(--color-brand-primary)` (#6f3d81)
- Color: White
- Border radius: `999px` (pill shape)
- Padding: `12px 24px`
- Shadow: `0 14px 30px rgba(55, 28, 61, 0.16)`
- Text transform: None
- Font weight: Semibold

---

### Outlined Button
**Usage:** Secondary actions, filters, exports

```jsx
<Button variant="outlined" startIcon={<GetAppRoundedIcon />}>
  Export
</Button>
```

**Styling (Global):**
- Border: `1px solid rgba(55, 28, 61, 0.16)`
- Color: `var(--color-brand-primary)` (#6f3d81)
- Background: Transparent
- Border radius: `999px` (pill shape)
- Padding: `10px 18px`
- Text transform: None
- Font weight: Semibold

---

### Text Button
**Usage:** Tertiary actions, toggles, less emphasis

```jsx
<Button variant="text" endIcon={<ExpandMoreRoundedIcon />}>
  Toggle columns
</Button>
```

**Styling:** Uses MUI defaults with global overrides

---

## ❌ Don't Do This

```jsx
// ❌ Don't add custom classes
<Button variant="contained" className="my-custom-button">
  Click me
</Button>
```

```css
/* ❌ Don't create custom button styles in page/component CSS */
.my-custom-button {
  padding: 12px 24px !important;
  border-radius: 999px !important;
}
```

---

## ✅ Do This

```jsx
// ✅ Use variant only, no custom classes
<Button variant="contained" startIcon={<AddRoundedIcon />}>
  Add item
</Button>

<Button variant="outlined" startIcon={<GetAppRoundedIcon />}>
  Export
</Button>
```

---

## Global Button Styles Location

All button styles are defined in:
```
src/styles/base/global.css
```

**Sections:**
- Primary Button Styles (`.MuiButton-containedPrimary`)
- Outlined Button Styles (`.MuiButton-outlined`)
- Text Button Styles (`.MuiButton-text`)

---

## Consistency Benefits

✅ **Uniform appearance** - All buttons look the same across pages  
✅ **Easy maintenance** - Change once, applies everywhere  
✅ **No duplication** - Single source of truth  
✅ **Predictable** - Developers know what to expect  
✅ **Accessible** - Consistent sizing and spacing  

---

## Examples Across Application

### Dashboard
```jsx
// Export buttons in DataTableCard
<Button variant="contained" startIcon={<GetAppRoundedIcon />}>
  Export
</Button>
```

### Condo Units
```jsx
// Header actions
<Button variant="outlined" startIcon={<GetAppRoundedIcon />}>
  Export
</Button>
<Button variant="outlined" startIcon={<RestartAltRoundedIcon />}>
  Reset filters
</Button>
<Button variant="contained" startIcon={<AddRoundedIcon />}>
  Add condo unit
</Button>
```

### Login
```jsx
// Submit button
<Button variant="contained" type="submit" fullWidth>
  Sign in
</Button>
```

---

## Migration Checklist

When refactoring existing buttons:

- [ ] Remove custom `className` props from Button components
- [ ] Remove custom button CSS from page/component stylesheets
- [ ] Verify button uses correct `variant` prop
- [ ] Test visual consistency across pages
- [ ] Update documentation if needed

---

## When to Modify

**Only modify global button styles if:**
1. Design system changes require it
2. Accessibility improvements needed
3. Brand guidelines updated

**Process:**
1. Update `src/styles/base/global.css`
2. Test across all pages
3. Document changes
4. Notify team

---

**Last Updated:** November 18, 2025  
**Status:** ✅ Enforced across all pages
