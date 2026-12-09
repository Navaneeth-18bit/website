# Thanal MEC — Canonical Sanity Schema Contract

> **Single Source of Truth** for independent parallel development of `studio/` (Sanity CMS v6) and `web/` (Vite + React + TypeScript).
> Both apps **must** adhere strictly to the document `_type` names, singleton `_id` values, field names, types, and query shapes defined here.

- **Sanity Project ID:** `jnfoaz0g`
- **Dataset:** `thanal`
- **API Version (recommended):** `2026-01-01` (or latest stable `YYYY-MM-DD`)

---

## 1. Conflict-Free Development Rules

1. **Contract-First:** Neither `studio/` nor `web/` may rename or reshape a field listed here without updating this document first.
2. **File Ownership:**
   - Studio agent/team edits only inside `studio/`.
   - Frontend agent/team edits only inside `web/`.
3. **Singletons Use Fixed `_id`s:** Query singletons by `_id == "<name>"` (e.g. `*[_id == "siteSettings"][0]`) rather than `_type`, and enforce them via `studio/structure/index.ts` (not a schema property).
4. **Collections Use Auto-Generated `_id`s:** Never hardcode document IDs for collection types (`coreTeam`, `eventReport`, `financialReport`, `annualReport`, `opinion`, `initiative`).
5. **Images:** Always project `asset->{ _id, url, metadata { lqip, dimensions } }` or use `@sanity/image-url` with the full `image` object (so `hotspot` and `crop` are respected). **Exception:** `upiQrCode` has `hotspot: false` and must never be cropped.
6. **Arrays:** Always project `_key` in GROQ queries and use `_key` as React's `key` prop.
7. **Null Safety on Frontend:** Every field returned from Sanity should be treated defensively on `web/` (optional chaining + static fallbacks while CMS content is being populated).
8. **Sanity v6 Studio Conventions (`studio/`):**
   - Use `defineType`, `defineField`, `defineArrayMember` from `'sanity'`.
   - Import `@sanity/icons` via subpaths **only** (root named exports fail at bundle time in `@sanity/icons` v5+): e.g. `import {CogIcon} from '@sanity/icons/Cog'`.
   - Organize schemas under `studio/schemaTypes/documents/` and `studio/schemaTypes/objects/`, and export all types in `studio/schemaTypes/index.ts`.
   - Format with `studio/package.json` Prettier config (`semi: false`, `singleQuote: true`, `bracketSpacing: false`, `printWidth: 100`).

---

## 2. Schema Inventory

### Singletons (Fixed `_id`)

| `_type` & Fixed `_id` | Purpose | Studio Icon (`@sanity/icons/*`) |
| --- | --- | --- |
| `siteSettings` | Admin config, branding, Contact Us (email, phone, Instagram, YouTube), SEO | `CogIcon` (`@sanity/icons/Cog`) |
| `donationSettings` | Dynamic UPI QR code, UPI ID, Indian bank account details, donation modal text | `CreditCardIcon` (`@sanity/icons/CreditCard`) |
| `homePage` | Homepage hero/story copy, standalone event photo slideshow, dynamic impact numbers | `HomeIcon` (`@sanity/icons/Home`) |

### Document Collections (Auto `_id`)

| `_type` | Purpose | Studio Icon (`@sanity/icons/*`) |
| --- | --- | --- |
| `coreTeam` | Core team per tenure year with drag-and-drop ordered members | `UsersIcon` (`@sanity/icons/Users`) |
| `eventReport` | Event reports with rich text + photos, event heads, and event financials | `CalendarIcon` (`@sanity/icons/Calendar`) |
| `financialReport` | Monthly financial reports with per-event breakdown, gross totals, and closing balances | `BarChartIcon` (`@sanity/icons/BarChart`) |
| `annualReport` | Annual reports published as blog articles (Portable Text + optional PDF) | `BookIcon` (`@sanity/icons/Book`) |
| `opinion` | People's opinions / testimonials rendered as cards (`name`, `photo`, `content`) | `CommentIcon` (`@sanity/icons/Comment`) |
| `initiative` | Ongoing flagship initiatives (e.g., One Day One Rupee, Pratheeksha, Food Packet Collection) | `SparklesIcon` (`@sanity/icons/Sparkles`) |

### Reusable Object Types (`studio/schemaTypes/objects/`)

