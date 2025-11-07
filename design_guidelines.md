# Design Guidelines: Template Maker Application

## Design Approach
**Reference-Based**: Drawing inspiration from Canva, Figma, and Adobe Express - industry leaders in creative editing tools. This approach balances creative freedom with efficient workflows.

## Core Layout Architecture

### Application Shell
- **Three-column layout**: Left sidebar (templates/elements), center canvas workspace, right sidebar (properties/customization)
- Left sidebar: 280px fixed width with collapsible sections
- Center canvas: Flexible workspace with infinite canvas feel, centered design area
- Right sidebar: 320px fixed width for property panels
- Top toolbar: 64px height, spanning full width with logo, primary actions, and account menu

### Canvas Workspace
- Centered artboard with subtle shadow and border to define working area
- Zoom controls (bottom-right corner): 25%, 50%, 100%, 150%, 200%
- Grid toggle and ruler guides for precise alignment
- Floating action toolbar above canvas for quick access: Undo, Redo, Duplicate, Delete, Bring Forward, Send Backward
- Page thumbnails strip (for multi-page documents) along bottom edge when applicable
- Background: Subtle checkerboard pattern or light neutral to distinguish canvas from artboard

## Typography System

**Primary Font**: Inter (via Google Fonts)
- Headings: 600 weight, 20-24px for panel titles
- Body: 400 weight, 14-16px for labels and content
- Small text: 400 weight, 12-13px for secondary info

**Secondary Font**: Manrope (for creative preview areas)
- Used within templates and design previews only

## Spacing System
Use Tailwind units: **2, 3, 4, 6, 8** for consistent rhythm
- Panel padding: p-6
- Component gaps: gap-4
- Icon spacing: p-2 or p-3 for clickable areas
- Section margins: mb-6 or mb-8 between major groups

## Component Library

### Navigation & Panels
**Left Sidebar Navigation**
- Icon + label vertical tabs (Templates, Elements, Text, Upload, Background, AI Tools)
- Active state: Subtle background fill, accent border-left indicator
- Nested content panels slide in smoothly, pushing navigation to compressed icon-only mode
- Search bar at top of each panel for filtering

**Template Browser**
- Grid layout: 2 columns of template thumbnails
- Card style: Rounded corners (rounded-lg), hover lift effect
- Preview image with overlay showing template name and category tag
- Quick action buttons appear on hover: Use Template, Preview

**Elements Panel**
- Categorized accordion sections: Shapes, Icons, Illustrations, Frames, Stickers
- Grid of draggable elements with visual previews
- Drag indicator on hover

### Canvas Controls
**Top Toolbar**
- Left section: Logo, template name (editable inline)
- Center section: Page navigation (← Page 1 of 3 →) for multi-page docs
- Right section: Share button, Download dropdown (PDF, PNG, JPG), Account avatar

**Floating Toolbar** (above canvas)
- Icon buttons with tooltips
- Grouped logically: History (undo/redo) | Arrange (layer controls) | Align (alignment tools)

### Right Properties Panel
**Context-Sensitive Design**
- Panel title showing selected element type
- Tabbed interface for complex elements: Design | Position | Effects
- Input fields in consistent card-style containers
- Sliders for numerical values (opacity, rotation, size)
- Color picker with recent colors and brand palette
- Font selector with preview, size/weight/alignment controls for text

### AI Tools Interface
**CV/Biodata Generator Modal**
- Full-screen overlay with stepped form interface
- Progress indicator showing: Information → AI Generation → Customization
- Form inputs in clean card layout with generous spacing
- Generated preview on right side with live updates
- Accept/Regenerate/Customize buttons

### Asset Management
**Upload Panel**
- Drag-and-drop zone with dashed border
- Grid of uploaded assets with thumbnails
- Organize by: Recent, Images, Backgrounds
- Delete and rename options on hover

### Multi-Page Manager
**Page Thumbnails Strip**
- Horizontal scrollable strip at canvas bottom (h-24)
- Each page: thumbnail preview, page number, duplicate/delete icons
- Add page button at end
- Drag to reorder pages

## Interactive Elements

**Buttons**
- Primary: Rounded-lg, medium weight font, adequate padding (px-6 py-3)
- Secondary: Outlined variant with hover state
- Icon buttons: Rounded square containers (w-10 h-10) with centered icons

**Drag & Drop**
- Visual feedback: Element follows cursor with slight opacity reduction
- Drop zones highlight with dashed border
- Snap guides appear when aligning with other elements

**Canvas Elements**
- Selection: Bounding box with corner handles for resize, rotation handle at top
- Multi-select: Shift+click, grouped selection box
- Guidelines show when aligning elements
- Smart snapping to other elements and canvas edges

## Templates & Categories

**Template Categories**
- Wedding Invitations, Birthday Cards, Business Cards, Resumes/CVs, Biodata, Certificates, Social Media Posts
- Each category: Cover image, title, template count
- Filter bar: Style (Modern, Classic, Minimalist, Bold), Occasion, Industry

**Template Card Design**
- Aspect ratio preserved thumbnail
- Hover state: Zoom effect, overlay with "Use Template" button
- Premium badge for special templates (top-right corner)

## Special Features

### PDF Export Preview
- Modal showing export options
- Quality selector: Standard, High, Print-Ready
- Page range selector for multi-page documents
- File size estimate displayed

### Live Editor
- Real-time preview as user types
- Format toolbar appears above selected text
- Inline color picker for text highlights

## Images
While this is a web application tool (not a landing page), strategic imagery enhances the experience:
- **Onboarding/Empty States**: Friendly illustrations showing how to get started
- **Template Thumbnails**: High-quality previews of all templates
- **Category Headers**: Inspiring imagery representing each template category
- **AI Generator Results**: Preview images of generated CVs/biodatas

## Accessibility
- Keyboard shortcuts overlay (Ctrl+K to open)
- High contrast mode toggle
- Focus indicators on all interactive elements
- Screen reader labels for all tools and panels

This design creates a professional, intuitive creative workspace that balances powerful functionality with approachable usability.