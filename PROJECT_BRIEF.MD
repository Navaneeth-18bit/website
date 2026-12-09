# Project Brief — Thanal MEC Website

## Overview

Official website and CMS for **Thanal MEC**, the student-led humanitarian organization at Government Model Engineering College, Thrikkakara, Kochi.

## Repository Architecture

- `web/` — Public-facing frontend (Vite, React 18, TypeScript, Tailwind CSS). Static site copy (hero, story, initiatives, footer, SEO) remains in `web/` code.
- `studio/` — Sanity Studio v6 (React 19, TypeScript) configured for project ID `jnfoaz0g` and dataset `thanal`, with schemas organized under `studio/schemaTypes/` and the desk structure in `studio/structure.ts`.
- `SANITY_SCHEMA.md` — Minimal, non-tech-friendly canonical Sanity schema contract shared by `studio/` and `web/` so both apps can be developed independently without conflicts.

## CMS-Managed Content (Minimal Scope)

1. **`siteSettings` (singleton):** Admin toggles (`siteTitle`, `donationsEnabled`, `announcementText`) and Contact Us (`email`, `phone`, `instagramUrl`, `youtubeUrl`).
2. **`donationSettings` (singleton):** Dynamic `upiQrCode`, optional `upiId`, and Indian `bankAccount` details (`accountHolderName`, `accountNumber`, `ifscCode`, `bankName`, `branchName`, `accountType`).
3. **`homePage` (singleton):** Reorderable `slideshowMedia[]` with photos or video links, dynamic impact numbers, and editable labels (`totalCharitySpentLabel`, `foodPacketsDonatedLabel`, `dialysisKitsDonatedLabel`).
4. **`coreTeam`:** Year-wise core team documents (`year`, `startYear`, `isCurrent`) with drag-and-drop ordered `members[]` references to per-year `teamMember` documents (`name`, `position`, `photo`), created from each year's roster.
5. **`eventReport`:** Rich text `content` with inline photos, `eventHeads[]` selectable from core-team members or entered as outside members, and financials (`amountSpent` and `revenue` optional; `profit` required).
6. **`financialReport`:** Monthly reports (`year`, `month`), per-event `events[]` (`eventName`, optional `revenue`, optional `expense`, `profit`), gross totals, and closing balances (`closingBalanceInAccount`, `closingBalanceInHand`).
7. **`annualReport`:** Blog-style annual reports (`title`, `slug`, `year`, `publishedAt`, optional `coverImage`/`summary`, rich text `content`).
8. **`opinion`:** People's opinion cards (`name`, optional `designation`, `photo`, `content`).

## Next Steps

- Wire `web/` to Sanity (`@sanity/client`, `@sanity/image-url`, `@portabletext/react`) using the TypeScript types and GROQ queries in `SANITY_SCHEMA.md`, keeping static page copy in `web/`.
