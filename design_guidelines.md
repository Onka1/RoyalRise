# Royal Rise - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from premium fintech apps (Revolut, Cash App) combined with empowerment-focused platforms, adapted for African women's financial literacy with regal, elegant aesthetics.

## Core Design Principles
1. **Regal Empowerment**: Elegant, dignified interface that makes users feel valued and capable
2. **Cultural Resonance**: African geometric patterns as subtle background elements
3. **Clarity First**: Simple, minimal design that doesn't overwhelm first-time users
4. **Mobile-First**: Optimized for phone screens with thumb-friendly navigation

## Color Palette
- **Primary Background**: Dark Purple #3B0A57 (main backgrounds, headers)
- **Accent/CTA**: Vibrant Orange #FF6F00 (buttons, icons, highlights, active states)
- **Text/Surface**: Soft White #F9F9F9 (text, card backgrounds, light surfaces)
- **Contrast**: Use purple and orange strategically to create visual hierarchy

## Typography
- **Headings**: Bold serif font (Playfair Display or Cormorant Garamond via Google Fonts) - conveys elegance and authority
- **Body Text**: Clean sans-serif (Inter or Nunito Sans) - ensures readability
- **Hierarchy**: 
  - H1: 28-32px (bold serif)
  - H2: 24px (bold serif)
  - H3: 20px (semi-bold serif)
  - Body: 16px (sans-serif)
  - Caption: 14px (sans-serif)

## Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16
- Cards: p-6, rounded-lg or rounded-xl
- Section padding: py-8 to py-12
- Element spacing: gap-4 to gap-6
- Consistent 16px (4 units) margins from screen edges

## Component Library

### Navigation
- **Bottom Tab Bar**: Fixed at bottom, 4 tabs (Learn, Grow, Connect, My Journey)
- Icons with labels, orange highlight for active state
- Background: Dark purple (#3B0A57) with soft shadow above

### Cards
- **Standard Card**: Soft white background, rounded-xl, subtle shadow (shadow-md), padding p-6
- **Progress Card**: Includes progress bar with orange fill, purple background track
- **Lesson Card**: Thumbnail area, title, duration badge, checkmark for completion
- **Mentor Card**: Profile image, name, expertise tags, orange "Request Mentorship" button

### Buttons
- **Primary CTA**: Vibrant orange background, white text, rounded-lg, px-6 py-3
- **Secondary**: Orange outline, orange text, white background
- **Icon Buttons**: Orange icons on transparent or white backgrounds

### Progress Indicators
- **Progress Bar**: Height h-3, rounded-full, purple background track, orange fill
- **Badges**: Circular or shield-shaped, orange background, white icons/text
- **Points Display**: Prominent number with orange accent

### Forms & Inputs
- **Input Fields**: White background, rounded-lg, border-2 with purple border, focus state adds orange outline
- **Dropdowns**: Language selector with flag icons
- **Quiz Options**: Card-style buttons, white background, orange border on selection

### African Geometric Patterns
- Subtle background patterns in onboarding and dashboard headers
- Use as overlays with low opacity (10-15%) on dark purple backgrounds
- Patterns: Triangular tessellations, circular motifs, linear patterns

### Images
**Hero/Feature Images**:
- **Onboarding Screen**: Warm, aspirational image of African women (could be illustrated or photographic) - conveys empowerment and community
- **Mentor Profiles**: Headshot placeholders for mentor cards
- **Success Stories**: Small thumbnail images in Connect tab
- No large hero section - focus on dashboard functionality

### Affirmations & Quotes
- Display in card format with serif typography
- Center-aligned text on soft gradient backgrounds (purple to slightly lighter purple)
- Quotation marks styled in orange as decorative elements

### Special UI Elements
- **Gamification Widgets**: Badge collection display, points counter with orange star icon
- **Goal Tracker**: Visual representation with illustrations (piggy bank, growth chart)
- **Language Selector**: Flag icons + language names in grid layout

## Animations
**Minimal & Purposeful**:
- Page transitions: Smooth slide (300ms)
- Button press: Scale down slightly (0.95)
- Badge unlock: Gentle bounce animation
- Progress bar fill: Smooth animation over 500ms
- No parallax, no scroll-triggered effects

## Accessibility
- Minimum touch target: 44x44px for all interactive elements
- High contrast between text and backgrounds (white on purple, white on orange)
- Clear focus states with orange outline
- Support for screen readers with proper ARIA labels
- Large, readable font sizes (minimum 16px for body)

## Mobile Optimization
- Single-column layouts throughout
- Thumb-friendly bottom navigation
- Generous padding preventing edge-to-edge content
- Swipeable lesson cards where appropriate
- Full-screen modals for quizzes and detailed views