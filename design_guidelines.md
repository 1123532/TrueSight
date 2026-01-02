# Design Guidelines: Deepfake & Fake Profile Detector

## Design Approach
**Selected System:** Material Design with security/trust modifications
**Justification:** This is a utility-focused security tool where credibility, clarity, and accuracy visualization are paramount. Users need to trust the analysis results, requiring a professional, data-focused interface.

## Typography
- **Primary Font:** Inter via Google Fonts (clean, technical)
- **Heading Scale:** text-4xl (hero), text-2xl (section headers), text-xl (card headers), text-lg (subheadings)
- **Body Text:** text-base with leading-relaxed for readability
- **Data/Results:** font-mono for confidence scores and technical output
- **Weights:** font-semibold for headings, font-medium for emphasis, font-normal for body

## Layout System
**Spacing Primitives:** Use Tailwind units of 4, 6, 8, and 12
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-16
- Card gaps: gap-6
- Container: max-w-6xl centered with px-4

## Core Components

### Landing Page Structure
1. **Hero Section (60vh):** Clean gradient background with large heading "AI-Powered Detection Suite", subheading explaining dual functionality, two prominent CTA buttons ("Detect Deepfakes" and "Analyze Profiles")

2. **How It Works:** Two-column grid showing both detection methods with icons, step-by-step process (Upload → Analysis → Results)

3. **Features Grid:** 3-column layout highlighting accuracy metrics, speed, multi-platform support, detailed reporting

4. **Trust Indicators:** Single row with stat counters (Images Analyzed, Profiles Scanned, Accuracy Rate)

5. **CTA Section:** Strong call-to-action with demo access

### Application Dashboard
**Layout:** Side navigation (fixed width: w-64) with main content area

**Navigation Items:**
- Deepfake Detector
- Profile Analyzer
- History/Results
- Settings

### Deepfake Detection Interface
**Upload Zone:** Large drag-and-drop area (min-h-96) with dotted border, centered upload icon and instructions

**Results Display:**
- Large confidence meter (circular progress indicator)
- Verdict badge (Real/AI-Generated) with appropriate semantic styling
- Analysis breakdown in expandable card showing technical details
- Side-by-side comparison view if manipulation detected
- Download report button

### Profile Analysis Interface
**Input Section:**
- Platform selector (Instagram, Facebook, Twitter) with icon buttons
- URL/username input field with validation
- "Analyze Profile" button

**Results Dashboard:**
- Overall risk score (0-100) with visual gauge
- Four analysis cards in 2x2 grid:
  - Follower Analysis (ratio, growth patterns)
  - Post Frequency (timeline chart)
  - Engagement Patterns (comments/likes analysis)
  - Account Age & Activity (date-based metrics)
- Detailed findings list with severity indicators
- Export functionality

## Component Library

**Cards:** Elevated shadow (shadow-md), rounded corners (rounded-lg), white background, p-6 padding

**Buttons:**
- Primary: Solid with hover lift effect
- Secondary: Outlined
- On images: Backdrop blur (backdrop-blur-md) with semi-transparent background

**Input Fields:** Standard Material Design with floating labels, border focus states, error validation styling

**Progress Indicators:** Circular for scores/confidence, linear for processing states

**Data Visualization:** Chart.js integration for timeline graphs and metric displays

**Status Badges:** Pill-shaped with semantic colors for risk levels (High/Medium/Low)

## Images
**Hero Background:** Abstract technology/AI neural network visualization (subtle, non-distracting)
**Feature Icons:** Use Heroicons via CDN for consistency
**Result Displays:** Show analyzed images within contained frames with appropriate aspect ratio preservation

## Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation throughout
- High contrast ratios for all text (WCAG AA minimum)
- Screen reader friendly result announcements
- Form validation with clear error messages

## Key Design Principles
1. **Trust Through Clarity:** Clean layouts, precise language, no ambiguous results
2. **Data Prominence:** Results are hero content, make them immediately scannable
3. **Progressive Disclosure:** Show summary first, technical details on demand
4. **Consistency:** Identical pattern for both detection types where applicable
5. **Performance Feedback:** Clear loading states and progress indicators during analysis