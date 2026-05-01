# LineWatch — GEMINI.md

## Project Context

**LineWatch** is a mobile-first Digital Picket & Scab Tracker PWA for union members.
Pure HTML/CSS/JS — no build step, no framework, no backend.

## Stack
- `index.html` — full app shell with all HTML structure and 3 tab panels
- `styles.css` — complete design system: CSS variables, all component styles
- `app.js` — all state management (localStorage), data logic, and UI rendering

## Design System
- **Colors:** `--red: #c0392b`, `--red-hot: #e74c3c`, `--yellow: #f1c40f`, `--black: #0d0d0d`
- **Fonts:** Bebas Neue (headings), Inter (body) via Google Fonts CDN
- **Theme:** High-contrast dark mode, Labor Union aesthetic

## Architecture
- State stored in `AppState` object, persisted to `localStorage`
- All rendering is pure JS DOM manipulation (no virtual DOM)
- Tab switching via `switchTab(name)` — shows/hides panels
- `renderAll()` called after every state mutation

## Key Rules for Agents
1. Never add external JS libraries — vanilla only
2. Touch targets must be ≥ 48px for mobile/gloved use
3. All colors must come from CSS variables, not hardcoded hex
4. Keep the red/yellow/dark palette — no pastels, no blues
