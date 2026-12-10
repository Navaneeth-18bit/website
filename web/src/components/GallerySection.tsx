import { RevealSection } from '@/components/RevealSection';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { parseVideoUrl } from '@/lib/formatters';
import { getImageUrl } from '@/lib/sanity';
import type { SlideshowItem } from '@/types/sanity';

type Slide = { key: string; kind: 'photo' | 'mp4' | 'iframe'; src: string; caption?: string };

function resolveSlide(item: SlideshowItem): Slide[] {
  const media = item.mediaType === 'video'
    ? parseVideoUrl(item.videoUrl)
    : { kind: 'photo' as const, src: getImageUrl(item.image, { width: 1400, fit: 'max' }) };
  if (!media?.src) return [];
  let src = media.src;
  if (media.kind === 'iframe') {
    const url = new URL(src);
    url.searchParams.delete('background');
    url.searchParams.set('controls', '1');
    src = url.href;
  }
  return [{ key: item._key, kind: media.kind, src, caption: item.caption?.trim() }];
}

export function GallerySection({ media }: { media?: SlideshowItem[] }) {
  const slides = (media ?? []).flatMap(resolveSlide);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const count = slides.length;
  const active = count ? index % count : 0;
  const slide = slides[active];

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setTimeout(() => setIndex((active + 1) % count), 8000);
    return () => window.clearTimeout(timer);
  }, [active, paused, count]);

  return (
    <RevealSection id="gallery" className="content-width gallery-section" aria-labelledby="gallery-heading">
      <div className="section-heading-row">
        <h2 id="gallery-heading">Gallery</h2>
        {count > 1 && (
          <div className="gallery-controls">
            <button type="button" aria-label="Previous gallery slide" onClick={() => setIndex((active + count - 1) % count)}><ChevronLeft /></button>
            <span>{active + 1} / {count}</span>
            <button type="button" aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)}>
              {paused ? <Play /> : <Pause />}
            </button>
            <button type="button" aria-label="Next gallery slide" onClick={() => setIndex((active + 1) % count)}><ChevronRight /></button>
          </div>
        )}
      </div>
      {slide ? (
        <figure className="gallery-slide" key={slide.key}>
          <div className="gallery-frame">
            {slide.kind === 'photo' ? (
              <img src={slide.src} alt={slide.caption || 'Thanal MEC event photo'} loading="lazy" />
            ) : slide.kind === 'mp4' ? (
              <video src={slide.src} autoPlay muted controls playsInline aria-label={slide.caption || 'Gallery video'}
                onVolumeChange={(event) => { if (!event.currentTarget.muted) setPaused(true); }} />
            ) : (
              <iframe src={slide.src} title={slide.caption || 'Gallery video'} allow="autoplay; fullscreen" allowFullScreen
                onFocus={() => setPaused(true)} />
            )}
          </div>
          {slide.caption && <figcaption>{slide.caption}</figcaption>}
        </figure>
      ) : <p className="page-state-card">Gallery media is currently unavailable.</p>}
    </RevealSection>
  );
}
