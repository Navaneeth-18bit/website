# Thanal MEC — Minimal Sanity Schema Contract

> **Single Source of Truth** for independent parallel development of `studio/` (Sanity CMS v6) and `web/` (Vite + React + TypeScript).
> Designed specifically to keep **non-dynamic UI copy in `web/`** and expose **only what non-technical editors need to manage** in Sanity Studio.

- **Sanity Project ID:** `jnfoaz0g`
- **Dataset:** `thanal`
- **API Version (recommended):** `2026-01-01`

---

## 1. Design Principles & Conflict-Free Rules

1. **Minimal & Non-Tech Friendly:**
   - Static website copy (hero text, story section, footer, SEO tags, campus address) stays in `web/` code — **not** in Sanity. Homepage impact-number labels are editable CMS fields as specified below. The Initiatives section is a curated, ordered list of existing Event Reports.
   - Do **not** force `alt` text inputs on every image in Studio; `web/` derives accessible `alt` text from `title`, `name`, `caption`, or a sensible fallback.
   - Add clear `description` helper hints in Studio (e.g., `"Click Generate after typing the title"`, `"Drag to reorder members"`).
   - Add clean `preview` configs so editors see readable labels (e.g., `"March 2026"`, `"2025–26 • Current"`).
2. **Contract-First:** Neither `studio/` nor `web/` may rename or reshape any `_type`, singleton `_id`, or field name defined below without updating this file first.
3. **File Ownership:**
   - `studio/` edits only inside `studio/`.
   - `web/` edits only inside `web/`.
4. **Singletons vs Collections:**
   - Query singletons by fixed `_id`: `*[_id == "siteSettings"][0]`, `*[_id == "donationSettings"][0]`, `*[_id == "homePage"][0]`, `*[_id == "gallery"][0]`, and `*[_id == "initiatives"][0]`.
   - Let Sanity auto-generate `_id` for all collection documents (`coreTeam`, `eventReport`, `financialReport`, `annualReport`, `opinion`).
5. **Images & Arrays:**
   - Always project `_key` for array items and use `_key` as React's `key`.
   - Keep `hotspot: false` on `upiQrCode` so the QR code is never cropped.
6. **Sanity v6 Studio Conventions (`studio/`):**
   - Use `defineType`, `defineField`, `defineArrayMember` from `'sanity'`.
   - Import `@sanity/icons` via subpaths **only** (root named exports fail at bundle time in `@sanity/icons` v5+), e.g. `import {CogIcon} from '@sanity/icons/Cog'`.
   - Place schemas in `studio/schemaTypes/documents/` and `studio/schemaTypes/objects/`, and export all of them in `studio/schemaTypes/index.ts`.
   - Format with `studio/package.json` Prettier config (`semi: false`, `singleQuote: true`, `bracketSpacing: false`, `printWidth: 100`).

---

## 2. Schema Inventory

### Singletons (Fixed `_id`)

| `_type` & Fixed `_id` | What Editors Manage                                                                   | Studio Icon (`@sanity/icons/*`)               |
| --------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------- |
| `siteSettings`        | Admin toggles + Contact Us (email, phone, Instagram, YouTube)                         | `CogIcon` (`@sanity/icons/Cog`)               |
| `donationSettings`    | Dynamic UPI QR code + Indian bank account details                                     | `CreditCardIcon` (`@sanity/icons/CreditCard`) |
| `homePage`            | Standalone event photo/video slideshow + 3 dynamic impact numbers and editable labels | `HomeIcon` (`@sanity/icons/Home`)             |
| `gallery`             | Ordered photo and video gallery                                                       | `ImageIcon` (`@sanity/icons/Image`)           |
| `initiatives`         | Ordered selection of notable Event Reports                                            | `StarIcon` (`@sanity/icons/Star`)             |

### Document Collections (Auto `_id`)

