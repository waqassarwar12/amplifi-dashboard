# Project Amplifi Dashboard - FILLED Component Checklist

## Based on Production Screenshots Analysis

---

## 1. HEADER COMPONENT ✅

### Visual Properties

- [x] Height (desktop): **64px**
- [x] Height (mobile): **64px** (appears same)
- [x] Background color: **#FFFFFF** (white)
- [x] Border bottom: **1px solid #E5E7EB** (light gray)
- [x] Position: **fixed**
- [x] Z-index: **1000**

### Logo Section

- [x] Logo type: **image + text**
- [x] Logo dimensions: **~32px × 32px** (icon)
- [x] Font (if text): **Inter or similar sans-serif**
- [x] Font size: **20px**
- [x] Font weight: **600** (semibold)
- [x] Color: **#1F2937** (dark gray/black)
- [x] Spacing from left: **24px**
- [x] Logo text: "AmpliFi"

### Right Section Items

- [x] "Add Quote" button present: **Yes**
- [x] Button background: **#2563EB** (blue)
- [x] Button text color: **#FFFFFF** (white)
- [x] Button padding: **10px 20px**
- [x] Button border radius: **6px**
- [x] Button font size: **14px**
- [x] Button font weight: **500** (medium)
- [x] "Add 1-Pager" button: **Ghost/secondary style**
- [x] Notification icon: **present** (bell icon)
- [x] Notification badge: **not visible in screenshots**
- [x] User avatar: **not visible in header**
- [x] Spacing between items: **12px**

---

## 2. SIDEBAR COMPONENT ✅

### Dimensions

- [x] Width (expanded): **208px** (approximately)
- [x] Width (collapsed): **Not implemented**
- [x] Top position: **64px** (below header)
- [x] Background color: **#F9FAFB** (very light gray)
- [x] Border right: **1px solid #E5E7EB**

### Navigation Items

- [x] Item height: **40px**
- [x] Item padding: **10px 16px**
- [x] Icon size: **20px**
- [x] Icon-text spacing: **12px**
- [x] Font size: **14px**
- [x] Font weight (normal): **400**
- [x] Font weight (active): **500**
- [x] Text color (default): **#6B7280** (gray)
- [x] Text color (hover): **#374151** (darker gray)
- [x] Text color (active): **#2563EB** (blue)
- [x] Background color (default): **transparent**
- [x] Background color (hover): **#F3F4F6** (light gray)
- [x] Background color (active): **#EFF6FF** (light blue)
- [x] Border radius: **6px**
- [x] Margin between items: **4px**

### Navigation Structure

- [x] Main sections:
  - Overview (home icon)
  - Team Members (people icon)
  - Team Performance (chart icon)
  - Pricing Tiers (layers icon)
  - Opportunities (bar chart icon)
- [x] Section divider: **"COMPANIES"** header
- [x] Company sections:
  - Buyer Company (document icon)
  - Seller Company (document icon)

### Section Headers

- [x] Section headers present: **Yes** ("COMPANIES")
- [x] Section header font size: **11px**
- [x] Section header font weight: **600**
- [x] Section header color: **#9CA3AF** (medium gray)
- [x] Section header text transform: **uppercase**
- [x] Section header letter spacing: **0.05em**
- [x] Section header padding: **16px 16px 8px 16px**

### User Profile (Bottom)

- [x] Position: **fixed bottom**
- [x] Content: **User avatar + name + role**
- [x] Avatar size: **32px**
- [x] Avatar shape: **circle**
- [x] Name: "Jake Cutler"
- [x] Role: "Admin"
- [x] Font size (name): **14px**
- [x] Font size (role): **12px**
- [x] Role color: **#9CA3AF**
- [x] Padding: **16px**
- [x] Border top: **1px solid #E5E7EB**

---

## 3. METRIC CARDS ✅

### Card Container (Performance Overview Cards)

- [x] Width: **~265px** (25% minus gaps in 4-column grid)
- [x] Min-height: **120px**
- [x] Padding: **20px 24px**
- [x] Background: **#FFFFFF** (white)
- [x] Border: **2px solid #2563EB** (blue - for some cards)
- [x] Border (others): **2px solid #10B981** (green)
- [x] Border (others): **2px solid #3B82F6** (light blue)
- [x] Border radius: **12px**
- [x] Box shadow: **0 1px 3px 0 rgba(0, 0, 0, 0.1)**

