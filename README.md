# Scroll-Driven Hero Section Animation

Interactive hero section built with `Next.js`, `Tailwind CSS`, and `GSAP`, focused on smooth introductory motion and scroll-linked animation behavior.

## Overview

This project recreates a premium scroll-reactive hero section with:
- Animated headline reveal
- Staggered metric-card intro
- Scroll-driven car movement
- Wheel rotation synchronized with motion
- Optimized transform-based animation for smooth rendering

## Tech Stack (What Each Tool Does)

- `Next.js 15`:
  React framework used for project structure, routing, bundling, and development server.
- `React 19`:
  Component model and rendering layer.
- `Tailwind CSS`:
  Utility-first styling system used for layout, spacing, typography, and responsive design.
- `GSAP`:
  Main animation engine used for timeline intro animation and motion interpolation.
- `GSAP ScrollTrigger`:
  Connects animation state to scroll progress.
- `PostCSS + Autoprefixer`:
  CSS processing pipeline used by Tailwind for cross-browser compatibility.
- `rimraf`:
  Cross-platform utility for cleaning build artifacts.

## Animation Implementation

- Intro animation:
  A GSAP timeline animates curtain reveal, headline lines, metric cards, visual container, and road lines.
- Scroll animation:
  Scroll progress is captured via `ScrollTrigger`, then interpolated in a ticker loop (`current -> target`) for smoother motion.
- Wheel motion:
  Wheel rotation is derived from horizontal delta movement of the car and includes subtle vertical bounce for realism.
- Performance:
  Motion primarily uses `transform` and `opacity` with `will-change` hints to reduce layout/reflow overhead.

## Project Structure

```text
app/
  layout.js          # Root layout and global CSS import
  page.js            # Page composition
  globals.css        # Global styles and visual polish
components/
  HeroSection.jsx    # Main hero UI + GSAP logic
assets/
  ...                # Car and wheel image assets
```

## Available Scripts

- `npm run dev`:
  Start local development server.
- `npm run build`:
  Build production output.
- `npm run start`:
  Start production server (after build).
- `npm run clean`:
  Remove generated build/output folders.

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build Verification

```bash
npm run build
```

## Troubleshooting

- If local development shows stale/missing asset behavior:
```bash
npm run clean
npm run dev
```
- Ensure only one dev server is running at a time on a given port.
