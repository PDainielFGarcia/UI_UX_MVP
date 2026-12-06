# iSLU Student Portal — Online Enrollment MVP

React + Vite + Tailwind CSS frontend MVP for irregular student online enrollment at Saint Louis University.

## Features

- Full 4-step enrollment wizard (Select Subjects → Review Prerequisites → Choose Schedule → Confirm)
- Responsive layout: desktop sidebar + mobile bottom navigation + hamburger menu
- Mock data + localStorage persistence
- Addresses prototype evaluation feedback:
  - Clear failed / INC / locked badges on subject selection
  - Live prerequisite status (no surprise locks after selection)
  - Saturday preference toggle
  - “Why this schedule?” notes on options
  - Improved contrast and touch-friendly controls
- Working schedule comparison (Options A / B / C) with weekly timetable
- Enrollment submission with reference number and progress tracker

## Stack

- React 19 + Vite
- Tailwind CSS v4
- React Router DOM
- localStorage for state

## Run locally

```bash
cd student-portal
npm install
npm run dev
```

Open the URL shown (usually http://localhost:5173).

## Project structure

```
src/
  components/Layout.jsx     # Sidebar + header + mobile nav
  data/mockData.js          # Student, subjects, schedules
  hooks/useEnrollment.js    # Context + localStorage
  lib/icons.jsx             # Lightweight SVG icons
  lib/storage.js
  pages/
    Enrollment.jsx          # Step router
    enrollment/             # Dashboard, Select, Prereq, Schedule, Confirm, Success
    Placeholder.jsx         # Other portal sections
```

## Notes

- Other sidebar pages are placeholders; only Online Enrollment is fully interactive.
- “Use recommended load (16.5 units)” selects the sample walkthrough subjects from the prototype.
- After Confirm, data is saved to localStorage so a refresh keeps the submitted state. Clear site data to reset.
