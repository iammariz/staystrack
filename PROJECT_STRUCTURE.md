# Project Structure

## Directory Organization

```
src/
├── components/              # All reusable React components
│   ├── shared/             # Shared UI components used across pages
│   │   ├── PageHeader.js   # Reusable page header with icon, title, actions
│   │   ├── PageLayout.js   # Main layout wrapper (Sidebar + TopNav + content)
│   │   ├── DataTableCard.js # Reusable table card with pagination
│   │   ├── TablePagination.js # Custom pagination component
│   │   ├── Sidebar.js      # Left navigation sidebar
│   │   ├── TopNav.js       # Top navigation bar
│   │   └── menuItems.js    # Shared menu configuration
│   ├── mui.js              # Barrel export for MUI Material components
│   └── icons.js            # Barrel export for MUI Icons
│
├── views/                  # Page-level components (routes)
│   ├── dashboard/
│   │   ├── dashboard.js    # Dashboard page component
│   │   └── ...
│   ├── condo-units/
│   │   ├── condoUnits.js   # Condo units page component
│   │   └── ...
│   └── login/
│       ├── login.js        # Login page component
│       └── ...
│
├── styles/                 # CSS stylesheets
│   ├── base/               # Base/global styles
│   │   └── global.css      # Global resets, element defaults, common utilities
│   ├── components/         # Component-specific styles
│   │   ├── pageHeader.css
│   │   ├── dataTableCard.css
│   │   ├── tablePagination.css
│   │   ├── sidebar.css
│   │   └── topnav.css
│   ├── pages/              # Page-specific styles
│   │   ├── dashboard.css
│   │   ├── condoUnits.css
│   │   └── login.css
│   └── main.css            # CSS variables and imports
│
├── images/                 # Static assets (logos, icons, etc.)
│   └── logo-staystrack.svg
│
└── App.js                  # Main application component
```

---

## Folder Purposes

### `/components/`
Contains all **reusable React components** that can be used across multiple pages.

- **`/components/shared/`** - UI components like layouts, headers, tables, navigation
- **`/components/mui.js`** - Barrel export for Material-UI components (reduces import clutter)
- **`/components/icons.js`** - Barrel export for Material-UI icons

### `/views/`
Contains **page-level components** that represent routes/screens in the application.
Each page folder contains the main component and any page-specific sub-components.

### `/styles/`
Contains all CSS files organized by purpose:

- **`/styles/base/`** - Global styles (resets, element defaults, utilities)
  - `global.css` - Contains reusable classes like `.card`, MUI overrides, element defaults
- **`/styles/components/`** - Styles for reusable components
- **`/styles/pages/`** - Styles specific to individual pages
- **`/styles/main.css`** - CSS variables and style imports

### `/images/`
Static assets like logos, icons, illustrations, etc.

---

## Naming Conventions

### Components
- **PascalCase** for component files: `PageHeader.js`, `DataTableCard.js`
- **PascalCase** for component names: `function PageHeader() {}`

### Styles
- **camelCase** for CSS files: `pageHeader.css`, `dataTableCard.css`
- **kebab-case** for CSS class names: `.page-header`, `.data-table-card`

### Pages/Views
- **camelCase** for page files: `dashboard.js`, `condoUnits.js`
- **PascalCase** for component names: `function Dashboard() {}`

---

## Import Path Examples

### From a page (e.g., `/views/dashboard/dashboard.js`):

```javascript
// MUI components
import { Button, Typography } from "../../components/mui";

// MUI icons
import { DashboardRoundedIcon } from "../../components/icons";

// Shared components
import PageLayout from "../../components/shared/PageLayout";
import PageHeader from "../../components/shared/PageHeader";

// Page styles
import "../../styles/pages/dashboard.css";
```

### From a shared component (e.g., `/components/shared/PageHeader.js`):

```javascript
// MUI components
import { Typography, Stack } from "../mui";

// Component styles
import "../../styles/components/pageHeader.css";
```

---

## Component Hierarchy

```
App
└── Router
    ├── Login
    │   └── (standalone page)
    │
    └── PageLayout (wraps all authenticated pages)
        ├── Sidebar
        ├── TopNav
        └── Page Content
            ├── PageHeader
            └── Page-specific content
                └── DataTableCard (optional)
                    └── TablePagination
```

---

## Best Practices

1. **Keep pages thin** - Move reusable logic to shared components
2. **One component per file** - Easier to find and maintain
3. **Co-locate styles** - Component styles in `/styles/components/`, page styles in `/styles/pages/`
4. **Use barrel exports** - Import from `../mui` and `../icons` instead of individual MUI imports
5. **Consistent naming** - Follow the naming conventions above
6. **DRY principle** - Don't repeat yourself - extract common patterns into shared components

---

## Adding New Pages

1. Create folder in `/views/` (e.g., `/views/new-page/`)
2. Create main component file (e.g., `newPage.js`)
3. Create page styles in `/styles/pages/` (e.g., `newPage.css`)
4. Use `PageLayout` and `PageHeader` for consistency
5. Import from barrel exports (`../../components/mui`, `../../components/icons`)

---

## Adding New Shared Components

1. Create component in `/components/shared/` (e.g., `NewComponent.js`)
2. Create styles in `/styles/components/` (e.g., `newComponent.css`)
3. Use barrel exports for MUI imports
4. Export as default: `export default function NewComponent() {}`
5. Import in pages: `import NewComponent from "../../components/shared/NewComponent";`

---

**Last Updated:** November 18, 2025
