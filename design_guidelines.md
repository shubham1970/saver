# Design Guidelines: Timestamp File & Text Archive

## Design Approach

**Selected Approach:** Design System with Productivity Tool Patterns

Drawing inspiration from Linear, Notion, and Google Drive, this application prioritizes clarity, efficiency, and rapid content access. The design emphasizes scannable timelines, clear visual hierarchy for file types, and intuitive date-based navigation.

**Core Principles:**
- Information density balanced with breathing room
- Instant visual distinction between files and text entries
- Date/time as the primary organizational axis
- Minimal friction for upload and retrieval

## Typography

**Font Stack:** Inter or DM Sans via Google Fonts CDN
- Headings (H1): 2.5rem (40px), font-weight 700, tracking-tight
- Headings (H2): 1.875rem (30px), font-weight 600
- Headings (H3): 1.5rem (24px), font-weight 600
- Body Large: 1.125rem (18px), font-weight 400, line-height relaxed
- Body Default: 1rem (16px), font-weight 400, line-height normal
- Body Small: 0.875rem (14px), font-weight 400
- Labels/Meta: 0.75rem (12px), font-weight 500, uppercase tracking-wide
- Code/Timestamps: Monospace (JetBrains Mono), 0.875rem

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-6
- Section spacing: mb-8, mb-12, mb-16
- Card gaps: gap-4, gap-6
- Container max-width: max-w-7xl with px-6

**Grid Systems:**
- Timeline view: Single column with max-w-4xl for optimal reading
- Grid view: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Sidebar navigation: Fixed 280px width on desktop, collapsible on mobile

## Core Components

### Navigation Header
- Full-width sticky header with backdrop blur
- Left: Logo/app name + main navigation tabs (Timeline, Grid, Calendar)
- Right: Search bar (expandable), upload button (primary), user menu
- Height: 64px, padding px-6
- Includes subtle bottom border

### Upload Zone
- Prominent drag-and-drop area with dashed border
- Center-aligned icon (upload cloud from Heroicons)
- Instructions: "Drop files here or click to browse"
- Secondary text input toggle: "Add text entry instead"
- Supports multiple file uploads simultaneously
- Specs: min-height 200px, rounded-lg border-2 border-dashed

### Entry Cards (File & Text)
**Unified Card Structure:**
- Rounded-lg with subtle elevation/border
- Padding: p-6
- Top section: Icon (file type or text document) + Title/Filename
- Middle: Preview (first 2-3 lines for text, file metadata for files)
- Bottom: Timestamp (large, monospace), file size, download/view actions
- Hover state: Slight elevation increase, reveal action buttons

**File Cards:** 
- Left icon indicating file type (PDF, DOC, IMG, etc.) from Heroicons
- Display file size and format prominently
- Thumbnail preview for images (aspect-ratio 16:9, object-cover)

**Text Cards:**
- Text snippet preview with fade gradient at bottom
- Character/word count displayed
- Rich text formatting indicators (if formatted)

### Timeline View
- Chronological list with date headers acting as dividers
- Date headers: Sticky position, font-weight 600, mb-4
- Format: "Today", "Yesterday", "Monday, Jan 15, 2024"
- Cards stacked vertically with gap-4
- Infinite scroll or pagination at bottom

### Grid View
- Responsive grid with consistent card heights
- Cards display in masonry-style with uniform gaps
- Quick actions on hover overlay
- Density toggle: Comfortable (larger cards) vs. Compact

### Calendar Filter Sidebar
- Left sidebar, 280px width
- Month calendar at top with clickable dates
- Selected dates highlighted
- Date range picker below calendar
- Quick filters: "Today", "This Week", "This Month", "Last 30 Days"
- Active filter count badge

### Text Editor (for new entries)
- Modal overlay or slide-in panel from right
- Rich text toolbar: Bold, italic, lists, links, code blocks
- Auto-save indicator in top-right
- Character count in bottom-right
- Save button (primary) + Cancel (secondary) in footer

### Search & Filter Bar
- Expandable search input (expands to ~400px on focus)
- Real-time search results dropdown
- Filter chips below for active filters (file type, date range)
- Clear filters action when active

### Individual Entry View
- Modal or dedicated route
- Large timestamp at top (H2 size)
- Full content display with proper formatting
- Action bar: Download, Edit, Delete, Share
- For text: Copy to clipboard button
- For files: Preview (if image/PDF) or metadata table

## Accessibility Implementation
- Keyboard navigation: Tab through all interactive elements
- Focus indicators: 2px solid ring with offset
- ARIA labels on all icon buttons and actions
- Screen reader announcements for uploads and saves
- Semantic HTML: <article> for entries, <time> for timestamps
- Skip to content link for keyboard users
- Sufficient contrast ratios throughout (minimum 4.5:1)

## Images
**Hero Section:** Yes - landing/marketing page if created
- Full-width hero with semi-transparent overlay
- Abstract visualization of timeline/organization (flowing lines, calendar elements)
- Centered heading: "Your Time-Stamped Archive"
- Subheading explaining the value proposition
- Primary CTA: "Start Organizing" with backdrop blur bg
- Height: 70vh on desktop

**In-App Images:**
- Placeholder icons for empty states (Heroicons - document, folder)
- File type icons throughout
- User-uploaded image thumbnails in cards
- Celebratory illustration for first upload completion

## Component Library

**Buttons:**
- Primary: Medium padding (px-6 py-3), rounded-lg, font-weight 600
- Secondary: Same size, different treatment
- Icon buttons: p-2, rounded-md
- Upload button: Larger (px-8 py-4) with upload icon

**Form Inputs:**
- Height: 44px minimum, rounded-lg, px-4
- Focus state: Ring-2 with offset
- Label: font-weight 500, mb-2
- Helper text: text-sm below input

**Badges/Tags:**
- File type badges: px-3 py-1, rounded-full, text-xs uppercase
- Filter chips: px-4 py-2, rounded-full, dismissible with X icon

**Empty States:**
- Center-aligned illustration/icon
- Heading + helpful description
- Primary action button below

## Animations
Use sparingly:
- Card hover: transition-transform duration-200
- Modal entry: slide-in or fade-in (200ms)
- Loading states: Subtle spinner for uploads
- Success feedback: Brief checkmark animation on save