import { useState } from 'react';
import { getImageUrl } from '@/lib/sanity';
import { useSiteData } from '@/lib/useSanityData';

type SiteLogoProps = {
  variant: 'header' | 'footer';
};

const FALLBACK_LOGO = '/image.png';

export function SiteLogo({ variant }: SiteLogoProps) {
  const { siteSettings } = useSiteData();
  const size = variant === 'header' ? 42 : 38;
  const options = { width: size * 3, height: size * 3, fit: 'max' as const };
  const preferred = variant === 'footer' ? siteSettings?.footerLogo : siteSettings?.darkModeLogo;
  const candidates = [getImageUrl(preferred, options), getImageUrl(siteSettings?.primaryLogo, options)];
  const [failed, setFailed] = useState<string[]>([]);
  const src = candidates.find((url) => url && !failed.includes(url)) || FALLBACK_LOGO;

  return (
    <img
      src={src}
      alt={siteSettings?.logoAltText?.trim() || `${siteSettings?.siteTitle?.trim() || 'Thanal MEC'} logo`}
      width={size}
      height={size}
      onError={src === FALLBACK_LOGO ? undefined : () => setFailed((urls) => [...urls, src])}
    />
  );
}
