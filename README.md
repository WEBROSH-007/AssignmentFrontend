# Portfolio Website

A modern portfolio site built with Next.js featuring interactive 3D elements and smooth animations.

## Quick Start

Clone and install dependencies:
```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to see the site.

## What I Built

This is a personal portfolio site showcasing my work as a Full Stack Developer. The main focus was creating a visually engaging experience that still performs well across different devices.

### Key Features
- **Interactive 3D Scene**: Floating icosahedron built with Three.js that responds to scroll position
- **Smooth Animations**: GSAP-powered transitions with scroll triggers for section reveals
- **Custom Cursor**: Mouse-following cursor effect for desktop users
- **Responsive Design**: Mobile-first approach with fluid typography using clamp()

### Technical Decisions

**Next.js 16** - Chose the latest version for React 19 support and improved performance features.

**Three.js + React Three Fiber** - Direct Three.js implementation rather than R3F for better control over the 3D scene and animations. The icosahedron uses emissive materials for that cyberpunk glow effect.

**GSAP ScrollTrigger** - Went with GSAP over Framer Motion because I needed precise scroll-based animations. The timeline system makes it easier to coordinate complex animation sequences.

**Tailwind CSS** - Using Tailwind 4 with the new CSS-first approach. Custom properties for the color scheme and responsive utilities for the fluid layouts.

**Client-side rendering** - The entire app is client-side to support the interactive elements and animations. Added proper `'use client'` directives where needed.

## Performance Considerations

- **Reduced motion support**: All animations respect `prefers-reduced-motion` for accessibility
- **Optimized Three.js**: Capped pixel ratio at 2 to prevent performance issues on high-DPI displays
- **Minimal bundle size**: Only importing specific GSAP plugins and Three.js modules needed
- **Responsive loading**: Different animation complexity based on screen size

The site should run smoothly on most modern devices. Tested on mobile and performance is solid.

## Asset Credits

No external assets used - all graphics are either code-generated (Three.js geometry) or SVG icons from Next.js defaults. The Orbitron font is loaded via Google Fonts through Next.js font optimization.

## Build & Deploy

```bash
npm run build
npm start
```

Standard Next.js deployment - should work on Vercel, Netlify, or any platform supporting Node.js.
