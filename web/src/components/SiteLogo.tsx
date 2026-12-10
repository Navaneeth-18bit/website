import { useState } from 'react';
import { getImageUrl } from '@/lib/sanity';
import { useSiteData } from '@/lib/useSanityData';

type SiteLogoProps = {
  variant: 'header' | 'footer' | 'story';
};

const FALLBACK_LOGO = '/image.png';

export function SiteLogo({ variant }: SiteLogoProps) {
  const { siteSettings } = useSiteData();
  const size = variant === 'header' ? 42 : variant === 'footer' ? 38 : 500;
  const options =
    variant === 'story'
      ? { width: size * 2, fit: 'max' as const }
      : { width: size * 3, height: size * 3, fit: 'max' as const };
  const preferred =
    variant === 'footer'
      ? siteSettings?.footerLogo
      : variant === 'header'
        ? siteSettings?.darkModeLogo
        : undefined;
  const candidates =
    variant === 'story'
      ? [getImageUrl(siteSettings?.primaryLogo, options)]
      : [getImageUrl(preferred, options), getImageUrl(siteSettings?.primaryLogo, options)];
  const [failed, setFailed] = useState<string[]>([]);
  const src = candidates.find((url) => url && !failed.includes(url)) || FALLBACK_LOGO;

  return (
    <img
      className={variant === 'story' ? 'story-emblem' : undefined}
      src={src}
      alt={siteSettings?.logoAltText?.trim() || `${siteSettings?.siteTitle?.trim() || 'Thanal MEC'} logo`}
      width={size}
      height={size}
      onError={src === FALLBACK_LOGO ? undefined : () => setFailed((urls) => [...urls, src])}
    />
  );
}