| `name` | Used By |
| --- | --- |
| `bankAccount` | `donationSettings` |
| `contactInfo` | `siteSettings` |
| `socialLink` | `contactInfo` |
| `seoMetadata` | `siteSettings` |
| `captionedImage` | `richText`, `eventReport.gallery` |
| `richText` | `eventReport.body`, `annualReport.body` |
| `slideshowPhoto` | `homePage.slideshowPhotos` |
| `impactMetrics` | `homePage.impactMetrics` |
| `impactStat` | `impactMetrics.additionalStats` |
| `teamMember` | `coreTeam.members` |
| `eventHead` | `eventReport.eventHeads` |
| `eventFinancials` | `eventReport.financials` |
| `monthlyEventFinance` | `financialReport.events` |

---

## 3. Reusable Object Schemas (`studio/schemaTypes/objects/`)

### 3.1 `captionedImage` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `image` | `image` | Yes | `options: { hotspot: true }` | Photo asset |
| `alt` | `string` | Yes | `rule.required()` | Accessible alt text |
| `caption` | `string` | No | — | Optional caption shown below photo |

### 3.2 `richText` (`type: 'array'`)

Portable Text definition shared by `eventReport.body` and `annualReport.body`:
- `defineArrayMember({ type: 'block', styles: ['normal', 'h2', 'h3', 'h4', 'blockquote'], lists: ['bullet', 'number'], marks: { decorators: ['strong', 'em', 'underline'], annotations: [link] } })`
  - `link` annotation (`name: 'link'`, `type: 'object'`): `{ href: url (http/https/mailto/tel), openInNewTab: boolean }`
- `defineArrayMember({ type: 'captionedImage' })`

### 3.3 `bankAccount` (`type: 'object'`)

Indian bank account details for NEFT / IMPS / RTGS transfers:

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `accountHolderName` | `string` | Yes | `rule.required()` | Beneficiary name (e.g., `THANAL MEC`) |
| `accountNumber` | `string` | Yes | `rule.required().regex(/^[0-9]{9,18}$/)` | Account number as string (preserves leading zeros) |
| `ifscCode` | `string` | Yes | `rule.required().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/)` | 11-character Indian IFSC code (uppercase) |
| `bankName` | `string` | Yes | `rule.required()` | Bank name (e.g., `State Bank of India`) |
| `branchName` | `string` | No | — | Branch name (e.g., `Thrikkakara`) |
| `accountType` | `string` | No | `options: { list: [{ title: 'Savings', value: 'savings' }, { title: 'Current', value: 'current' }], layout: 'radio' }`, `initialValue: 'savings'` | Account type |
| `micrCode` | `string` | No | `rule.regex(/^[0-9]{9}$/)` | Optional 9-digit MICR code |

### 3.4 `socialLink` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `platform` | `string` | Yes | `rule.required()` | Platform name (e.g., `LinkedIn`, `Facebook`, `X`) |
| `url` | `url` | Yes | `rule.required().uri({ scheme: ['https', 'http'] })` | Profile URL |

### 3.5 `contactInfo` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `email` | `string` | Yes | `rule.required().email()` | Official contact email (e.g., `thanal@mec.ac.in`) |
| `phone` | `string` | Yes | `rule.required()` | Primary phone number (e.g., `+91 98765 43210`) |
| `secondaryPhone` | `string` | No | — | Optional secondary contact number |
| `address` | `text` | No | `rows: 3` | Campus / organization address |
| `instagramUrl` | `url` | No | `rule.uri({ scheme: ['https', 'http'] })` | Instagram profile URL |
| `youtubeUrl` | `url` | No | `rule.uri({ scheme: ['https', 'http'] })` | YouTube channel URL |
| `additionalSocials` | `array` | No | `of: [{ type: 'socialLink' }]` | Any extra social channels |

### 3.6 `seoMetadata` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `metaTitle` | `string` | No | `rule.max(60).warning(...)` | Default browser/OG title |
| `metaDescription` | `text` | No | `rows: 3`, `rule.max(160).warning(...)` | Default meta description |
| `ogImage` | `image` | No | `options: { hotspot: true }` | Open Graph share image (1200x630 recommended) |