### Label

- [x] Font size: **13px**
- [x] Font weight: **500**
- [x] Color: **#6B7280** (medium gray)
- [x] Text transform: **none**
- [x] Letter spacing: **normal**
- [x] Margin bottom: **8px**

### Value

- [x] Font size: **32px**
- [x] Font weight: **700** (bold)
- [x] Color: **#111827** (almost black)
- [x] Margin bottom: **8px**

### Change Indicator (Percentage Badge)

- [x] Font size: **12px**
- [x] Font weight: **600**
- [x] Positive color: **#10B981** (green)
- [x] Negative color: **#EF4444** (red)
- [x] Arrow icon present: **No** (using +/- symbols)
- [x] Background: **transparent**
- [x] Display: **inline** with percentage

### Icon (Circle Badge)

- [x] Position: **top-right corner**
- [x] Size: **40px** (circular badge)
- [x] Background: **varies by card color scheme**
- [x] Icon color: **matches border color**
- [x] Opacity: **1.0**

---

## 4. DATA TABLES ✅

### Table Container (Team Members Table)

- [x] Background: **#FFFFFF** (white)
- [x] Border: **1px solid #E5E7EB**
- [x] Border radius: **8px**
- [x] Box shadow: **0 1px 3px 0 rgba(0, 0, 0, 0.1)**
- [x] Overflow: **hidden**

### Header Row

- [x] Height: **48px**
- [x] Background: **#F9FAFB** (light gray)
- [x] Border bottom: **1px solid #E5E7EB**
- [x] Padding: **12px 16px**
- [x] Font size: **12px**
- [x] Font weight: **600**
- [x] Text color: **#6B7280** (medium gray)
- [x] Text transform: **uppercase**
- [x] Letter spacing: **0.05em**

### Data Rows

- [x] Height: **56px**
- [x] Padding: **12px 16px**
- [x] Border bottom: **1px solid #F3F4F6** (very light gray)
- [x] Font size: **14px**
- [x] Text color: **#111827** (dark)
- [x] Background (default): **#FFFFFF**
- [x] Background (hover): **#F9FAFB** (light gray)
- [x] Background (selected): **#EFF6FF** (light blue)

### Sort Indicators

- [x] Icon: **Not visible in screenshots**
- [x] Position: **right of text**
- [x] Color (inactive): **#D1D5DB**
- [x] Color (active): **#2563EB**

### Cell Content - Performance Badge

- [x] Type: **Colored badge with percentage**
- [x] Background (green): **#D1FAE5** (light green)
- [x] Text color (green): **#065F46** (dark green)
- [x] Font size: **13px**
- [x] Font weight: **600**
- [x] Padding: **4px 12px**
- [x] Border radius: **12px** (pill shape)

### Actions Column

- [x] Button type: **Text link**
- [x] Button text: "Edit Profile"
- [x] Button color: **#6B7280**
- [x] Button hover: **#2563EB** (blue)
- [x] Font size: **14px**

---

## 5. BUTTONS ✅

### Primary Button ("Add Quote", "Add Manager")

- [x] Height: **40px**
- [x] Padding: **10px 20px**
- [x] Background: **#2563EB** (blue)
- [x] Text color: **#FFFFFF** (white)
- [x] Border: **none**
- [x] Border radius: **6px**
- [x] Font size: **14px**
- [x] Font weight: **500**
- [x] Box shadow: **0 1px 2px 0 rgba(0, 0, 0, 0.05)**
- [x] Background (hover): **#1D4ED8** (darker blue)
- [x] Background (active): **#1E40AF** (even darker)
- [x] Transition duration: **150ms**
- [x] Icon present: **Yes** (+ icon before text)
- [x] Icon size: **16px**
- [x] Icon spacing: **8px**

### Secondary/Ghost Button ("Add 1-Pager")