| `_type`           | What Editors Manage                                                                       | Studio Icon (`@sanity/icons/*`)           |
| ----------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------- |
| `coreTeam`        | Core team per year with drag-and-drop ordered members                                     | `UsersIcon` (`@sanity/icons/Users`)       |
| `teamMember`      | Individual core-team member for year rosters and event-head selection                     | `UsersIcon` (`@sanity/icons/Users`)       |
| `eventReport`     | Event reports (rich content with photos, event heads, spent/revenue/profit)               | `CalendarIcon` (`@sanity/icons/Calendar`) |
| `financialReport` | Monthly financial reports (year/month, per-event figures, gross totals, closing balances) | `BarChartIcon` (`@sanity/icons/BarChart`) |
| `annualReport`    | Annual reports published as blog posts                                                    | `BookIcon` (`@sanity/icons/Book`)         |
| `opinion`         | People's opinion cards (`name`, optional `designation`, `photo`, `content`)               | `CommentIcon` (`@sanity/icons/Comment`)   |

### Reusable Object / Array Types (`studio/schemaTypes/objects/`)

| `name`                | Used By                                               |
| --------------------- | ----------------------------------------------------- |
| `bankAccount`         | `donationSettings`                                    |
| `slideshowItem`       | `homePage.slideshowMedia`                             |
| `galleryItem`         | `gallery.items`                                       |
| `eventHead`           | Outside-core-team entries in `eventReport.eventHeads` |
| `monthlyEventFinance` | `financialReport.events`                              |
| `richText`            | `eventReport.content`, `annualReport.content`         |

---

## 3. Reusable Object Schemas (`studio/schemaTypes/objects/`)

### 3.1 `richText` (`type: 'array'`)

Simple rich-text editor for non-tech editors (used in `eventReport.content` and `annualReport.content`):

- `defineArrayMember({ type: 'block', styles: ['normal', 'h2', 'h3', 'blockquote'], lists: ['bullet', 'number'], marks: { decorators: ['strong', 'em'], annotations: [link] } })`
  - `link`: `{ name: 'link', type: 'object', fields: [{ name: 'href', title: 'URL', type: 'url' }] }`
- `defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [defineField({ name: 'caption', type: 'string', title: 'Photo Caption (optional)' })] })`

### 3.2 `bankAccount` (`type: 'object'`)

Indian bank transfer details:

| Field               | Sanity Type | Required | Studio Hint / Validation                                                                                                                          |
| ------------------- | ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `accountHolderName` | `string`    | Yes      | `rule.required()` — e.g. `THANAL MEC`                                                                                                             |
| `accountNumber`     | `string`    | Yes      | `rule.required().regex(/^[0-9]{9,18}$/)` — stored as text to keep leading zeros                                                                   |
| `ifscCode`          | `string`    | Yes      | `rule.required().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/)` — 11-character IFSC (e.g. `SBIN0070261`)                                                        |
| `bankName`          | `string`    | Yes      | `rule.required()` — e.g. `State Bank of India`                                                                                                    |
| `branchName`        | `string`    | No       | e.g. `Thrikkakara`                                                                                                                                |
| `accountType`       | `string`    | No       | `options: { list: [{ title: 'Savings', value: 'savings' }, { title: 'Current', value: 'current' }], layout: 'radio' }`, `initialValue: 'savings'` |

### 3.3 `slideshowItem` (`type: 'object'`)

Each homepage slideshow item can be a photo or a video. The `mediaType` choice controls which media field is shown.

| Field       | Sanity Type | Required   | Studio Hint / Validation                                                                             |
| ----------- | ----------- | ---------- | ---------------------------------------------------------------------------------------------------- |
| `mediaType` | `string`    | No         | Radio choice: `photo` or `video`; defaults to `photo`                                                |
| `image`     | `image`     | For photos | Shown for photo items only; `options: { hotspot: true }`; required when `mediaType` is `photo`       |
| `videoUrl`  | `url`       | For videos | Shown for video items only; public YouTube, Vimeo, or MP4 link; required when `mediaType` is `video` |
| `caption`   | `string`    | No         | Optional short caption shown on the slide                                                            |

### 3.4 `eventHead` (`type: 'object'`)

Used for an event head or coordinator who is not in the core team.

| Field   | Sanity Type | Required | Studio Hint / Validation                         |
| ------- | ----------- | -------- | ------------------------------------------------ |
| `name`  | `string`    | Yes      | `rule.required()` — Person’s name                |
| `photo` | `image`     | No       | `options: { hotspot: true }` — optional portrait |

### 3.5 `monthlyEventFinance` (`type: 'object'`)

