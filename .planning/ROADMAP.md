# LineWatch — ROADMAP

## Milestone 1: MVP — Functional Picket Line Tool

### Phase 1 — A: Project Foundation & Architecture
- A1: Initialize project structure (index.html shell, styles.css, app.js), .gitignore, GEMINI.md
- A2: Define design system tokens in CSS (colors, typography, spacing, radius)

### Phase 2 — F: Core UI Layout & Navigation
- F1: Build app header (logo, live badge, strike status)
- F2: Build tab navigation component (Report / Feed / Dashboard tabs)
- F3: Build panel/section skeleton with tab-switching JS

### Phase 3 — F: Tactical Reporting Form
- F4: Incident type category dropdown
- F5: Gate/location selector dropdown
- F6: Evidence log textarea + photo upload zone (with preview)
- F7: Urgency level button group (Normal / Urgent / Critical)
- F8: Submit button + success toast animation

### Phase 4 — B: Data Layer & State Management
- B1: Define data schema for incidents (localStorage simulation)
- B2: Implement `submitReport()` — save incident to store
- B3: Seed 8-10 mock incidents on load for live feed demonstration
- B4: Implement gate pressure aggregation logic

### Phase 5 — F: Live Activity Feed
- F9: Render incident cards from data store with urgency styling
- F10: Status indicators (Active / Urgent / Critical / Verified / Resolved)
- F11: Filter chips (All / Active / Urgent / Critical / Resolved)
- F12: Verify / Resolve action buttons per card
- F13: Empty-state design when no incidents match filter

### Phase 6 — F: Solidarity Dashboard
- F14: Strike clock — live timer counting up from a set start time
- F15: Mini stats row (Total / Critical / Resolved counters)
- F16: Gate pressure heatmap bar list (gates ranked by incident count)
- F17: Incident breakdown by category (label + count + bar)

### Phase 7 — F: Call for Reinforcements Feature
- F18: Gate selector dropdown on Dashboard
- F19: "Call for Reinforcements" button — flags gate as Low Coverage
- F20: Alert banner with gate name shown after CTA fires
- F21: Gate map shows "LOW COVERAGE" badge on flagged gate

### Phase 8 — V: Polish, Mobile QA & Accessibility
- V1: Verify all touch targets ≥ 48px, font sizes readable outdoors
- V2: Verify tab switching, form submission, feed filtering all work
- V3: Cross-check design tokens — red/yellow/dark theme consistent throughout
- V4: FAB (floating action button) for Report on Feed/Dashboard panels
- V5: Final browser test — open index.html in Chrome mobile emulator

---
*Generated: 2026-05-01*