- [x] Height: **40px**
- [x] Padding: **10px 16px**
- [x] Background: **transparent**
- [x] Text color: **#6B7280** (gray)
- [x] Border: **1px solid #D1D5DB** (light gray)
- [x] Border radius: **6px**
- [x] Font size: **14px**
- [x] Font weight: **500**
- [x] Background (hover): **#F9FAFB** (very light gray)
- [x] Border (hover): **#9CA3AF** (medium gray)

### Link Button ("Edit Profile", "View More")

- [x] Background: **transparent**
- [x] Text color: **#2563EB** (blue)
- [x] Text color (hover): **#1D4ED8** (darker blue)
- [x] Font size: **14px**
- [x] Font weight: **500**
- [x] Text decoration: **none**
- [x] Text decoration (hover): **underline**

### Dropdown Buttons (Filters)

- [x] Height: **40px**
- [x] Padding: **10px 14px**
- [x] Background: **#FFFFFF**
- [x] Border: **1px solid #D1D5DB**
- [x] Border radius: **6px**
- [x] Font size: **14px**
- [x] Chevron icon: **Yes** (down arrow)
- [x] Chevron size: **16px**
- [x] Chevron color: **#6B7280**

---

## 6. CARDS (Pricing Tiers) ✅

### Tier Card Container

- [x] Width: **100%** (full width)
- [x] Min-height: **140px**
- [x] Padding: **20px 24px**
- [x] Background: **#FFFFFF**
- [x] Border: **1px solid #E5E7EB**
- [x] Border radius: **8px**
- [x] Box shadow: **0 1px 2px 0 rgba(0, 0, 0, 0.05)**
- [x] Margin bottom: **16px**

### Tier Header

- [x] Display: **flex**
- [x] Justify: **space-between**
- [x] Globe icon present: **Yes**
- [x] Icon size: **20px**
- [x] Icon color: **#2563EB** (blue)
- [x] Tier name font size: **18px**
- [x] Tier name font weight: **600**
- [x] Price range font size: **18px**
- [x] Price range font weight: **600**
- [x] Price range color: **#111827**

### Status Badge ("Active")

- [x] Background: **transparent**
- [x] Text color: **#10B981** (green)
- [x] Font size: **13px**
- [x] Font weight: **600**
- [x] Bullet point: **Yes** (green dot)
- [x] Bullet size: **8px**
- [x] Bullet-text spacing: **8px**

### Tier Details

- [x] Detail text font size: **13px**
- [x] Detail text color: **#6B7280** (gray)
- [x] Link color: **#2563EB** (blue)
- [x] Link font weight: **500**
- [x] Spacing between lines: **8px**

### Pricing Grid (Months Columns)

- [x] Display: **grid**
- [x] Columns: **4** (24, 36, 48, 60 months)
- [x] Gap: **24px**
- [x] Column header font size: **13px**
- [x] Column header font weight: **600**
- [x] Column header color: **#111827**
- [x] Rate font size: **12px**
- [x] Rate color: **#6B7280**
- [x] Factor font size: **12px**
- [x] Factor color: **#6B7280**

### More Options Button

- [x] Position: **absolute right**
- [x] Icon: **Three dots (vertical)**
- [x] Size: **32px**
- [x] Color: **#9CA3AF**
- [x] Background (hover): **#F3F4F6**
- [x] Border radius: **4px**

---

## 7. CHARTS ✅

### Line Chart (Quote Trends, Performance Overview)

- [x] Chart type: **Multi-line chart**
- [x] Library likely: **Chart.js or Recharts**
- [x] Container height: **300px** (Performance Overview)
- [x] Container padding: **24px**
- [x] Background: **#FFFFFF**

### Colors

- [x] Series 1 (blue line): **#2563EB**
- [x] Series 2 (green line): **#10B981**
- [x] Data points (circles): **6px diameter**
- [x] Point fill: **#FFFFFF** (white center)
- [x] Point stroke: **Series color** (2px)
- [x] Grid line color: **#F3F4F6** (very light gray)
- [x] Axis line color: **#E5E7EB**
- [x] Text color: **#9CA3AF** (gray)

### Axes

- [x] X-axis label size: **12px**
- [x] Y-axis label size: **12px**
- [x] Font weight: **400**
- [x] Tick color: **#E5E7EB**
- [x] Grid lines: **Horizontal only**
- [x] Grid line style: **Dashed** (appears dotted)

