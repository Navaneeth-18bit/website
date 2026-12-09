import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { SanityImage } from '@/types/sanity';

export const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || 'jnfoaz0g';
export const dataset = import.meta.env.VITE_SANITY_DATASET || 'thanal';
export const apiVersion = '2026-01-01';

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: SanityImage | undefined | null) {
  if (!source?.asset) return null;
  return builder.image(source);
}

export function getImageUrl(
  source: SanityImage | undefined | null,
  options?: { width?: number; height?: number; fit?: 'clip' | 'crop' | 'fill' | 'max' },
): string | undefined {
  if (!source?.asset) return undefined;
  const img = builder.image(source).auto('format');
  const sized = options?.width ? img.width(options.width) : img;
  const withHeight = options?.height ? sized.height(options.height) : sized;
  const withFit = options?.fit ? withHeight.fit(options.fit) : withHeight;
  return withFit.url() || source.asset.url;
}
