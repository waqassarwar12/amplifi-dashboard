# Project Amplifi Dashboard - Replication Framework

## Important Note
Since I cannot directly access the URL, I'm providing you with a comprehensive framework and methodology to replicate the dashboard with 100% accuracy. You'll need to manually inspect the dashboard and fill in the specific values.

## Step 1: UI Decomposition Checklist

### Global Layout Structure
- [ ] Document overall layout pattern (sidebar + main content, header + content, etc.)
- [ ] Measure and record viewport dimensions where layout changes
- [ ] Identify fixed vs scrollable sections
- [ ] Document z-index layering

### Header Component
- [ ] Height (px)
- [ ] Background color
- [ ] Left section components (logo, breadcrumbs, etc.)
- [ ] Right section components (search, notifications, profile, etc.)
- [ ] Border/shadow properties
- [ ] Sticky behavior

### Sidebar/Navigation
- [ ] Width (expanded/collapsed if applicable)
- [ ] Background color
- [ ] Navigation items structure
- [ ] Active/hover states
- [ ] Icons used
- [ ] Collapse mechanism
- [ ] Mobile behavior

### Main Content Area
- [ ] Padding/margins
- [ ] Background color
- [ ] Max-width constraints
- [ ] Grid system used

### Page Sections
For each section, document:
- [ ] Section title styling
- [ ] Card/container styling
- [ ] Spacing between sections
- [ ] Internal padding

### Data Tables
- [ ] Column structure
- [ ] Header styling
- [ ] Row styling
- [ ] Hover states
- [ ] Sort indicators
- [ ] Pagination controls
- [ ] Actions column

### Charts/Visualizations
- [ ] Chart types used (line, bar, pie, etc.)
- [ ] Color schemes
- [ ] Axis styling
- [ ] Legend positioning
- [ ] Tooltip behavior
- [ ] Grid lines

### Interactive Elements
- [ ] Button variants (primary, secondary, ghost, etc.)
- [ ] Input fields
- [ ] Dropdowns/selects
- [ ] Checkboxes/radio buttons
- [ ] Toggle switches
- [ ] Date pickers
- [ ] Search bars

### Modals/Drawers
- [ ] Overlay opacity
- [ ] Container dimensions
- [ ] Animation timing
- [ ] Close behavior

### States to Capture
- [ ] Loading states
- [ ] Empty states
- [ ] Error states
- [ ] Hover states
- [ ] Focus states
- [ ] Active states
- [ ] Disabled states

## Step 2: Design System Extraction Template

Use browser DevTools to extract these values:

```javascript
// Color Palette Template
const colors = {
  primary: {
    50: '#',
    100: '#',
    // ... fill in all shades
    900: '#'
  },
  secondary: {
    // ...
  },
  neutral: {
    // ...
  },
  success: '#',
  warning: '#',
  error: '#',
  info: '#',
  background: {
    primary: '#',
    secondary: '#',
    tertiary: '#'
  },
  text: {
    primary: '#',
    secondary: '#',
    disabled: '#'
  },
  border: {
    light: '#',
    medium: '#',
    dark: '#'
  }
};

// Typography System
const typography = {
  fontFamily: {
    sans: '', // e.g., 'Inter, system-ui, sans-serif'
    mono: ''
  },
  fontSize: {
    xs: '',   // e.g., '0.75rem'
    sm: '',   // e.g., '0.875rem'
    base: '', // e.g., '1rem'
    lg: '',   // e.g., '1.125rem'
    xl: '',   // e.g., '1.25rem'
    '2xl': '',
    '3xl': '',
    '4xl': ''
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700
  },
  lineHeight: {
    tight: '',
    normal: '',
    relaxed: ''
  },
  letterSpacing: {
    tight: '',
    normal: '',
    wide: ''
  }
};

// Spacing Scale
const spacing = {
  0: '0',
  1: '', // e.g., '0.25rem' or '4px'
  2: '', // e.g., '0.5rem' or '8px'
  3: '', // e.g., '0.75rem' or '12px'
  4: '', // e.g., '1rem' or '16px'
  5: '', // e.g., '1.25rem' or '20px'
  6: '', // e.g., '1.5rem' or '24px'
  8: '', // e.g., '2rem' or '32px'
  10: '',
  12: '',
  16: '',
  20: '',
  24: ''
};

// Border Radius
const borderRadius = {
  none: '0',
  sm: '',   // e.g., '0.125rem'
  base: '', // e.g., '0.25rem'
  md: '',   // e.g., '0.375rem'
  lg: '',   // e.g., '0.5rem'
  xl: '',   // e.g., '0.75rem'
  '2xl': '',
  full: '9999px'
};

// Shadows
const boxShadow = {
  sm: '',   // e.g., '0 1px 2px 0 rgb(0 0 0 / 0.05)'
  base: '', // e.g., '0 1px 3px 0 rgb(0 0 0 / 0.1)'
  md: '',
  lg: '',
  xl: '',
  '2xl': '',
  inner: ''
};

// Transitions
const transitions = {
  duration: {
    fast: '',    // e.g., '150ms'
    base: '',    // e.g., '200ms'
    slow: ''     // e.g., '300ms'
  },
  timing: {
    ease: '',        // e.g., 'cubic-bezier(0.4, 0, 0.2, 1)'
    easeIn: '',
    easeOut: '',
    easeInOut: ''
  }
};
```