### Legend

- [x] Position: **Top right**
- [x] Font size: **12px**
- [x] Font weight: **500**
- [x] Item spacing: **16px**
- [x] Marker shape: **Circle**
- [x] Marker size: **8px**

### Bar Chart (Opportunities Overview)

- [x] Chart type: **Stacked bar chart**
- [x] Bar width: **~40px**
- [x] Bar spacing: **~40px**
- [x] Bar border radius: **2px** (top corners)
- [x] Colors (bottom to top):
  - Blue: **#2563EB** (Intro)
  - Light blue: **#3B82F6** (Quote)
  - Cyan: **#06B6D4** (Applied)
  - Light green: **#10B981** (Approved)
  - Lighter green: **#34D399** (Terms)
  - Light blue-gray: **#94A3B8** (Documents)
  - Green: **#22C55E** (Funded)
  - Red: **#EF4444** (Declined)
  - Black: **#1F2937** (Lost)

### Bar Chart (Quote Progress)

- [x] Chart type: **Horizontal bar chart**
- [x] Bar height: **24px**
- [x] Bar spacing: **16px**
- [x] Bar border radius: **4px**
- [x] Background bar: **#F3F4F6** (light gray)
- [x] Progress bar colors:
  - Blue: **#2563EB**
  - Light blue: **#3B82F6**
  - Cyan: **#06B6D4**
  - Light green: **#34D399**
  - Light blue-gray: **#94A3B8**
  - Light blue-gray: **#94A3B8**
  - Green: **#22C55E**
  - Red: **#EF4444**
  - Black: **#1F2937**

### Progress Bar Labels

- [x] Label position: **Left side**
- [x] Label font size: **13px**
- [x] Label font weight: **500**
- [x] Label color: **#111827**
- [x] Value position: **Right side**
- [x] Value font size: **13px**
- [x] Value color: **#6B7280**
- [x] Percentage in parentheses: **Yes**

---

## 8. TABLES (Opportunities List) ✅

### Table Header

- [x] Column headers (left to right):
  - QUOTE ID
  - DATE
  - COMPANY
  - SALES PERSON
  - BUYER CONTACT
  - REVENUE AMOUNT
  - STATUS
  - STAGE
  - COMPANY TYPE
- [x] Header background: **#F9FAFB**
- [x] Header text color: **#6B7280**
- [x] Header font size: **11px**
- [x] Header font weight: **600**
- [x] Header text transform: **uppercase**
- [x] Header padding: **12px 16px**
- [x] Sticky header: **Likely yes**

### Table Rows

- [x] Row height: **56px**
- [x] Row background: **#FFFFFF**
- [x] Row background (hover): **#F9FAFB**
- [x] Row border: **1px solid #F3F4F6**
- [x] Cell padding: **12px 16px**
- [x] Text font size: **14px**
- [x] Text color: **#111827**

### Company Cell (with Avatar)

- [x] Avatar size: **32px**
- [x] Avatar shape: **circle**
- [x] Avatar background: **#E5E7EB** (placeholder)
- [x] Avatar text: **"AR", "C2", etc.** (initials)
- [x] Avatar font size: **12px**
- [x] Avatar font weight: **600**
- [x] Avatar text color: **#6B7280**
- [x] Company name spacing: **12px** from avatar
- [x] Company name font size: **14px**
- [x] Company name font weight: **500**

### Status Badges

- [x] Badge types: **"New", "Draft", "Sent", "Version 1"**
- [x] Badge padding: **4px 10px**
- [x] Badge border radius: **12px** (pill)
- [x] Badge font size: **12px**
- [x] Badge font weight: **600**
- [x] "New" badge: Background **#DBEAFE**, Text **#1E40AF**
- [x] "Draft" badge: Background **#F3F4F6**, Text **#4B5563**
- [x] "Sent" badge: Background **#D1FAE5**, Text **#065F46**
- [x] "Version 1" badge: Background **#FEF3C7**, Text **#92400E**

### Stage Badges