### 3.7 `slideshowPhoto` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `image` | `image` | Yes | `options: { hotspot: true }`, `rule.required()` | Slideshow photo |
| `alt` | `string` | Yes | `rule.required()` | Accessible alt text |
| `caption` | `string` | No | — | Optional slide caption |
| `eventTitle` | `string` | No | — | Optional event name label on slide |
| `eventDate` | `date` | No | — | Optional event date |
| `linkedEvent` | `reference` | No | `to: [{ type: 'eventReport' }]` | Optional link to an event report (photos remain independent of event reports) |

### 3.8 `impactStat` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `label` | `string` | Yes | `rule.required()` | Display label |
| `value` | `number` | Yes | `rule.required().min(0)` | Numeric value |
| `prefix` | `string` | No | — | e.g., `₹` |
| `suffix` | `string` | No | — | e.g., `+` |

### 3.9 `impactMetrics` (`type: 'object'`)

Dynamic homepage impact counters:

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `totalCharitySpent` | `number` | Yes | `rule.required().min(0)` | Total amount spent for charity (INR ₹) |
| `foodPacketsDonated` | `number` | Yes | `rule.required().integer().min(0)` | Total number of food packets donated |
| `dialysisKitsDonated` | `number` | Yes | `rule.required().integer().min(0)` | Total number of dialysis kits donated |
| `additionalStats` | `array` | No | `of: [{ type: 'impactStat' }]` | Optional extra dynamic counters |

### 3.10 `teamMember` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `name` | `string` | Yes | `rule.required()` | Member's full name |
| `position` | `string` | Yes | `rule.required()` | Role/position (e.g., `President`, `Secretary`, `Treasurer`) |
| `photo` | `image` | Yes | `options: { hotspot: true }`, `rule.required()` | Portrait photo (with nested `alt: string` field) |
| `department` | `string` | No | — | Optional department (e.g., `CSE`, `ECE`) |
| `batch` | `string` | No | — | Optional graduation year (e.g., `2026`) |
| `linkedinUrl` | `url` | No | `rule.uri({ scheme: ['https', 'http'] })` | Optional LinkedIn URL |
| `instagramUrl` | `url` | No | `rule.uri({ scheme: ['https', 'http'] })` | Optional Instagram URL |

### 3.11 `eventHead` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `name` | `string` | Yes | `rule.required()` | Event head's name |
| `role` | `string` | No | `initialValue: 'Event Head'` | Specific role (e.g., `Lead Coordinator`, `Logistics Head`) |
| `photo` | `image` | No | `options: { hotspot: true }` | Optional photo (with nested `alt: string`) |
| `batch` | `string` | No | — | Optional class/batch |

### 3.12 `eventFinancials` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `amountSpent` | `number` | Yes | `rule.required().min(0)` | Total amount spent in INR (₹) |
| `revenue` | `number` | Yes | `rule.required().min(0)` | Total revenue / funds raised in INR (₹) |
| `profit` | `number` | Yes | `rule.required()` | Net profit / surplus in INR (₹) (`revenue - amountSpent`; may be `0` or negative for pure charity drives) |

### 3.13 `monthlyEventFinance` (`type: 'object'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `eventName` | `string` | Yes | `rule.required()` | Name of event or activity in that month |
| `eventReport` | `reference` | No | `to: [{ type: 'eventReport' }]` | Optional link to the full Event Report document |
| `revenue` | `number` | Yes | `rule.required().min(0)` | Event revenue in INR (₹) |
| `expense` | `number` | Yes | `rule.required().min(0)` | Event expense in INR (₹) |
| `profit` | `number` | Yes | `rule.required()` | Event net profit/surplus (`revenue - expense`; signed) |
| `notes` | `string` | No | — | Optional remark |

---

## 4. Singleton Document Schemas (`studio/schemaTypes/documents/`)

### 4.1 `siteSettings` (`_id: 'siteSettings'`)

Admin settings for the entire website. Organize Studio tabs with `groups`: `general`, `contact`, `seo`.

| Field | Sanity Type | Group | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- | --- |
| `siteTitle` | `string` | `general` | Yes | `rule.required()`, `initialValue: 'Thanal MEC'` | Brand name |
| `tagline` | `string` | `general` | No | `initialValue: 'To Humans, A Noble Acme Life.'` | Footer / brand tagline |
| `locationLabel` | `string` | `general` | No | `initialValue: 'MEC · KOCHI'` | Header location sub-label |
| `logo` | `image` | `general` | No | — | Site logo (fallback `/image.png`) |
| `foundedYear` | `number` | `general` | No | `rule.integer().min(2000)`, `initialValue: 2011` | Founding year |
| `footerNote` | `string` | `general` | No | — | Optional extra footer copyright/credit note |
| `announcement` | `object` | `general` | No | `{ enabled: boolean, text: string, linkUrl?: url }` | Optional top announcement banner |
| `contact` | `contactInfo` | `contact` | Yes | `rule.required()` | Contact Us details (mail, phone, Instagram, YouTube) |
| `seo` | `seoMetadata` | `seo` | No | — | Default site SEO metadata |

