# LineWatch — Digital Picket & Scab Tracker

## What This Is

LineWatch is a mobile-first progressive web app for union members to document strike-breaking activity, coordinate picket line presence, and monitor gate coverage in real time. It is designed to be used on-site at a physical picket line — in the rain, with gloves on, under pressure.

## Core Value

**The line holds when members can see, report, and respond to threats faster than the employer can exploit them.**

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Tactical Reporting Form — category, gate, evidence text, photo upload, urgency level
- [ ] Live Activity Feed — scrolling incident list with status indicators (Active / Verified / Resolved)
- [ ] Solidarity Dashboard — strike clock, gate pressure map, incident breakdown by category
- [ ] Call for Reinforcements — flag a gate as Low Coverage and broadcast alert to all members
- [ ] High-contrast Labor Union dark-mode UI (Deep Red, Bold Yellow, Dark backgrounds)
- [ ] Large "gloves-on" touch targets (min 48px), optimized for outdoor mobile use
- [ ] Simulated real-time data (no backend required for v1 — seeded mock incidents)

### Out of Scope

- User authentication / accounts — adds friction at the picket line; out of scope for v1
- Real backend / database — pure frontend with localStorage simulation for buildathon
- Push notifications — requires service workers + backend; deferred to v2
- Map API integration — cost/complexity; pressure map is a visual list/heatmap, not a real map

## Context

- **Environment:** Buildathon-4 — pure HTML/CSS/JS, no framework unless needed
- **Platform:** Mobile-first PWA aesthetic; runs in browser on any phone
- **Audience:** Union members who may be outdoors, on mobile, wearing work gloves
- **Aesthetic:** Tactical, high-contrast, urgent — "labor union newsprint" meets modern dark UI
- **Design precedents:** UAW/Teamsters branding, emergency alert UIs, tactical dashboards

## Constraints

- **Tech Stack:** Vanilla HTML, CSS (no Tailwind), JavaScript — no build step required
- **Runtime:** Must run as a standalone `index.html` (open in browser or serve locally)
- **Performance:** Must feel instant on mobile — no heavy libraries
- **Fonts:** Google Fonts (Bebas Neue + Inter) — already available via CDN

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| No backend, localStorage simulation | Buildathon scope, no infra needed | — Pending |
| Vanilla JS over React/Vue | Zero build step, instantly openable | — Pending |
| Tab-based navigation (Report / Feed / Dashboard) | Natural mobile patterns, touch-friendly | — Pending |
| Mock seeded incidents on load | Demonstrates live feed without real users | — Pending |

---
*Last updated: 2026-05-01 after project initialization*