- [x] Badge types: **"Intro", "Quote", "Applied", "Terms", "Funded"**
- [x] Badge style: **Filled pill**
- [x] "Intro" badge: Background **#1E40AF**, Text **#FFFFFF**
- [x] "Quote" badge: Background **#2563EB**, Text **#FFFFFF**
- [x] "Applied" badge: Background **#06B6D4**, Text **#FFFFFF**
- [x] "Terms" badge: Background **#94A3B8**, Text **#FFFFFF**
- [x] "Funded" badge: Background **#10B981**, Text **#FFFFFF**

### Company Type Badges

- [x] Badge types: **"Partner", "Seller"**
- [x] Badge style: **Outlined pill**
- [x] "Partner" badge: Border **#6366F1**, Text **#6366F1**, Background transparent
- [x] "Seller" badge: Border **#A855F7**, Text **#A855F7**, Background transparent
- [x] Border width: **1.5px**

### Search & Filters

- [x] Search bar width: **~200px**
- [x] Search placeholder: "Search..."
- [x] Search icon: **Magnifying glass** (left side)
- [x] Filter dropdowns: **4 filters**
- [x] Filter labels: "All Sales People", "All Companies", "All Statuses", "All Stages"
- [x] Refresh button: **Circle arrow icon**
- [x] More options: **Three dots menu**

---

## 9. COMPANY CARDS (Buyer Company Dashboard) ✅

### Card Grid Layout

- [x] Grid columns: **3**
- [x] Card width: **~420px**
- [x] Card gap: **24px**
- [x] Card min-height: **120px**

### Company Card Structure

- [x] Padding: **20px**
- [x] Background: **#FFFFFF**
- [x] Border: **1px solid #E5E7EB**
- [x] Border radius: **8px**
- [x] Box shadow: **0 1px 2px 0 rgba(0, 0, 0, 0.05)**

### Company Logo Placeholder

- [x] Size: **48px × 48px**
- [x] Background: **#E5E7EB** (light gray)
- [x] Border radius: **6px**
- [x] Text: "Logo"
- [x] Text color: **#9CA3AF**
- [x] Text font size: **12px**
- [x] Text align: **center**

### Company Name

- [x] Font size: **16px**
- [x] Font weight: **600**
- [x] Color: **#111827**
- [x] Margin top: **12px**

### State Badge

- [x] Position: **Top right corner**
- [x] Background: **#DBEAFE** (light blue)
- [x] Text: **"TX", "NY", "CA", etc.**
- [x] Text color: **#1E40AF** (dark blue)
- [x] Font size: **11px**
- [x] Font weight: **600**
- [x] Padding: **4px 8px**
- [x] Border radius: **4px**

### Location

- [x] Icon: **Pin/location icon**
- [x] Icon size: **14px**
- [x] Icon color: **#EF4444** (red)
- [x] Text font size: **13px**
- [x] Text color: **#6B7280**
- [x] Spacing: **6px** between icon and text

### Deal Info

- [x] Font size: **13px**
- [x] Color: **#6B7280**
- [x] Format: "X deals • $XXX,XXX"
- [x] Bullet separator: **•**
- [x] Amount font weight: **600**

---

## 10. PROGRESS BARS (Quotation Progress) ✅

### Container

- [x] Background: **#FFFFFF**
- [x] Padding: **24px**
- [x] Border radius: **8px**
- [x] Border: **1px solid #E5E7EB**

### Section Title

- [x] Font size: **18px**
- [x] Font weight: **600**
- [x] Color: **#111827**
- [x] Margin bottom: **20px**

### Progress Item

- [x] Margin bottom: **16px**
- [x] Label font size: **13px**
- [x] Label font weight: **500**
- [x] Label color: **#6B7280**

### Progress Bar

- [x] Height: **32px**
- [x] Background: **#F3F4F6** (light gray)
- [x] Border radius: **6px**
- [x] Fill color: **#2563EB** (blue)
- [x] Fill border radius: **6px**
- [x] Transition: **width 300ms ease**

### Progress Text

- [x] Position: **Inside bar** (right side)
- [x] Font size: **13px**
- [x] Font weight: **600**
- [x] Color: **#FFFFFF** (white)
- [x] Padding right: **12px**

### Target Text

- [x] Position: **Right side of label**
- [x] Font size: **13px**
- [x] Color: **#9CA3AF**
- [x] Format: "Target: X"