### 4.2 `donationSettings` (`_id: 'donationSettings'`)

Dynamic UPI QR code and Indian bank transfer details.

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `isDonationEnabled` | `boolean` | No | `initialValue: true` | Master admin toggle for donation CTA/modal |
| `heading` | `string` | No | `initialValue: 'Your kindness, in motion.'` | Donation modal / section heading |
| `description` | `text` | No | `rows: 3` | Short supporting copy |
| `upiQrCode` | `image` | Yes | `options: { hotspot: false }`, `rule.required()`, nested `alt: string` | Dynamic UPI QR code image (**no hotspot** so QR never crops) |
| `upiId` | `string` | No | — | UPI VPA ID (e.g., `thanalmec@sbi`) for copy & mobile `upi://pay` link |
| `upiPayeeName` | `string` | No | `initialValue: 'Thanal MEC'` | Payee display name for UPI deep links |
| `upiInstruction` | `string` | No | `initialValue: 'Scan with any UPI app (GPay, PhonePe, Paytm)'` | Helper text under QR |
| `bankAccount` | `bankAccount` | Yes | `rule.required()` | Indian bank transfer details |
| `suggestedAmounts` | `array` | No | `of: [{ type: 'number' }]`, `initialValue: [100, 500, 1000, 2500]` | Quick-select donation chips (₹) |
| `receiptNote` | `text` | No | `rows: 2` | Optional note on receipts / confirmation contact |

### 4.3 `homePage` (`_id: 'homePage'`)

Homepage content, standalone event photo slideshow, and dynamic impact counters. Organize Studio tabs with `groups`: `hero`, `slideshow`, `impact`, `story`.

| Field | Sanity Type | Group | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- | --- |
| `heroEyebrow` | `string` | `hero` | No | `initialValue: 'Student-powered humanitarian action'` | Eyebrow label |
| `heroHeadline` | `string` | `hero` | Yes | `rule.required()` | Main hero headline |
| `heroIntro` | `text` | `hero` | No | `rows: 3` | Hero intro paragraph |
| `heroImage` | `image` | `hero` | No | `options: { hotspot: true }`, nested `alt: string` | Hero visual image / video poster |
| `heroPreviewVideoUrl` | `url` | `hero` | No | `rule.uri({ scheme: ['https', 'http'] })` | Optional short preview video URL (do not upload large raw video to Sanity file assets) |
| `heroNote` | `string` | `hero` | No | — | Floating note text |
| `slideshowPhotos` | `array` | `slideshow` | No | `of: [{ type: 'slideshowPhoto' }]` | Standalone event photos slideshow (independent of `eventReport`) |
| `impactMetrics` | `impactMetrics` | `impact` | Yes | `rule.required()` | Dynamic homepage stats (`totalCharitySpent`, `foodPacketsDonated`, `dialysisKitsDonated`) |
| `storyEyebrow` | `string` | `story` | No | `initialValue: 'What Thanal means'` | Story section eyebrow |
| `storyHeadline` | `string` | `story` | No | — | Story section heading |
| `storyBody` | `array` | `story` | No | `of: [{ type: 'text' }]` or `richText` — use `array` of `block` (simple paragraphs) | Story paragraphs |
| `storyImage` | `image` | `story` | No | `options: { hotspot: true }`, nested `alt: string` | Story section photo |
| `storyImageCaption` | `string` | `story` | No | — | Caption overlay on story photo |

---

## 5. Collection Document Schemas (`studio/schemaTypes/documents/`)

### 5.1 `coreTeam` (`type: 'document'`)