| Field       | Sanity Type | Required | Studio Hint / Validation                                                       |
| ----------- | ----------- | -------- | ------------------------------------------------------------------------------ |
| `eventName` | `string`    | No       | Optional name of the event/activity                                            |
| `revenue`   | `number`    | No       | `rule.min(0)` — Amount in ₹; leave blank if the event did not generate revenue |
| `expense`   | `number`    | No       | `rule.min(0)` — Amount in ₹; leave blank if the event did not have expenses    |
| `profit`    | `number`    | No       | Net profit/surplus in ₹; can be `0` or negative                                |

### 3.6 `galleryItem` (`type: 'object'`)

One ordered item in the Gallery singleton. Editors choose whether to add a photo or a video; the matching media field is shown. Videos use public links from YouTube, Vimeo, or a hosted MP4/WebM/Ogg file. Do not upload video files to Sanity.

| Field       | Sanity Type | Required   | Studio Hint / Validation                                                                                          |
| ----------- | ----------- | ---------- | ----------------------------------------------------------------------------------------------------------------- |
| `mediaType` | `string`    | No         | Radio choice: `photo` or `video`; defaults to `photo`                                                             |
| `image`     | `image`     | For photos | Shown for photo items only; `options: { hotspot: true }`; required when `mediaType` is `photo`                    |
| `videoUrl`  | `url`       | For videos | Shown for video items only; HTTPS YouTube, Vimeo, or MP4/WebM/Ogg URL; required and restricted to supported links |
| `caption`   | `string`    | No         | Optional short description shown with this gallery item                                                           |

---

## 4. Singleton Document Schemas (`studio/schemaTypes/documents/`)

### 4.1 `siteSettings` (`_id: 'siteSettings'`)

Admin settings & Contact Us details.

| Field              | Sanity Type | Required | Studio Hint / Validation                                            |
| ------------------ | ----------- | -------- | ------------------------------------------------------------------- |
| `siteTitle`        | `string`    | No       | `initialValue: 'Thanal MEC'`                                        |
| `donationsEnabled` | `boolean`   | No       | `initialValue: true` — Turn off to temporarily hide/pause donations |
| `announcementText` | `string`    | No       | Optional short notice banner (leave empty to hide)                  |
| `email`            | `string`    | No       | `rule.email()` — Contact email (e.g. `thanal@mec.ac.in`)            |
| `phone`            | `string`    | No       | Contact phone number                                                |
| `instagramUrl`     | `url`       | No       | `rule.uri({ scheme: ['https', 'http'] })`                           |
| `youtubeUrl`       | `url`       | No       | `rule.uri({ scheme: ['https', 'http'] })`                           |

> Tip for Studio UX: Group `email`, `phone`, `instagramUrl`, `youtubeUrl` inside a `"Contact Us"` `fieldset` so they appear neatly together.

### 4.2 `donationSettings` (`_id: 'donationSettings'`)

Dynamic UPI QR code and Indian bank account details.

| Field         | Sanity Type   | Required | Studio Hint / Validation                                                   |
| ------------- | ------------- | -------- | -------------------------------------------------------------------------- |
| `upiQrCode`   | `image`       | No       | `options: { hotspot: false }` — Upload the current UPI QR code image       |
| `upiId`       | `string`      | No       | Optional UPI ID (e.g. `thanalmec@sbi`) so donors can copy or tap to pay    |
| `bankAccount` | `bankAccount` | No       | Indian bank transfer details; its account fields are required when entered |

### 4.3 `homePage` (`_id: 'homePage'`)

Dynamic homepage event slideshow and charity impact numbers. Each impact number has an editable display label.

| Field                      | Sanity Type | Required | Studio Hint / Validation                                                                           |
| -------------------------- | ----------- | -------- | -------------------------------------------------------------------------------------------------- |
| `slideshowMedia`           | `array`     | No       | `of: [{ type: 'slideshowItem' }]` — Reorderable event photos and videos for the homepage slideshow |
| `totalCharitySpentLabel`   | `string`    | No       | `initialValue: 'Total amount spent for charity'` — Editable label for the charity total            |
| `totalCharitySpent`        | `number`    | No       | `rule.min(0)` — Total amount spent for charity (₹)                                                 |
| `foodPacketsDonatedLabel`  | `string`    | No       | `initialValue: 'Food packets donated'` — Editable label for the food-packet total                  |
| `foodPacketsDonated`       | `number`    | No       | `rule.integer().min(0)` — Number of food packets donated                                           |
| `dialysisKitsDonatedLabel` | `string`    | No       | `initialValue: 'Dialysis kits donated'` — Editable label for the dialysis-kit total                |
| `dialysisKitsDonated`      | `number`    | No       | `rule.integer().min(0)` — Number of dialysis kits donated                                          |