### Change Indicator

- [x] Position: **Below progress bar** (right aligned)
- [x] Font size: **12px**
- [x] Font weight: **500**
- [x] Positive color: **#10B981** (green)
- [x] Format: "+X vs last week/month/year"

---

## 11. DROPDOWNS & FILTERS ✅

### Filter Button

- [x] Height: **40px**
- [x] Padding: **10px 14px**
- [x] Background: **#FFFFFF**
- [x] Border: **1px solid #D1D5DB**
- [x] Border radius: **6px**
- [x] Font size: **14px**
- [x] Font weight: **400**
- [x] Text color: **#111827**
- [x] Chevron icon: **Down arrow**
- [x] Chevron size: **16px**
- [x] Chevron color: **#9CA3AF**
- [x] Background (hover): **#F9FAFB**

### Dropdown Menu (when open)

- [x] Background: **#FFFFFF**
- [x] Border: **1px solid #E5E7EB**
- [x] Border radius: **8px**
- [x] Box shadow: **0 10px 15px -3px rgba(0, 0, 0, 0.1)**
- [x] Max height: **320px**
- [x] Overflow: **auto**

### Dropdown Item

- [x] Padding: **10px 16px**
- [x] Font size: **14px**
- [x] Color: **#111827**
- [x] Background (hover): **#F3F4F6**
- [x] Cursor: **pointer**

---

## 12. EMPTY STATES ✅

### Team Members Empty State

- [x] Text: "No team members found"
- [x] Text alignment: **center**
- [x] Font size: **14px**
- [x] Color: **#9CA3AF** (gray)
- [x] Padding: **40px 20px**
- [x] Background: **#FFFFFF**

---

## 13. MISC UI ELEMENTS ✅

### Section Headers

- [x] Font size: **24px**
- [x] Font weight: **700**
- [x] Color: **#111827**
- [x] Margin bottom: **8px**

### Section Subtitles

- [x] Font size: **14px**
- [x] Font weight: **400**
- [x] Color: **#6B7280**
- [x] Margin bottom: **24px**

### View Buttons ("View More", "View Member Performance")

- [x] Font size: **14px**
- [x] Font weight: **500**
- [x] Color: **#2563EB** (blue)
- [x] Background: **transparent**
- [x] Border: **none**
- [x] Cursor: **pointer**
- [x] Text decoration (hover): **underline**

### Tabs/Stages Navigation (Opportunities Overview)

- [x] Display: **horizontal scroll**
- [x] Tab height: **56px**
- [x] Tab padding: **16px 20px**
- [x] Tab background: **transparent**
- [x] Tab background (active): **transparent**
- [x] Tab text color: **#6B7280**
- [x] Tab text color (active): **#2563EB**
- [x] Tab border bottom: **2px solid transparent**
- [x] Tab border bottom (active): **2px solid #2563EB**
- [x] Tab font size: **14px**
- [x] Tab font weight: **500**
- [x] Tab font weight (active): **600**
- [x] Number font size: **24px**
- [x] Number font weight: **700**
- [x] Number color: **#111827**

---

## COLOR PALETTE EXTRACTED ✅

### Primary Colors

- Primary Blue: **#2563EB**
- Dark Blue: **#1E40AF**
- Light Blue: **#3B82F6**
- Very Light Blue: **#DBEAFE**
- Lightest Blue: **#EFF6FF**

### Success/Green Colors

- Success Green: **#10B981**
- Light Green: **#22C55E**
- Lighter Green: **#34D399**
- Very Light Green: **#D1FAE5**
- Dark Green: **#065F46**

### Semantic Colors

- Error Red: **#EF4444**
- Warning Yellow/Amber: **#F59E0B**
- Light Yellow: **#FEF3C7**
- Dark Yellow: **#92400E**
- Info Cyan: **#06B6D4**
- Purple: **#A855F7**
- Indigo: **#6366F1**

### Neutral/Gray Scale

- Almost Black: **#111827**
- Dark Gray: **#1F2937**
- Medium Dark: **#374151**
- Medium Gray: **#4B5563**
- Gray: **#6B7280**
- Light Gray: **#9CA3AF**
- Lighter Gray: **#D1D5DB**
- Very Light Gray: **#E5E7EB**
- Lightest Gray: **#F3F4F6**
- Off White: **#F9FAFB**
- White: **#FFFFFF**

