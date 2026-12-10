import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { DONATION_SETTINGS_QUERY, SITE_SETTINGS_QUERY } from '@/lib/queries';
import { getImageUrl, sanityClient } from '@/lib/sanity';
import { SiteContext } from '@/lib/siteContextDef';
import type { DonationSettings, SiteSettings } from '@/types/sanity';

const REFRESH_INTERVAL = 5 * 60 * 1000;

export function SiteProvider({ children }: { children: ReactNode }) {
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [donationSettings, setDonationSettings] = useState<DonationSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('#site-favicon');
    if (!favicon) return;
    const url = getImageUrl(siteSettings?.favicon, { width: 64, height: 64, fit: 'max' });
    if (!url) {
      favicon.href = '/image.png';
      return;
    }
    const image = new Image();
    image.onload = () => { favicon.href = url; };
    image.onerror = () => { favicon.href = '/image.png'; };
    image.src = url;
    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [siteSettings?.favicon]);

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    let pending = false;
    let lastAttempt = 0;
    let settingsReady = false;
    let donationsReady = false;
    let settingsFailed = false;
    let donationsFailed = false;

    function updateStatus() {
      if (controller.signal.aborted) return;
      setError(settingsFailed || donationsFailed);
      setLoading(!settingsReady || !donationsReady);
    }

    async function refreshSettings() {
      if (pending || Date.now() - lastAttempt < REFRESH_INTERVAL) return;
      pending = true;
      lastAttempt = Date.now();
      try {
        const result = await sanityClient.fetch<SiteSettings | null>(SITE_SETTINGS_QUERY, {}, options);
        if (!controller.signal.aborted) setSiteSettings(result);
        settingsFailed = false;
      } catch {
        settingsFailed = true;
      } finally {
        pending = false;
        settingsReady = true;
        updateStatus();
      }
    }

    function refreshIfVisible() {
      if (document.visibilityState === 'visible') void refreshSettings();
    }

    void refreshSettings();
    sanityClient.fetch<DonationSettings | null>(DONATION_SETTINGS_QUERY, {}, options)
      .then((result) => {
        if (!controller.signal.aborted) setDonationSettings(result);
      })
      .catch(() => { donationsFailed = true; })
      .finally(() => {
        donationsReady = true;
        updateStatus();
      });

    const timer = window.setInterval(refreshIfVisible, REFRESH_INTERVAL);
    document.addEventListener('visibilitychange', refreshIfVisible);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshIfVisible);
    };
  }, []);

  return (
    <SiteContext.Provider value={{ siteSettings, donationSettings, loading, error }}>
      {children}
    </SiteContext.Provider>
  );
}