> Tip for Studio UX: Put the six value and label fields inside an `"Impact Numbers"` `fieldset` so editors can update each figure and its title together.

### 4.4 `gallery` (`_id: 'gallery'`)

One simple Gallery page for photos and videos. Editors add a photo or paste a public video link for each item, then drag the list to choose its order. The Studio shows only the media field needed for the selected item type.

| Field   | Sanity Type | Required | Studio Hint / Validation                                                                             |
| ------- | ----------- | -------- | ---------------------------------------------------------------------------------------------------- |
| `items` | `array`     | No       | `of: [{ type: 'galleryItem' }]` — Add photos or supported video links; drag items to set their order |

### 4.5 `initiatives` (`_id: 'initiatives'`)

An ordered selection of notable events. Editors choose reports that already exist under Event Reports, then drag them into the order they should appear in the Initiatives section. Event content is not duplicated.

| Field            | Sanity Type | Required | Studio Hint / Validation                                                                                                               |
| ---------------- | ----------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `featuredEvents` | `array`     | No       | `of: [{ type: 'reference', to: [{ type: 'eventReport' }] }]`, unique references — Choose existing Event Reports and drag to order them |

> In Studio, create or update the event first under **Event Reports**, then open **Initiatives** and select it. The reference picker does not create new event reports.

---

## 5. Collection Document Schemas (`studio/schemaTypes/documents/`)

### 5.1 `teamMember` (`type: 'document'`)

One member document per person per academic year. Editors create a member from the Core Team roster and add that reference to the year’s ordered `members[]` list. Event reports can then select the same member by reference.

| Field      | Sanity Type | Required | Studio Hint / Validation                         |
| ---------- | ----------- | -------- | ------------------------------------------------ |
| `name`     | `string`    | Yes      | `rule.required()` — Person’s name                |
| `position` | `string`    | No       | Role, e.g. `President`, `Secretary`, `Treasurer` |
| `photo`    | `image`     | No       | `options: { hotspot: true }`                     |

### 5.2 `coreTeam` (`type: 'document'`)

One document per year; `members[]` array supports drag-and-drop ordering directly in Studio.

| Field       | Sanity Type | Required | Studio Hint / Validation                                                                         |
| ----------- | ----------- | -------- | ------------------------------------------------------------------------------------------------ |
| `year`      | `string`    | No       | Display year (e.g. `2025–26`)                                                                    |
| `startYear` | `number`    | No       | `rule.integer().min(2011).max(2100)` — Starting year (e.g. `2025`) for newest-first sorting      |
| `isCurrent` | `boolean`   | No       | `initialValue: false` — Toggle on for the active year's core team                                |
| `members`   | `array`     | No       | `of: [{ type: 'reference', to: [{ type: 'teamMember' }] }]` — Select members and drag to reorder |

### 5.3 `eventReport` (`type: 'document'`)

Reports can be chosen in the `initiatives.featuredEvents` list. That list controls which notable events appear there and their order; no extra copy of an event report is needed.

| Field         | Sanity Type | Required | Studio Hint / Validation                                                                                             |
| ------------- | ----------- | -------- | -------------------------------------------------------------------------------------------------------------------- |
| `title`       | `string`    | No       | Event name                                                                                                           |
| `slug`        | `slug`      | Yes      | `options: { source: 'title', maxLength: 96 }`, `rule.required()` — Helper: `"Click Generate to create the page URL"` |
| `eventDate`   | `date`      | No       | Date of the event                                                                                                    |
| `coverImage`  | `image`     | No       | `options: { hotspot: true }` — Main photo shown on event cards                                                       |
| `eventHeads`  | `array`     | No       | Choose a `teamMember` reference or add an `eventHead` object for someone outside the core team                       |
| `amountSpent` | `number`    | No       | `rule.min(0)` — Total amount spent (₹); leave blank when the event had no expense                                    |
| `revenue`     | `number`    | No       | `rule.min(0)` — Total revenue/funds raised (₹); leave blank when the event raised no funds                           |
| `profit`      | `number`    | No       | Net profit/surplus (₹); may be `0` or negative                                                                       |
| `content`     | `richText`  | No       | Event report write-up with inline photos                                                                             |