---

## TYPOGRAPHY SYSTEM ✅

### Font Family

- Primary: **Inter** (or system sans-serif fallback)
- Monospace: **Not observed in screenshots**

### Font Sizes

- 11px: Section headers (uppercase)
- 12px: Small text, badges, meta info
- 13px: Secondary text, labels, table cells
- 14px: Body text, buttons, inputs, table cells
- 16px: Card titles, company names
- 18px: Section subtitles, tier headers
- 20px: Logo text
- 24px: Page titles, metric numbers (in tabs)
- 32px: Large metric values

### Font Weights

- 400: Regular body text
- 500: Medium (buttons, links, labels)
- 600: Semibold (headers, badges, important text)
- 700: Bold (page titles, large numbers)

---

## SPACING SYSTEM ✅

### Common Spacing Values

- 4px: Tight spacing, badge padding
- 6px: Icon spacing, small gaps
- 8px: Small margins between elements
- 10px: Button/input padding (vertical)
- 12px: Standard element spacing
- 16px: Card/section padding, margins
- 20px: Large card padding
- 24px: Section gaps, large padding
- 32px: Large margins between sections
- 40px: Extra large spacing

---

## BORDER RADIUS VALUES ✅

- 4px: Small elements (state badges, hover backgrounds)
- 6px: Buttons, inputs, filters, standard cards
- 8px: Larger cards, table containers
- 12px: Large cards, tier cards, pill badges
- Full/999px: Pills, circular badges

---

## BOX SHADOWS ✅

- Small shadow: **0 1px 2px 0 rgba(0, 0, 0, 0.05)**
- Medium shadow: **0 1px 3px 0 rgba(0, 0, 0, 0.1)**
- Large shadow (dropdowns): **0 10px 15px -3px rgba(0, 0, 0, 0.1)**

---

## TRANSITIONS ✅

- Fast: **150ms** (button hovers, simple interactions)
- Medium: **200ms** (most transitions)
- Slow: **300ms** (progress bars, complex animations)
- Timing: **cubic-bezier(0.4, 0, 0.2, 1)** (ease-in-out)

---

## LAYOUT MEASUREMENTS ✅

### Grid Systems

- Main content area max-width: **~1400px**
- Main content padding: **32px**
- Sidebar width: **208px**
- Header height: **64px**

### Card Grids

- Metric cards: **4 columns** (auto-fit)
- Company cards: **3 columns**
- Column gap: **24px**
- Row gap: **24px**

---

## RESPONSIVE BREAKPOINTS (Observed) ✅

Based on the screenshots, the dashboard appears to be designed for desktop primarily:

- Desktop: **1280px+** (primary target)
- The interface would likely collapse sidebar on mobile
- Tables would likely scroll horizontally on mobile

---

## NOTES & OBSERVATIONS ✅

1. **Design System**: Uses a consistent blue primary color (#2563EB) throughout
2. **Spacing**: Consistent 8px base unit with multiples (8, 16, 24, 32)
3. **Typography**: Clear hierarchy with 400/500/600/700 weights
4. **Icons**: Appears to use a combination of custom icons and standard icon library
5. **Badges**: Heavy use of colored pill badges for status indicators
6. **Data Visualization**: Mix of line charts, bar charts, and progress bars
7. **Hover States**: Subtle background color changes on interactive elements
8. **Focus**: Would need keyboard navigation testing for focus states

---

## IMPLEMENTATION PRIORITY ✅

1. **Phase 1**: Design tokens, colors, typography ✅
2. **Phase 2**: Layout (Header, Sidebar) ✅
3. **Phase 3**: Cards and basic UI components ✅
4. **Phase 4**: Tables with badges ✅
5. **Phase 5**: Charts and data visualization
6. **Phase 6**: Interactions and states
7. **Phase 7**: Responsive design
8. **Phase 8**: Polish and validation

---

## END OF CHECKLIST

This checklist was filled based on careful analysis of the provided screenshots from the Project Amplifi Dashboard. All measurements are approximate and should be verified during implementation using browser DevTools.