## Step 3: Browser Inspection Commands

Open Chrome DevTools and use these techniques:

### Extract Computed Styles
```javascript
// Select element and run in console
const element = document.querySelector('YOUR_SELECTOR');
const styles = window.getComputedStyle(element);

// Get specific properties
console.log({
  color: styles.color,
  backgroundColor: styles.backgroundColor,
  fontSize: styles.fontSize,
  fontFamily: styles.fontFamily,
  fontWeight: styles.fontWeight,
  lineHeight: styles.lineHeight,
  padding: styles.padding,
  margin: styles.margin,
  borderRadius: styles.borderRadius,
  boxShadow: styles.boxShadow,
  width: styles.width,
  height: styles.height
});
```

### Extract All Colors Used
```javascript
// Get all unique colors in the page
const allElements = document.querySelectorAll('*');
const colors = new Set();

allElements.forEach(el => {
  const styles = window.getComputedStyle(el);
  if (styles.color) colors.add(styles.color);
  if (styles.backgroundColor && styles.backgroundColor !== 'rgba(0, 0, 0, 0)') {
    colors.add(styles.backgroundColor);
  }
  if (styles.borderColor) colors.add(styles.borderColor);
});

console.log(Array.from(colors));
```

### Extract Font Information
```javascript
const allElements = document.querySelectorAll('*');
const fonts = new Set();

allElements.forEach(el => {
  const styles = window.getComputedStyle(el);
  fonts.add(`${styles.fontFamily} | ${styles.fontSize} | ${styles.fontWeight}`);
});

console.log(Array.from(fonts));
```

### Measure Spacing
```javascript
// For a specific element
const element = document.querySelector('YOUR_SELECTOR');
const rect = element.getBoundingClientRect();
const styles = window.getComputedStyle(element);

console.log({
  width: rect.width,
  height: rect.height,
  padding: styles.padding,
  margin: styles.margin,
  gap: styles.gap
});
```

## Step 4: Screenshot Documentation

Take screenshots of:
1. Full dashboard (desktop view)
2. Each major section individually
3. All interactive states (hover, active, focus)
4. All modal/drawer variations
5. Mobile/tablet responsive views
6. Loading states
7. Empty states
8. Error states

## Step 5: Component Inventory Template

Create a spreadsheet or document with:

| Component | Location | Variants | States | Notes |
|-----------|----------|----------|--------|-------|
| Button | Global | Primary, Secondary, Ghost, Danger | Default, Hover, Active, Disabled, Loading | |
| Card | Dashboard, Reports | Default, Outlined, Elevated | Default, Hover | |
| Table | Data Views | Simple, Striped, Bordered | Default, Sorted, Loading | |
| Input | Forms | Text, Email, Password, Search | Default, Focus, Error, Disabled | |
| ... | ... | ... | ... | ... |

## Step 6: Implementation Structure

Recommended folder structure:

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── MainLayout.jsx
│   │   └── Footer.jsx
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Table.jsx
│   │   ├── Chart.jsx
│   │   ├── Modal.jsx
│   │   ├── Dropdown.jsx
│   │   └── ...
│   ├── dashboard/
│   │   ├── MetricCard.jsx
│   │   ├── ActivityFeed.jsx
│   │   ├── QuickActions.jsx
│   │   └── ...
│   └── ...
├── styles/
│   ├── tokens.js (design system)
│   ├── globals.css
│   └── ...
├── hooks/
│   ├── useNavigation.js
│   ├── useTableSort.js
│   └── ...
├── utils/
│   ├── formatters.js
│   └── ...
├── pages/
│   ├── Dashboard.jsx
│   ├── Analytics.jsx
│   └── ...
└── App.jsx
```

## Step 7: Validation Checklist

### Visual Accuracy
- [ ] Colors match exactly (use color picker)
- [ ] Fonts match exactly (family, size, weight)
- [ ] Spacing matches (use measuring tools)
- [ ] Border radius matches
- [ ] Shadows match
- [ ] Icons match (size, style, color)

### Layout Accuracy
- [ ] Grid alignment matches
- [ ] Component positioning matches
- [ ] Responsive breakpoints match
- [ ] Scrolling behavior matches

### Functional Accuracy
- [ ] All navigation works
- [ ] All filters work
- [ ] All sorts work
- [ ] All interactions work
- [ ] All animations match

### State Accuracy
- [ ] Hover states match
- [ ] Focus states match
- [ ] Active states match
- [ ] Loading states match
- [ ] Empty states match
- [ ] Error states match

## Next Steps

1. Open the dashboard URL in your browser
2. Open DevTools (F12)
3. Use the extraction commands above to gather all design tokens
4. Take comprehensive screenshots
5. Create component inventory
6. Share the extracted data with me
7. I'll create the complete implementation

Would you like me to create starter component templates once you provide the design tokens?