> Tip for Studio UX: Put `amountSpent`, `revenue`, `profit` in an `"Event Financials (₹)"` `fieldset`.

### 5.4 `financialReport` (`type: 'document'`)

Monthly report with per-event breakdown, gross totals, and closing balances.

| Field                     | Sanity Type | Required | Studio Hint / Validation                                                                                              |
| ------------------------- | ----------- | -------- | --------------------------------------------------------------------------------------------------------------------- |
| `year`                    | `number`    | Yes      | `rule.required().integer().min(2011).max(2100)` — e.g. `2026`                                                         |
| `month`                   | `number`    | Yes      | `rule.required().integer().min(1).max(12)`, dropdown `January (1)` – `December (12)`; validate unique `(year, month)` |
| `events`                  | `array`     | No       | `of: [{ type: 'monthlyEventFinance' }]` — Revenue, expense, and profit of each event in this month                    |
| `grossRevenue`            | `number`    | No       | Automatically totals event revenue; turn on its manual option before entering a saved override                        |
| `grossExpense`            | `number`    | No       | Automatically totals event expenses; turn on its manual option before entering a saved override                       |
| `grossProfit`             | `number`    | No       | Automatically calculated as gross revenue minus gross expense; manual overrides are retained                          |
| `closingBalanceInAccount` | `number`    | No       | Closing balance in bank account (₹)                                                                                   |
| `closingBalanceInHand`    | `number`    | No       | Closing cash in hand (₹)                                                                                              |

`grossRevenueManual`, `grossExpenseManual`, and `grossProfitManual` are editor checkboxes beside the gross totals. Turn one on before entering an override; turn it off to resume automatic calculation. Existing reports with a saved total and no checkbox value are preserved as manual totals.

> Tip for Studio UX: Group `grossRevenue`, `grossExpense`, `grossProfit` in a `"Gross Totals (₹)"` `fieldset` and `closingBalanceInAccount`, `closingBalanceInHand` in a `"Closing Balances (₹)"` `fieldset`.

### 5.5 `annualReport` (`type: 'document'`)

Annual report published as a blog post.

| Field         | Sanity Type | Required | Studio Hint / Validation                                                                                             |
| ------------- | ----------- | -------- | -------------------------------------------------------------------------------------------------------------------- |
| `title`       | `string`    | No       | Blog post title (e.g. `Annual Report 2024–25`)                                                                       |
| `slug`        | `slug`      | Yes      | `options: { source: 'title', maxLength: 96 }`, `rule.required()` — Helper: `"Click Generate to create the blog URL"` |
| `year`        | `string`    | No       | Academic year (e.g. `2024–25`)                                                                                       |
| `publishedAt` | `date`      | No       | Used to sort reports newest-first                                                                                    |
| `coverImage`  | `image`     | No       | `options: { hotspot: true }` — Optional cover image                                                                  |
| `summary`     | `text`      | No       | `rows: 3`, `rule.max(260)` — Optional short card summary                                                             |
| `content`     | `richText`  | No       | Full annual report blog content with photos                                                                          |

### 5.6 `opinion` (`type: 'document'`)

Opinions by people shown as cards.

| Field         | Sanity Type | Required | Studio Hint / Validation                                       |
| ------------- | ----------- | -------- | -------------------------------------------------------------- |
| `name`        | `string`    | Yes      | `rule.required()` — Person's name                              |
| `designation` | `string`    | No       | Optional role, position, or connection to Thanal               |
| `photo`       | `image`     | No       | `options: { hotspot: true }` — Person's photo                  |
| `content`     | `text`      | No       | `rows: 4`, `rule.max(450)` — Opinion / quote shown on the card |

---

## 6. Studio Desk Structure Contract (`studio/structure.ts`)

```ts
const SINGLETON_IDS = [
  "siteSettings",
  "donationSettings",
  "homePage",
  "gallery",
  "initiatives",
];
```

