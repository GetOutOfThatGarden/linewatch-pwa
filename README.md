# LineWatch

A mobile-first **Digital Picket & Scab Tracker PWA for union members** - log incidents on the line, see a feed, a dashboard, and request reinforcements. Works offline, no backend.

## Stack

Pure HTML/CSS/JS PWA - no build step, no framework.

| File | Purpose |
| --- | --- |
| `index.html` | App shell with 3 tab panels |
| `styles.css` | Design system (CSS variables, components) |
| `app.js` | State (localStorage), data logic, UI rendering |
| `GEMINI.md` | Agent context for this repo |

Incidents are stored locally as `{ id, category, gate, notes, photoUrl, urgency, status, timestamp }` - nothing leaves the device.

## Run

Open `index.html` in a browser, or serve the folder with any static server and install it as a PWA.

---

Free and open source. If it helped you, a ⭐ helps others find it - or support the work:

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/GetOutOfThatGarden)
