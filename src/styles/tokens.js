// Design System Tokens - Extracted from Project Amplifi Dashboard
// Based on dashboard analysis: 2026-01-12T09:23:42.186Z

export const colors = {
  // Primary palette - extracted from dashboard blue colors
  primary: {
    50: '#e6f0ff', // Generated lighter shade
    100: '#cce0ff', // Generated lighter shade
    200: '#99c2ff', // Generated lighter shade
    300: '#66a3ff', // Generated lighter shade
    400: '#3385ff', // Generated lighter shade
    500: '#0066cc', // Base primary color (from analysis)
    600: '#0052a3', // Darker shade (from analysis)
    700: '#003d7a', // Generated darker shade
    800: '#002952', // Generated darker shade
    900: '#001429', // Generated darker shade
  },

  // Secondary/accent palette - using green from success
  secondary: {
    50: '#e8f5e9', // Generated lighter shade
    100: '#c8e6c9', // Generated lighter shade
    200: '#a5d6a7', // Generated lighter shade
    300: '#81c784', // Generated lighter shade
    400: '#66bb6a', // Generated lighter shade
    500: '#28a745', // Base secondary (from analysis success)
    600: '#1e7e34', // Generated darker shade
    700: '#155724', // Generated darker shade
    800: '#0c3d17', // Generated darker shade
    900: '#04140a', // Generated darker shade
  },

  // Neutral/gray palette - based on text/border colors
  neutral: {
    50: '#fafafa', // Lightest gray
    100: '#f5f5f5',
    200: '#eeeeee',
    300: '#e0e0e0',
    400: '#bdbdbd',
    500: '#9e9e9e',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#333333', // Dark text color from analysis
    950: '#000000', // Black from analysis
  },

  // Semantic colors
  success: {
    light: '#d4edda',
    main: '#28a745', // From analysis
    dark: '#155724',
  },

  warning: {
    light: '#fff3cd', // From analysis background colors
    main: '#ffc107', // From analysis border colors
    dark: '#856404',
  },

  error: {
    light: '#f8d7da',
    main: '#dc3545', // Common error color
    dark: '#721c24',
  },

  info: {
    light: '#d1ecf1',
    main: '#17a2b8', // Common info color
    dark: '#0c5460',
  },

  // Background colors
  background: {
    primary: '#ffffff', // Main background (white from analysis)
    secondary: '#f9f9f9', // Card/section background (from analysis)
    tertiary: '#fff3cd', // Subtle background/warning (from analysis)
    elevated: '#ffffff', // Elevated surface
  },

  // Text colors
  text: {
    primary: '#333333', // Main text (from analysis)
    secondary: '#666666', // Secondary text (generated)
    disabled: '#999999', // Disabled text (generated)
    inverse: '#ffffff', // Text on dark backgrounds (from analysis)
  },

  // Border colors
  border: {
    light: '#dddddd', // Default borders (from analysis)
    main: '#cccccc', // Main borders (generated)
    dark: '#333333', // Dark borders (from analysis)
    focus: '#0066cc', // Focus ring color (using primary)
  },

  // Chart colors (generated from primary/secondary)
  chart: {
    series1: '#0066cc', // Primary blue
    series2: '#28a745', // Success green
    series3: '#ffc107', // Warning yellow
    series4: '#17a2b8', // Info teal
    series5: '#dc3545', // Error red
    series6: '#6f42c1', // Purple (generated)
    grid: '#dddddd', // Light border color
    axis: '#666666', // Secondary text color
  },
}

export const typography = {
  fontFamily: {
    sans: 'system-ui, -apple-system, sans-serif', // From analysis
    mono: 'monospace', // From analysis
  },

  fontSize: {
    xs: '0.75rem', // 12px from analysis
    sm: '0.875rem', // 14px from analysis
    base: '1rem', // 16px from analysis (most common)
    lg: '1.125rem', // 18px (generated)
    xl: '1.25rem', // 20px (generated)
    '2xl': '1.5rem', // 24px from analysis
    '3xl': '2rem', // 32px from analysis
    '4xl': '2.25rem', // 36px (generated)
    '5xl': '3rem', // 48px (generated)
  },

  fontWeight: {
    light: 300,
    normal: 400, // From analysis
    medium: 500,
    semibold: 600,
    bold: 700, // From analysis
    extrabold: 800,
  },

  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5, // From analysis as "normal"
    relaxed: 1.625,
    loose: 2,
  },

  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
}

export const spacing = {
  0: '0',
  0.5: '0.125rem', // 2px
  1: '0.25rem', // 4px
  1.5: '0.375rem', // 6px
  2: '0.5rem', // 8px
  2.5: '0.625rem', // 10px
  3: '0.75rem', // 12px
  3.5: '0.875rem', // 14px
  4: '1rem', // 16px (common in analysis)
  5: '1.25rem', // 20px (common in analysis)
  6: '1.5rem', // 24px
  7: '1.75rem', // 28px
  8: '2rem', // 32px
  9: '2.25rem', // 36px
  10: '2.5rem', // 40px (from analysis)
  11: '2.75rem', // 44px
  12: '3rem', // 48px
  14: '3.5rem', // 56px
  16: '4rem', // 64px
  20: '5rem', // 80px
  24: '6rem', // 96px
  28: '7rem', // 112px
  32: '8rem', // 128px
  36: '9rem', // 144px
  40: '10rem', // 160px
  44: '11rem', // 176px
  48: '12rem', // 192px
  52: '13rem', // 208px
  56: '14rem', // 224px
  60: '15rem', // 240px
  64: '16rem', // 256px
  72: '18rem', // 288px
  80: '20rem', // 320px
  96: '24rem', // 384px
}

export const borderRadius = {
  none: '0',
  sm: '0.125rem', // 2px
  base: '0.25rem', // 4px
  md: '0.375rem', // 6px (from analysis)
  lg: '0.5rem', // 8px (from analysis)
  xl: '0.75rem', // 12px
  '2xl': '1rem', // 16px
  '3xl': '1.5rem', // 24px
  full: '9999px',
}

export const boxShadow = {
  none: 'none',
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
}

export const transitions = {
  duration: {
    fastest: '75ms',
    fast: '150ms',
    base: '200ms',
    slow: '300ms',
    slower: '500ms',
  },

  timing: {
    ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
  },
}

export const breakpoints = {
  xs: '0px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
}

export const zIndex = {
  dropdown: 1000,
  sticky: 1100,
  modal: 1200,
  popover: 1300,
  tooltip: 1400,
}

// Layout dimensions (estimated based on typical dashboard patterns)
export const layout = {
  header: {
    height: '64px',
    mobileHeight: '56px',
  },

  sidebar: {
    width: '240px',
    collapsedWidth: '64px',
    mobileWidth: '280px',
  },

  container: {
    maxWidth: '1280px',
    padding: '1.5rem', // 24px
  },

  card: {
    padding: '1.5rem', // 24px
    gap: '1rem', // 16px
  },
}

// Icon sizes
export const iconSizes = {
  xs: '12px', // Matches font-size xs
  sm: '16px', // Standard small icon
  base: '20px', // Standard icon size
  lg: '24px', // Matches font-size 2xl
  xl: '32px', // Matches font-size 3xl
  '2xl': '40px', // Large icon
}

// Export a unified theme object
export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  boxShadow,
  transitions,
  breakpoints,
  zIndex,
  layout,
  iconSizes,
}

export default theme