1. Pin `siteSettings` (`documentId('siteSettings')`), `donationSettings` (`documentId('donationSettings')`), `homePage` (`documentId('homePage')`), `gallery` (`documentId('gallery')`), and `initiatives` (`documentId('initiatives')`) at the top with clear non-tech titles:
   - `Site & Contact Settings`
   - `Donation QR & Bank Details`
   - `Home Page (Slideshow & Numbers)`
   - `Gallery`
   - `Initiatives`
2. Add `S.divider()`.
3. List collections with friendly titles:
   - `Core Team` (`coreTeam`)
   - `Event Reports` (`eventReport`)
   - `Monthly Financial Reports` (`financialReport`)
   - `Annual Reports (Blog)` (`annualReport`)
   - `People's Opinions` (`opinion`)
4. Exclude `SINGLETON_IDS` from `newDocumentOptions` and generic `documentTypeListItems` so editors cannot accidentally create duplicate singleton documents. Hide the helper `teamMember` type from global document creation; editors add members from a year's Core Team roster.

---

## 7. Shared TypeScript Interfaces (for `web/`)

```ts
import type { PortableTextBlock } from "@portabletext/types";

export interface SanityImage {
  _type: "image";
  asset: {
    _ref?: string;
    _type?: "reference";
    _id?: string;
    url?: string;
    metadata?: {
      lqip?: string;
      dimensions?: { width: number; height: number; aspectRatio: number };
    };
  };
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

export interface SiteSettings {
  _id: "siteSettings";
  siteTitle?: string;
  donationsEnabled?: boolean;
  announcementText?: string;
  email?: string;
  phone?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
}

export interface BankAccount {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  branchName?: string;
  accountType?: "savings" | "current";
}

export interface DonationSettings {
  _id: "donationSettings";
  upiQrCode?: SanityImage;
  upiId?: string;
  bankAccount?: BankAccount;
}

export type SlideshowItem =
  | {
      _key: string;
      mediaType: "photo";
      image: SanityImage;
      caption?: string;
    }
  | {
      _key: string;
      mediaType: "video";
      videoUrl: string;
      caption?: string;
    };

export interface HomePageData {
  _id: "homePage";
  slideshowMedia?: SlideshowItem[];
  totalCharitySpentLabel?: string;
  totalCharitySpent?: number;
  foodPacketsDonatedLabel?: string;
  foodPacketsDonated?: number;
  dialysisKitsDonatedLabel?: string;
  dialysisKitsDonated?: number;
}

export type GalleryItem =
  | {
      _key: string;
      mediaType: "photo";
      image: SanityImage;
      caption?: string;
    }
  | {
      _key: string;
      mediaType: "video";
      videoUrl: string;
      caption?: string;
    };

export interface GalleryData {
  _id: "gallery";
  items?: GalleryItem[];
}

export interface TeamMember {
  _type: "teamMember";
  _key: string;
  _id: string;
  name: string;
  position?: string;
  photo?: SanityImage;
}

export interface EventHead {
  _type: "eventHead";
  _key: string;
  name: string;
  photo?: SanityImage;
}

export interface CoreTeamYear {
  _id: string;
  year?: string;
  startYear?: number;
  isCurrent?: boolean;
  members?: TeamMember[];
}

export interface EventReportSummary {
  _id: string;
  title?: string;
  slug: string;
  eventDate?: string;
  coverImage?: SanityImage;
  eventHeads?: Array<TeamMember | EventHead>;
  amountSpent?: number;
  revenue?: number;
  profit?: number;
}

export interface EventReportDetail extends EventReportSummary {
  content?: PortableTextBlock[];
}

export interface FeaturedEvent {
  _key: string;
  _id: string;
  title?: string;
  slug: string;
  eventDate?: string;
  coverImage?: SanityImage;
}

export interface InitiativesData {
  _id: "initiatives";
  featuredEvents?: FeaturedEvent[];
}

export interface MonthlyEventFinance {
  _key: string;
  eventName?: string;
  revenue?: number;
  expense?: number;
  profit?: number;
}

export interface FinancialReport {
  _id: string;
  year: number;
  month: number;
  events?: MonthlyEventFinance[];
  grossRevenue?: number;
  grossExpense?: number;
  grossProfit?: number;
  closingBalanceInAccount?: number;
  closingBalanceInHand?: number;
}

export interface AnnualReportSummary {
  _id: string;
  title?: string;
  slug: string;
  year?: string;
  publishedAt?: string;
  coverImage?: SanityImage;
  summary?: string;
}

export interface AnnualReportDetail extends AnnualReportSummary {
  content?: PortableTextBlock[];
}

export interface OpinionCard {
  _id: string;
  name: string;
  designation?: string;
  photo?: SanityImage;
  content?: string;
}
```