One document per year; `members[]` array provides drag-and-drop ordering inside Studio.

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `yearLabel` | `string` | Yes | `rule.required()` | Display year (e.g., `2025–26`) |
| `startYear` | `number` | Yes | `rule.required().integer().min(2011).max(2100)` | Starting calendar year (e.g., `2025`) used for `order(startYear desc)` and uniqueness check |
| `isCurrent` | `boolean` | No | `initialValue: false` | Marks the active academic year's core team |
| `teamPhoto` | `image` | No | `options: { hotspot: true }`, nested `alt: string` | Optional group photo of the core team |
| `members` | `array` | Yes | `of: [{ type: 'teamMember' }]`, `rule.required().min(1)` | Ordered list of core team members for that year |

### 5.2 `eventReport` (`type: 'document'`)

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `title` | `string` | Yes | `rule.required()` | Event title |
| `slug` | `slug` | Yes | `options: { source: 'title', maxLength: 96 }`, `rule.required()` | URL slug (`/events/:slug`) |
| `eventDate` | `date` | Yes | `rule.required()` | Primary / start date of event |
| `endDate` | `date` | No | Must be `>= eventDate` | Optional end date for multi-day events |
| `location` | `string` | No | — | Venue / location |
| `initiative` | `reference` | No | `to: [{ type: 'initiative' }]` | Optional parent initiative |
| `summary` | `text` | Yes | `rows: 3`, `rule.required().max(260)` | Card excerpt |
| `coverImage` | `image` | Yes | `options: { hotspot: true }`, `rule.required()`, nested `alt: string` | Main event photo |
| `eventHeads` | `array` | No | `of: [{ type: 'eventHead' }]` | Event heads / coordinators |
| `financials` | `eventFinancials` | Yes | `rule.required()` | `amountSpent`, `revenue`, `profit` |
| `body` | `richText` | Yes | `rule.required()` | Event report narrative with inline photos |
| `gallery` | `array` | No | `of: [{ type: 'captionedImage' }]` | Additional event photo gallery |

### 5.3 `financialReport` (`type: 'document'`)

Monthly financial report (`year` + `month`), per-event revenue/expense/profit, gross totals, and closing balances.

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `year` | `number` | Yes | `rule.required().integer().min(2011).max(2100)` | Calendar year (e.g., `2026`) |
| `month` | `number` | Yes | `rule.required().integer().min(1).max(12)`, `options: { list: [{title:'January',value:1}, ... {title:'December',value:12}] }` | Month `1..12`; validate uniqueness of `(year, month)` via async rule |
| `slug` | `slug` | No | `options: { source: (doc) => `${doc.year}-${String(doc.month).padStart(2, '0')}` }` | Optional URL slug (e.g., `2026-03`) |
| `events` | `array` | No | `of: [{ type: 'monthlyEventFinance' }]` | Monthly breakdown of revenue, expense, and profit per event |
| `grossRevenue` | `number` | Yes | `rule.required().min(0)` | Total gross revenue for the month (₹) |
| `grossExpense` | `number` | Yes | `rule.required().min(0)` | Total gross expense for the month (₹) |
| `grossProfit` | `number` | Yes | `rule.required()` | Total gross profit / net surplus for the month (₹) |
| `closingBalanceInAccount` | `number` | Yes | `rule.required()` | Closing bank account balance at month-end (₹) |
| `closingBalanceInHand` | `number` | Yes | `rule.required()` | Closing cash-in-hand balance at month-end (₹) |
| `remarks` | `text` | No | `rows: 3` | Optional treasurer notes |
| `statementPdf` | `file` | No | `options: { accept: '.pdf' }` | Optional signed monthly statement PDF |

### 5.4 `annualReport` (`type: 'document'`)

Annual report formatted as a blog article.

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `title` | `string` | Yes | `rule.required()` | Report blog title (e.g., `Growing together`) |
| `slug` | `slug` | Yes | `options: { source: 'title', maxLength: 96 }`, `rule.required()` | URL slug (`/annual-reports/:slug`) |
| `academicYear` | `string` | Yes | `rule.required()` | Display year (e.g., `2024–25`) |
| `startYear` | `number` | Yes | `rule.required().integer().min(2011).max(2100)` | Starting year (e.g., `2024`) for `order(startYear desc)` |
| `publishedAt` | `datetime` | Yes | `rule.required()` | Publication timestamp |
| `coverImage` | `image` | No | `options: { hotspot: true }`, nested `alt: string` | Blog cover image |
| `summary` | `text` | Yes | `rows: 3`, `rule.required().max(300)` | Short summary shown on cards |
| `highlight` | `string` | No | — | Badge highlight (e.g., `12 initiatives`) |
| `isFeatured` | `boolean` | No | `initialValue: false` | Featured card highlight |
| `compiledBy` | `array` | No | `of: [{ type: 'string' }]` | Author / editorial team credits |
| `body` | `richText` | Yes | `rule.required()` | Full annual report blog content with inline photos |
| `pdfDocument` | `file` | No | `options: { accept: '.pdf' }` | Optional downloadable PDF copy |

