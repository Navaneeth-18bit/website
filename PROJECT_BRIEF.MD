# Project Brief — Thanal MEC Website

## Overview

Official website and CMS for **Thanal MEC**, the student-led humanitarian organization at Government Model Engineering College, Thrikkakara, Kochi.

## Repository Architecture

- `web/` — Public-facing frontend (Vite, React 18, TypeScript, Tailwind CSS, React Router v6) connected to Sanity (`jnfoaz0g` / `thanal`) via `@sanity/client`, `@sanity/image-url`, and `@portabletext/react`.
  - Routes:
    - `/` (`HomePage`) — Dynamic hero slideshow (`slideshowMedia`), dynamic impact numbers (`ImpactSection`), static story & initiatives sections, dynamic opinion cards (`MessagesSection`), gallery, recent events, core members preview, latest monthly finances (`FinancesSection`), latest annual report blogs (`ReportsSection`), and dynamic contact details (`ContactSection`).
    - `/core-team` (`CoreTeamPage`) — Year-filtered core team directory preserving Studio member ordering.
    - `/events` (`EventsPage`) & `/events/:slug` (`EventDetailPage`) — Event reports list and detail articles with event heads, financials (`amountSpent`, `revenue`, `profit`), and rich text content with photos.
    - `/finances` (`FinancesPage`) — Monthly financial transparency reports (per-event revenue/expense/profit, gross totals, closing bank & cash-in-hand balances).
    - `/reports` (`ReportsPage`) & `/reports/annual/:slug` (`AnnualReportDetailPage`) — Annual reports blog list and full article reader.
  - Global `DonationModal` displays dynamic UPI QR code, copyable UPI ID / `upi://pay` link, and Indian bank account details, respecting `siteSettings.donationsEnabled`.
- `studio/` — Sanity Studio v6 (React 19, TypeScript) configured for project ID `jnfoaz0g` and dataset `thanal` with all singleton/collection schemas in `studio/schemaTypes/` and custom Desk Structure in `studio/structure.ts`.
- `SANITY_SCHEMA.md` — Canonical Sanity schema contract synchronized with `studio/` and `web/`.
