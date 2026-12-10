import type { PortableTextBlock } from '@portabletext/react';

export interface SanityImageAsset {
  _ref?: string;
  _type?: 'reference';
  _id?: string;
  url?: string;
  metadata?: {
    lqip?: string;
    dimensions?: {
      width: number;
      height: number;
      aspectRatio: number;
    };
  };
}

export interface SanityImage {
  _type?: 'image';
  asset: SanityImageAsset;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
  caption?: string;
}

export interface SiteSettings {
  _id: string;
  siteTitle: string;
  primaryLogo?: SanityImage;
  darkModeLogo?: SanityImage;
  footerLogo?: SanityImage;
  favicon?: SanityImage;
  logoAltText?: string;
  donationsEnabled?: boolean;
  announcementText?: string;
  email: string;
  phone: string;
  instagramUrl?: string;
  youtubeUrl?: string;
}

export interface BankAccount {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  branchName?: string;
  accountType?: 'savings' | 'current';
}

export interface DonationSettings {
  _id: string;
  upiQrCode: SanityImage;
  upiId?: string;
  bankAccount: BankAccount;
}

export type MediaItem =
  | {
      _key: string;
      mediaType: 'photo';
      image: SanityImage;
      caption?: string;
    }
  | {
      _key: string;
      mediaType: 'video';
      videoUrl: string;
      caption?: string;
    };

export type SlideshowItem = MediaItem;
export type GalleryItem = MediaItem;

export interface GalleryData {
  _id: string;
  items?: GalleryItem[];
}

export interface HomePageData {
  _id: string;
  heroDescription?: string;
  slideshowMedia?: SlideshowItem[];
  totalCharitySpentLabel?: string;
  totalCharitySpent: number;
  foodPacketsDonatedLabel?: string;
  foodPacketsDonated: number;
  dialysisKitsDonatedLabel?: string;
  dialysisKitsDonated: number;
}

export interface TeamMember {
  _id: string;
  name: string;
  position: string;
  photo?: SanityImage;
}

export interface CoreTeamYear {
  _id: string;
  year: string;
  startYear: number;
  isCurrent?: boolean;
  members: TeamMember[];
}

export interface EventHead {
  _key: string;
  name: string;
  role?: string;
  photo?: SanityImage;
}

export interface EventReportSummary {
  _id: string;
  title: string;
  slug: string;
  eventDate: string;
  coverImage?: SanityImage;
  eventHeads?: EventHead[];
  amountSpent?: number;
  revenue?: number;
  profit: number;
}

export interface EventReportDetail extends EventReportSummary {
  content: PortableTextBlock[];
}

export interface MonthlyEventFinance {
  _key: string;
  eventName: string;
  revenue?: number;
  expense?: number;
  profit: number;
}

export interface FinancialReport {
  _id: string;
  year: number;
  month: number;
  events?: MonthlyEventFinance[];
  grossRevenue: number;
  grossExpense: number;
  grossProfit: number;
  closingBalanceInAccount: number;
  closingBalanceInHand: number;
}

export interface AnnualReportSummary {
  _id: string;
  title: string;
  slug: string;
  year: string;
  publishedAt: string;
  coverImage?: SanityImage;
  summary?: string;
}

export interface AnnualReportDetail extends AnnualReportSummary {
  content: PortableTextBlock[];
}

export interface InitiativeEvent {
  _id: string;
  title: string;
  slug: string;
  eventDate?: string;
  coverImage?: SanityImage;
  excerpt?: string;
}

export interface InitiativesData {
  _id: string;
  featuredEvents?: InitiativeEvent[];
}

export interface OpinionCard {
  _id: string;
  name: string;
  designation?: string;
  photo?: SanityImage;
  content: string;
}