### 5.5 `opinion` (`type: 'document'`)

Opinions by people displayed as cards.

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `name` | `string` | Yes | `rule.required()` | Person's name |
| `role` | `string` | No | — | Optional subtitle (e.g., `Volunteer`, `Alumni`, `Donor`) |
| `photo` | `image` | Yes | `options: { hotspot: true }`, `rule.required()`, nested `alt: string` | Person's photo |
| `content` | `text` | Yes | `rows: 4`, `rule.required().max(450)` | Quote / opinion text |
| `displayOrder` | `number` | No | `initialValue: 0` | Manual sort priority (ascending) |
| `isPublished` | `boolean` | No | `initialValue: true` | Visibility toggle |

### 5.6 `initiative` (`type: 'document'`)

Ongoing initiatives shown on the homepage (maps to the existing 3 cards in `web/src/App.tsx`).

| Field | Sanity Type | Required | Options / Validation | Description |
| --- | --- | --- | --- | --- |
| `title` | `string` | Yes | `rule.required()` | Initiative name |
| `slug` | `slug` | Yes | `options: { source: 'title', maxLength: 96 }`, `rule.required()` | URL slug |
| `numberLabel` | `string` | Yes | `rule.required()` | Display index (`01`, `02`, `03`) |
| `description` | `text` | Yes | `rows: 3`, `rule.required()` | Short card description |
| `image` | `image` | Yes | `options: { hotspot: true }`, `rule.required()`, nested `alt: string` | Card image |
| `accent` | `string` | No | `options: { list: ['amber', 'sage', 'forest'], layout: 'radio' }`, `initialValue: 'amber'` | Card accent token matching `web/` CSS |
| `displayOrder` | `number` | No | `initialValue: 0` | Ascending order |
| `isActive` | `boolean` | No | `initialValue: true` | Active status toggle |

---

## 6. Studio Desk Structure Contract (`studio/structure/index.ts`)

```ts
const SINGLETON_IDS = ['siteSettings', 'donationSettings', 'homePage']
```

1. Pin `siteSettings` (`documentId('siteSettings')`), `donationSettings` (`documentId('donationSettings')`), and `homePage` (`documentId('homePage')`) at the top of the Studio list.
2. Separate them with `S.divider()`.
3. List collections: `coreTeam`, `eventReport`, `financialReport`, `annualReport`, `opinion`, `initiative`.
4. Filter `SINGLETON_IDS` out of generic `S.documentTypeListItems()` and from `newDocumentOptions` so editors cannot create duplicate singleton documents.

---

## 7. Shared TypeScript Interfaces (for `web/`)

Frontend (`web/src/types/sanity.ts`) should use these exact shapes:

