# Import Standards & Best Practices

## Overview
This project uses **barrel exports** (index files) to organize and simplify imports across the application.

## Barrel Export Files

### 1. MUI Components (`src/components/mui.js`)
Centralized exports for all Material-UI components.

**Usage:**
```javascript
// ❌ OLD WAY - Multiple individual imports
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Paper from "@mui/material/Paper";

// ✅ NEW WAY - Single grouped import
import { Button, Typography, TextField, Paper } from "../../components/mui";
```

**Available Components:**
- **Core:** Box, Button, Chip, Divider, Paper, Stack, Typography
- **Forms:** Checkbox, FormControl, FormControlLabel, InputAdornment, InputLabel, MenuItem, Select, TextField, ToggleButton, ToggleButtonGroup
- **Layout:** Collapse, Grid
- **Tables:** Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow

---

### 2. MUI Icons (`src/components/icons.js`)
Centralized exports for all Material-UI icons.

**Usage:**
```javascript
// ❌ OLD WAY - Multiple individual imports
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import GetAppRoundedIcon from "@mui/icons-material/GetAppRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

// ✅ NEW WAY - Single grouped import
import { DashboardRoundedIcon, GetAppRoundedIcon, AddRoundedIcon } from "../../components/icons";
```

**Available Icons:**
- **Actions:** AddRoundedIcon, GetAppRoundedIcon, RestartAltRoundedIcon, FilterAltRoundedIcon, SearchRoundedIcon
- **Navigation:** DashboardRoundedIcon, ApartmentRoundedIcon, ExpandMoreRoundedIcon, ExpandLessRoundedIcon
- **Views:** ViewWeekRoundedIcon, ViewHeadlineRoundedIcon
- **Status:** StarRoundedIcon
- **Auth:** AccountCircleRoundedIcon, LockRoundedIcon

---

## Import Order Convention

Follow this order for cleaner, more readable imports:

```javascript
// 1. React
import * as React from "react";

// 2. Third-party libraries (MUI components)
import { Button, Typography, Paper } from "../../components/mui";

// 3. Third-party libraries (MUI icons)
import { DashboardRoundedIcon, GetAppRoundedIcon } from "../../components/icons";

// 4. Internal components
import PageLayout from "../../components/shared/PageLayout";
import PageHeader from "../../components/shared/PageHeader";

// 5. Styles
import "../../styles/pages/dashboard.css";

// 6. Assets
import logoStaystrack from "../../images/logo-staystrack.svg";
```

---

## Benefits

✅ **Cleaner Code** - Fewer import lines  
✅ **Better Organization** - Related imports grouped together  
✅ **Easier Maintenance** - Update one file instead of many  
✅ **Faster Development** - Auto-complete works better  
✅ **Smaller Bundles** - Tree-shaking still works with named exports  
✅ **Consistency** - Everyone imports the same way  

---

## Adding New Components

### To add a new MUI component:

1. Open `src/components/mui.js`
2. Add the export:
```javascript
export { default as NewComponent } from "@mui/material/NewComponent";
```

### To add a new MUI icon:

1. Open `src/components/icons.js`
2. Add the export:
```javascript
export { default as NewIconName } from "@mui/icons-material/NewIconName";
```

---

## Migration Checklist

When creating a new file or updating an existing one:

- [ ] Replace individual `@mui/material/*` imports with barrel import from `../../components/mui`
- [ ] Replace individual `@mui/icons-material/*` imports with barrel import from `../../components/icons`
- [ ] Follow the import order convention
- [ ] Use destructured imports: `import { Button, Paper } from "..."`
- [ ] Group related imports on the same line when appropriate

---

## Examples

### Login Page
```javascript
import * as React from "react";
import { Paper, Typography, TextField, Button, InputAdornment } from "../../components/mui";
import { AccountCircleRoundedIcon, LockRoundedIcon } from "../../components/icons";
import "../../styles/pages/login.css";
```

### Dashboard Page
```javascript
import * as React from "react";
import { Button, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "../../components/mui";
import { DashboardRoundedIcon, StarRoundedIcon, GetAppRoundedIcon } from "../../components/icons";
import PageLayout from "../../components/shared/PageLayout";
import PageHeader from "../../components/shared/PageHeader";
import "../../styles/pages/dashboard.css";
```

### Condo Units Page
```javascript
import * as React from "react";
import {
  Typography, Button, Chip, TextField, InputAdornment,
  FormControl, InputLabel, Select, MenuItem,
  Table, TableBody, TableCell, TableHead, TableRow, TableContainer,
  Paper, Stack
} from "../../components/mui";
import {
  SearchRoundedIcon, FilterAltRoundedIcon, GetAppRoundedIcon,
  AddRoundedIcon, ApartmentRoundedIcon
} from "../../components/icons";
import PageLayout from "../../components/shared/PageLayout";
import "../../styles/pages/condoUnits.css";
```

---

## Notes

- **Tree-shaking:** Modern bundlers (Webpack, Vite) will still tree-shake unused exports
- **Performance:** No performance impact - imports are resolved at build time
- **TypeScript:** Full TypeScript support maintained through re-exports
- **IDE Support:** Auto-complete and IntelliSense work perfectly

---

**Last Updated:** November 18, 2025
