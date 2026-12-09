import { createContext } from 'react';
import type { DonationSettings, SiteSettings } from '@/types/sanity';

export type SiteContextValue = {
  siteSettings: SiteSettings | null;
  donationSettings: DonationSettings | null;
  loading: boolean;
  error: boolean;
};

export const SiteContext = createContext<SiteContextValue>({
  siteSettings: null,
  donationSettings: null,
  loading: true,
  error: false,
});
