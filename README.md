# Full-Stack Developer Take-Home Test

## Overview

**RealVue Analytics** is a real estate marketing dashboard built with:

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend**: Express + TypeScript + PostgreSQL
- **Infrastructure**: Docker Compose

The app lets marketing teams view property listings, track campaign performance, and manage customer inquiries. However, it has several bugs and performance issues.

## Getting Started

```bash
docker-compose up --build
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **PostgreSQL**: localhost:5432 (user: `appuser`, password: `apppass`, db: `realestate`)

To tear down:

```bash
docker-compose down -v
```

## Your Tasks (1.5 - 2 hours)

Quality over quantity. It is better to do fewer tasks well than to rush through all of them.

---

### Task 1: Fix Bugs (~40 min)

The app has bugs across frontend and backend. Find and fix them:

1. **Inquiry submission** — The "Send Inquiry" form can be submitted empty, allows double-click duplicates, and shows no feedback on success/failure. The leads count on the property doesn't always update correctly.

2. **Price filter** — Filtering properties by price range via the API returns incorrect results.

3. **Stats display** — Some numbers on the stats overview appear wrong or display as NaN.

**Hint**: Check how PostgreSQL returns aggregate values and how the frontend handles them.

---

### Task 2: Fix Performance (~30 min)

The property listing page feels sluggish:

1. Type in the search bar — notice the lag.
2. Check the React DevTools Profiler to see what re-renders on each keystroke.
3. Consider whether the page needs to be a client component at all.

Fix the performance issues using appropriate React and Next.js patterns.

---

### Task 3: Add a Feature (~30 min)

Add a **"Property Comparison"** feature:

- User can select 2-3 properties via checkboxes.
- A "Compare" button appears when 2+ properties are selected.
- Clicking it shows a side-by-side comparison of: price, area (sqft), bedrooms, location, leads, and views.
- Keep it simple — a modal or a new section on the page is fine.

---

## What to Deliver

1. Your modified codebase (zip or forked repo).
2. A `CHANGES.md` file explaining:
   - What bugs you found, what caused them, and how you fixed them.
   - What performance issues you found and how you optimized them.
   - How you built the comparison feature and any trade-offs you made.
3. The app must still run with `docker-compose up --build`.

## Evaluation Criteria

| Area | Weight |
|------|--------|
| Bug fixes are correct and complete | 40% |
| Performance improvements are real, not cosmetic | 30% |
| Comparison feature works cleanly | 20% |
| Code quality and explanation in CHANGES.md | 10% |

Good luck!
