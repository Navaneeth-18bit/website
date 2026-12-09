import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { DONATION_SETTINGS_QUERY, SITE_SETTINGS_QUERY } from '@/lib/queries';
import { sanityClient } from '@/lib/sanity';
import { SiteContext } from '@/lib/siteContextDef';
import type { DonationSettings, SiteSettings } from '@/types/sanity';

export function SiteProvider({ children }: { children: ReactNode }) {
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [donationSettings, setDonationSettings] = useState<DonationSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.allSettled([
      sanityClient.fetch<SiteSettings | null>(SITE_SETTINGS_QUERY),
      sanityClient.fetch<DonationSettings | null>(DONATION_SETTINGS_QUERY),
    ]).then(([siteResult, donationResult]) => {
      if (!active) return;
      setSiteSettings(siteResult.status === 'fulfilled' ? siteResult.value : null);
      setDonationSettings(
        donationResult.status === 'fulfilled' ? donationResult.value : null,
      );
      setError(siteResult.status === 'rejected' || donationResult.status === 'rejected');
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteContext.Provider value={{ siteSettings, donationSettings, loading, error }}>
      {children}
    </SiteContext.Provider>
  );
}
