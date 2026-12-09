# Project Brief — Thanal MEC Website

## Overview

Official website and CMS for **Thanal MEC**, the student-led humanitarian organization at Government Model Engineering College, Thrikkakara, Kochi.

## Repository Architecture

- `web/` — Public-facing frontend (Vite, React 18, TypeScript, Tailwind CSS). Currently contains the initial single-file landing page in `web/src/App.tsx` with static placeholder data.
- `studio/` — Sanity Studio v6 (React 19, TypeScript) configured for project ID `jnfoaz0g` and dataset `thanal`. `studio/schemaTypes/index.ts` is currently empty.
- `SANITY_SCHEMA.md` — Canonical Sanity schema contract, Desk Structure rules, TypeScript interfaces, and GROQ queries shared by `studio/` and `web/` so both apps can be developed independently without conflicts.

## Planned CMS-Backed Features

1. **Site Settings (`siteSettings` singleton):** Branding, tagline, Contact Us details (email, phone, Instagram, YouTube), announcement banner, and default SEO metadata.
2. **Donations (`donationSettings` singleton):** Dynamic UPI QR code, UPI ID, Indian bank account transfer details (beneficiary name, account number, IFSC, bank, branch), and suggested amounts.
3. **Home Page (`homePage` singleton):** Hero/story content, standalone event photo slideshow, and dynamic impact counters (total charity amount spent, food packets donated, dialysis kits donated).
4. **Core Team (`coreTeam`):** Year-wise core team documents with drag-and-drop ordered member cards (photo, name, position).
5. **Event Reports (`eventReport`):** Rich text narrative with inline photos and gallery, event heads, and event financials (amount spent, revenue, profit).
6. **Financial Reports (`financialReport`):** Monthly reports by year with per-event revenue/expense/profit, monthly gross totals, and closing balances (bank account and cash in hand).
7. **Annual Reports (`annualReport`):** Blog-style annual reports with Portable Text body and optional PDF download.
8. **Opinions (`opinion`):** People's opinion/testimonial cards (name, photo, content).
9. **Initiatives (`initiative`):** Ongoing flagship initiatives displayed on the homepage and linked from event reports.

## Next Steps

- Implement `studio/schemaTypes/` and `studio/structure/` per `SANITY_SCHEMA.md`.
- Wire `web/` to Sanity (`@sanity/client`, `@sanity/image-url`, `@portabletext/react`) using the TypeScript types and GROQ queries in `SANITY_SCHEMA.md`.