---

## 8. Canonical GROQ Queries (for `web/`)

```groq
// Site & Contact Settings
*[_id == "siteSettings"][0]{
  _id,
  siteTitle,
  donationsEnabled,
  announcementText,
  email,
  phone,
  instagramUrl,
  youtubeUrl
}

// Donation QR & Bank Details
*[_id == "donationSettings"][0]{
  _id,
  upiQrCode{ ..., asset->{ _id, url, metadata { dimensions } } },
  upiId,
  bankAccount
}

// Home Page (Slideshow + Dynamic Impact Numbers and Labels)
*[_id == "homePage"][0]{
  _id,
  slideshowMedia[]{
    _key,
    mediaType,
    caption,
    videoUrl,
    image{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
  },
  totalCharitySpentLabel,
  totalCharitySpent,
  foodPacketsDonatedLabel,
  foodPacketsDonated,
  dialysisKitsDonatedLabel,
  dialysisKitsDonated
}

// Gallery (Studio's drag-and-drop media order)
*[_id == "gallery"][0]{
  _id,
  items[]{
    _key,
    mediaType,
    caption,
    videoUrl,
    image{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
  }
}

// Initiatives (selected Event Reports in the order set in Studio)
*[_id == "initiatives"][0]{
  _id,
  featuredEvents[]{
    _key,
    "_id": @->_id,
    "title": @->title,
    "slug": @->slug.current,
    "eventDate": @->eventDate,
    "coverImage": @->coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
  }
}

// Core Team (Newest year first; members preserve Studio drag-and-drop order)
*[_type == "coreTeam"] | order(startYear desc){
  _id,
  year,
  startYear,
  isCurrent,
  members[]{
    _key,
    "_type": @->_type,
    "_id": @->_id,
    "name": @->name,
    "position": @->position,
    "photo": @->photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
  }
}

// Event Reports List
*[_type == "eventReport"] | order(eventDate desc){
  _id,
  title,
  "slug": slug.current,
  eventDate,
  coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  eventHeads[]{
    _key,
    _type == "reference" => @->{
      _type,
      _id,
      name,
      position,
      photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
    },
    _type == "eventHead" => {
      _type,
      name,
      photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
    }
  },
  amountSpent,
  revenue,
  profit
}

// Event Report Detail ($slug)
*[_type == "eventReport" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  eventDate,
  coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  eventHeads[]{
    _key,
    _type == "reference" => @->{
      _type,
      _id,
      name,
      position,
      photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
    },
    _type == "eventHead" => {
      _type,
      name,
      photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
    }
  },
  amountSpent,
  revenue,
  profit,
  content[]{
    ...,
    _type == "image" => {
      ...,
      asset->{ _id, url, metadata { lqip, dimensions } }
    }
  }
}

// Monthly Financial Reports (Newest first)
*[_type == "financialReport"] | order(year desc, month desc){
  _id,
  year,
  month,
  events[]{
    _key,
    eventName,
    revenue,
    expense,
    profit
  },
  grossRevenue,
  grossExpense,
  grossProfit,
  closingBalanceInAccount,
  closingBalanceInHand
}

// Annual Reports List (Blog)
*[_type == "annualReport"] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  year,
  publishedAt,
  coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  summary
}

// Annual Report Detail ($slug)
*[_type == "annualReport" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  year,
  publishedAt,
  coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
  summary,
  content[]{
    ...,
    _type == "image" => {
      ...,
      asset->{ _id, url, metadata { lqip, dimensions } }
    }
  }
}

// People's Opinions Cards
*[_type == "opinion"] | order(_createdAt desc){
  _id,
  name,
  designation,
  content,
  photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
}
```