```ts
import type {PortableTextBlock} from '@portabletext/types'

export interface SanityImage {
  _type: 'image'
  asset: {
    _ref?: string
    _type?: 'reference'
    _id?: string
    url?: string
    metadata?: {
      lqip?: string
      dimensions?: {width: number; height: number; aspectRatio: number}
    }
  }
  hotspot?: {x: number; y: number; height: number; width: number}
  crop?: {top: number; bottom: number; left: number; right: number}
  alt?: string
}

export interface CaptionedImage {
  _key: string
  _type: 'captionedImage'
  image: SanityImage
  alt: string
  caption?: string
}

export interface BankAccount {
  accountHolderName: string
  accountNumber: string
  ifscCode: string
  bankName: string
  branchName?: string
  accountType?: 'savings' | 'current'
  micrCode?: string
}

export interface ContactInfo {
  email: string
  phone: string
  secondaryPhone?: string
  address?: string
  instagramUrl?: string
  youtubeUrl?: string
  additionalSocials?: Array<{
    _key: string
    platform: string
    url: string
  }>
}

export interface SiteSettings {
  _id: 'siteSettings'
  siteTitle: string
  tagline?: string
  locationLabel?: string
  logo?: SanityImage
  foundedYear?: number
  footerNote?: string
  announcement?: {
    enabled: boolean
    text?: string
    linkUrl?: string
  }
  contact: ContactInfo
  seo?: {
    metaTitle?: string
    metaDescription?: string
    ogImage?: SanityImage
  }
}

export interface DonationSettings {
  _id: 'donationSettings'
  isDonationEnabled: boolean
  heading?: string
  description?: string
  upiQrCode: SanityImage & {alt?: string}
  upiId?: string
  upiPayeeName?: string
  upiInstruction?: string
  bankAccount: BankAccount
  suggestedAmounts?: number[]
  receiptNote?: string
}

export interface SlideshowPhoto {
  _key: string
  image: SanityImage
  alt: string
  caption?: string
  eventTitle?: string
  eventDate?: string
  linkedEvent?: {
    _id: string
    title: string
    slug: string
  }
}

export interface ImpactMetrics {
  totalCharitySpent: number
  foodPacketsDonated: number
  dialysisKitsDonated: number
  additionalStats?: Array<{
    _key: string
    label: string
    value: number
    prefix?: string
    suffix?: string
  }>
}

export interface HomePageData {
  _id: 'homePage'
  heroEyebrow?: string
  heroHeadline: string
  heroIntro?: string
  heroImage?: SanityImage & {alt?: string}
  heroPreviewVideoUrl?: string
  heroNote?: string
  slideshowPhotos?: SlideshowPhoto[]
  impactMetrics: ImpactMetrics
  storyEyebrow?: string
  storyHeadline?: string
  storyBody?: PortableTextBlock[]
  storyImage?: SanityImage & {alt?: string}
  storyImageCaption?: string
}

export interface TeamMember {
  _key: string
  name: string
  position: string
  photo: SanityImage & {alt?: string}
  department?: string
  batch?: string
  linkedinUrl?: string
  instagramUrl?: string
}

export interface CoreTeamYear {
  _id: string
  yearLabel: string
  startYear: number
  isCurrent: boolean
  teamPhoto?: SanityImage & {alt?: string}
  members: TeamMember[]
}

export interface EventHead {
  _key: string
  name: string
  role?: string
  photo?: SanityImage & {alt?: string}
  batch?: string
}

export interface EventFinancials {
  amountSpent: number
  revenue: number
  profit: number
}

export interface EventReportSummary {
  _id: string
  title: string
  slug: string
  eventDate: string
  endDate?: string
  location?: string
  summary: string
  coverImage: SanityImage & {alt?: string}
  eventHeads?: EventHead[]
  financials: EventFinancials
  initiative?: {
    _id: string
    title: string
    slug: string
  }
}

export interface EventReportDetail extends EventReportSummary {
  body: PortableTextBlock[]
  gallery?: CaptionedImage[]
}

export interface MonthlyEventFinance {
  _key: string
  eventName: string
  revenue: number
  expense: number
  profit: number
  notes?: string
  eventReport?: {
    _id: string
    title: string
    slug: string
  }
}

export interface FinancialReport {
  _id: string
  year: number
  month: number
  slug?: string
  events?: MonthlyEventFinance[]
  grossRevenue: number
  grossExpense: number
  grossProfit: number
  closingBalanceInAccount: number
  closingBalanceInHand: number
  remarks?: string
  statementPdfUrl?: string
}

export interface AnnualReportSummary {
  _id: string
  title: string
  slug: string
  academicYear: string
  startYear: number
  publishedAt: string
  coverImage?: SanityImage & {alt?: string}
  summary: string
  highlight?: string
  isFeatured: boolean
}

export interface AnnualReportDetail extends AnnualReportSummary {
  compiledBy?: string[]
  body: PortableTextBlock[]
  pdfDocumentUrl?: string
}

export interface OpinionCard {
  _id: string
  name: string
  role?: string
  photo: SanityImage & {alt?: string}
  content: string
  displayOrder?: number
}

export interface InitiativeItem {
  _id: string
  title: string
  slug: string
  numberLabel: string
  description: string
  image: SanityImage & {alt?: string}
  accent?: 'amber' | 'sage' | 'forest'
  displayOrder?: number
}
```

---

## 8. Canonical GROQ Queries (for `web/`)

