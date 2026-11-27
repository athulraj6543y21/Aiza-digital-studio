# AIZA DIGITAL STUDIO — Official Website

> **Capturing Life's Most Precious Moments. Making Memories Timeless.**  
> A premium, minimalist photography studio website specializing in newborn photography, wedding photography, and professional studio services. Built with sophisticated black-and-white aesthetics, editorial typography, large visuals, and clean layouts.

---

## Overview & Studio Specialty

Aiza Digital Studio specializes in capturing life's most precious moments through newborn photography, wedding photography, and a range of studio services. With a team of experienced photographers and the latest equipment, we ensure every moment is preserved beautifully. Whether it's a special family occasion or a professional photoshoot, Aiza Digital Studio is here to make your memories timeless.

- **Theme**: Ultra-sophisticated High-End Black & White Editorial.
- **Palette**:
  - `Black`: `#0A0A0A`
  - `White`: `#FFFFFF`
  - `Light Grey`: `#F3F3F3`
  - `Charcoal`: `#292929`
- **Typography**:
  - Headings: `Syne` (Bold, geometric display font)
  - Body: `Plus Jakarta Sans` (Neutral, crisp legibility)
  - Labels & Monospace: `Space Grotesk` (Technical studio precision)
- **Rhythm & Layout Direction**:
  1. **Black Hero Section** — Full-screen hero with bold typography, interactive 3D parallax frame, and editorial visual.
  2. **White About Section** — Two-column layout showcasing Aiza Digital Studio's specialization and core philosophy.
  3. **Black Services Section** — Numbered 01–06 photography & studio services grid.
  4. **White Portfolio Section** — Interactive category filtering (Newborn, Weddings, Studio Portraits, Family Occasions, Professional Photoshoots) and case study lightbox modal.
  5. **Black Studio Highlights & Process** — "Why Aiza Digital Studio" (Experienced Photographers, Latest Equipment, Tailored Approach, Built With Purpose) and 4-phase sequential timeline (Discover, Plan, Create, Deliver).
  6. **White Contact Section** — Functional contact form with client-side validation, direct WhatsApp chat integration, and studio coordinates.
  7. **Black Minimal Footer** — Brand signature, navigation links, social channels, and back-to-top action.

---

## Quick Start (How to Open)

### Option 1: Direct Browser Launch
Simply double-click [`index.html`](./index.html) or right-click and choose **Open with > Chrome / Edge / Safari**. Zero build tools or server setup required.

### Option 2: Local HTTP Server (Optional)
If you prefer running a local development server:
```bash
# Using npx (Node.js)
npx serve .

# Or using Python (if installed)
python -m http.server 3000
```
Then visit `http://localhost:3000`.

---

## File Structure

```text
Aiza digital studio/
├── index.html              # Clean semantic HTML5 structure & SEO metadata
├── css/
│   └── style.css           # Design tokens, fluid clamp sizing, layout, animations
├── js/
│   └── main.js             # Magnetic cursor, scrollspy, filter, modal, form validation
├── assets/
│   └── images/             # Vector fallbacks and studio assets
│       ├── hero-visual.svg
│       ├── about-studio.svg
│       ├── project-1.svg
│       ├── project-2.svg
│       ├── project-3.svg
│       ├── project-4.svg
│       ├── project-5.svg
│       └── project-6.svg
└── README.md               # Studio documentation & customization guide
```

---

## Features & Polish

1. **Interactive Case Study Lightbox**:
   - Clicking any project opens a full-screen editorial case preview with deliverables, timeline, direction, and direct inquiry link.

2. **Portfolio Category Filtering**:
   - Filter projects instantly by *Newborn*, *Weddings*, *Studio Portraits*, *Family Occasions*, and *Professional Photoshoots*.

4. **Functional Contact Form & WhatsApp Integration**:
   - Real-time input validation.
   - Saves inquiries to browser `localStorage` for redundancy.
   - Displays a confirmation banner and automatically generates a 1-click WhatsApp message link containing the client's name, email, service choice, and message text.

5. **Offline & Online Visual Fallbacks**:
   - High-definition editorial imagery served via Unsplash CDN.
   - Automated `onerror` fallback to local monochromatic SVG vector artwork if running offline.

---

## Customizing Your Own Images

To use your own studio photography:
1. Place your images in `assets/images/` (e.g. `assets/images/my-project.jpg`).
2. Open [`index.html`](./index.html) and update the `src` attribute of the corresponding `<img>` tag or the `projectDetails` object in [`js/main.js`](./js/main.js).

---

## Contact & Configuration

- **Email**: `hello@aizadigitalstudio.com`
- **WhatsApp**: `+1 (555) 019-2834`
- **Instagram**: `@aizadigitalstudio`
- **Studio Coordinates**: New York • London • Worldwide Remote

*© 2026 Aiza Digital Studio. All Rights Reserved.*