```groq
// Site Settings (Singleton)
*[_id == "siteSettings"][0]{
  _id,
  siteTitle,
  tagline,
  locationLabel,
  logo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  foundedYear,
  footerNote,
  announcement,
  contact{
    email,
    phone,
    secondaryPhone,
    address,
    instagramUrl,
    youtubeUrl,
    additionalSocials[]{ _key, platform, url }
  },
  seo{
    metaTitle,
    metaDescription,
    ogImage{ ..., asset->{ _id, url } }
  }
}

// Donation Settings (Singleton)
*[_id == "donationSettings"][0]{
  _id,
  isDonationEnabled,
  heading,
  description,
  upiQrCode{ ..., asset->{ _id, url, metadata { dimensions } } },
  upiId,
  upiPayeeName,
  upiInstruction,
  bankAccount,
  suggestedAmounts,
  receiptNote
}

// Home Page (Singleton)
*[_id == "homePage"][0]{
  _id,
  heroEyebrow,
  heroHeadline,
  heroIntro,
  heroImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  heroPreviewVideoUrl,
  heroNote,
  slideshowPhotos[]{
    _key,
    alt,
    caption,
    eventTitle,
    eventDate,
    image{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
    linkedEvent->{ _id, title, "slug": slug.current }
  },
  impactMetrics{
    totalCharitySpent,
    foodPacketsDonated,
    dialysisKitsDonated,
    additionalStats[]{ _key, label, value, prefix, suffix }
  },
  storyEyebrow,
  storyHeadline,
  storyBody,
  storyImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  storyImageCaption
}

// Core Teams (Ordered newest year first; members preserve Studio array order)
*[_type == "coreTeam"] | order(startYear desc){
  _id,
  yearLabel,
  startYear,
  isCurrent,
  teamPhoto{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  members[]{
    _key,
    name,
    position,
    department,
    batch,
    linkedinUrl,
    instagramUrl,
    photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
  }
}

// Event Reports List
*[_type == "eventReport"] | order(eventDate desc){
  _id,
  title,
  "slug": slug.current,
  eventDate,
  endDate,
  location,
  summary,
  coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  eventHeads[]{
    _key,
    name,
    role,
    batch,
    photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
  },
  financials,
  initiative->{ _id, title, "slug": slug.current }
}

// Event Report Detail ($slug)
*[_type == "eventReport" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  eventDate,
  endDate,
  location,
  summary,
  coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  eventHeads[]{
    _key,
    name,
    role,
    batch,
    photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
  },
  financials,
  initiative->{ _id, title, "slug": slug.current },
  body[]{
    ...,
    _type == "captionedImage" => {
      _key,
      _type,
      alt,
      caption,
      image{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
    }
  },
  gallery[]{
    _key,
    alt,
    caption,
    image{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
  }
}

// Financial Reports (Newest month/year first)
*[_type == "financialReport"] | order(year desc, month desc){
  _id,
  year,
  month,
  "slug": slug.current,
  events[]{
    _key,
    eventName,
    revenue,
    expense,
    profit,
    notes,
    eventReport->{ _id, title, "slug": slug.current }
  },
  grossRevenue,
  grossExpense,
  grossProfit,
  closingBalanceInAccount,
  closingBalanceInHand,
  remarks,
  "statementPdfUrl": statementPdf.asset->url
}

// Annual Reports List (Blog)
*[_type == "annualReport"] | order(startYear desc){
  _id,
  title,
  "slug": slug.current,
  academicYear,
  startYear,
  publishedAt,
  coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  summary,
  highlight,
  isFeatured
}

// Annual Report Detail ($slug)
*[_type == "annualReport" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  academicYear,
  startYear,
  publishedAt,
  coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  summary,
  highlight,
  isFeatured,
  compiledBy,
  body[]{
    ...,
    _type == "captionedImage" => {
      _key,
      _type,
      alt,
      caption,
      image{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
    }
  },
  "pdfDocumentUrl": pdfDocument.asset->url
}

// Opinions / Testimonials Cards
*[_type == "opinion" && isPublished != false] | order(displayOrder asc, _createdAt desc){
  _id,
  name,
  role,
  content,
  displayOrder,
  photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
}

// Active Initiatives
*[_type == "initiative" && isActive != false] | order(displayOrder asc, numberLabel asc){
  _id,
  title,
  "slug": slug.current,
  numberLabel,
  description,
  accent,
  displayOrder,
  image{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
}
```
