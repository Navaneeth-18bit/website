import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { parseVideoUrl } from '@/lib/formatters';
import { getImageUrl } from '@/lib/sanity';
import { useSiteData } from '@/lib/useSanityData';
import type { SlideshowItem } from '@/types/sanity';

type HeroSectionProps = {
  slideshowMedia?: SlideshowItem[];
  onDonateClick: () => void;
};

type ResolvedSlide = {
  id: string;
  image?: string;
  video?: string;
  iframeSrc?: string;
  alt: string;
  description: string;
};

export function HeroSection({ slideshowMedia, onDonateClick }: HeroSectionProps) {
  const { siteSettings } = useSiteData();
  const donationsEnabled = siteSettings?.donationsEnabled !== false;

  const slides: ResolvedSlide[] = useMemo(() => {
    if (slideshowMedia && slideshowMedia.length > 0) {
      return slideshowMedia
        .map((item, idx): ResolvedSlide | null => {
          if (item.mediaType === 'video') {
            const parsed = parseVideoUrl(item.videoUrl);
            if (!parsed) return null;
            return {
              id: item._key || `video-${idx}`,
              video: parsed.kind === 'mp4' ? parsed.src : undefined,
              iframeSrc: parsed.kind === 'iframe' ? parsed.src : undefined,
              alt: item.caption || 'Thanal MEC event highlight video',
              description:
                item.caption || 'Students showing up for their community, one act of care at a time.',
            };
          }

          const imgUrl = getImageUrl(item.image, { width: 1800 });
          if (!imgUrl) return null;
          return {
            id: item._key || `photo-${idx}`,
            image: imgUrl,
            alt: item.caption || 'Thanal MEC event photo',
            description:
              item.caption || 'Students showing up for their community, one act of care at a time.',
          };
        })
        .filter((s): s is ResolvedSlide => s !== null);
    }
    return [];
  }, [slideshowMedia]);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [slideshowPaused, setSlideshowPaused] = useState(false);

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [slides.length]);

  useEffect(() => {
    if (slideshowPaused || slides.length <= 1) return;

    const intervalId = window.setInterval(() => {
      setActiveSlideIndex((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [slideshowPaused, slides.length]);

  const safeIndex = slides.length > 0 ? activeSlideIndex % slides.length : 0;
  const activeSlide = slides[safeIndex];

  const showPreviousSlide = () => {
    if (slides.length < 2) return;
    setActiveSlideIndex((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNextSlide = () => {
    if (slides.length < 2) return;
    setActiveSlideIndex((current) => (current + 1) % slides.length);
  };

  return (
    <section className="hero-section">
      <div
        className="hero-visual"
        role="region"
        aria-roledescription="carousel"
        aria-label="Thanal in action"
        onMouseEnter={() => setSlideshowPaused(true)}
        onMouseLeave={() => setSlideshowPaused(false)}
        onFocusCapture={() => setSlideshowPaused(true)}
        onBlurCapture={(event) => {
          if (
            !(event.relatedTarget instanceof Node) ||
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            setSlideshowPaused(false);
          }
        }}
      >
        <div className="hero-media-layer" aria-hidden="true">
          {activeSlide?.iframeSrc ? (
            <iframe
              key={activeSlide.id}
              className="hero-slide-media hero-slide-iframe"
              src={activeSlide.iframeSrc}
              title={activeSlide.alt}
              allow="autoplay; encrypted-media"
              tabIndex={-1}
            />
          ) : activeSlide?.video ? (
            <video
              key={activeSlide.id}
              className="hero-slide-media"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={activeSlide.image}
            >
              <source src={activeSlide.video} type="video/mp4" />
            </video>
          ) : activeSlide?.image ? (
            <img
              key={activeSlide.id}
              className="hero-slide-media"
              src={activeSlide.image}
              alt={activeSlide.alt}
            />
          ) : null}
        </div>

        <div className="hero-bottom-bar">
          <div className="hero-copy-block">
            <p className="hero-kicker">Student-Powered Care, Compassion &amp; Community</p>
            <h1>
              A little Kindness
              <br />
              A Lasting Impact
            </h1>
            <p className="hero-lead" aria-live="polite">
              {activeSlide?.description ? `${activeSlide.description} ` : ''}We are a student
              collective at Model Engineering College turning everyday giving into steady support
              since 2011.
            </p>
            {donationsEnabled ? (
              <button type="button" className="hero-cta-pill" onClick={onDonateClick}>
                Join the Movement
              </button>
            ) : (
              <a className="hero-cta-pill" href="#what-thanal-means">
                Discover Thanal
              </a>
            )}
          </div>

          {slides.length > 1 ? (
            <div className="hero-controls-group">
              <div className="hero-slide-controls">
                <button type="button" onClick={showPreviousSlide} aria-label="Show previous slide">
                  <ChevronLeft size={18} />
                </button>
                <div className="hero-slide-indicators" role="tablist" aria-label="Choose slide">
                  {slides.map((slide, index) => (
                    <button
                      type="button"
                      role="tab"
                      key={slide.id}
                      className={index === safeIndex ? 'active' : ''}
                      aria-label={`Show slide ${index + 1}: ${slide.alt}`}
                      aria-selected={index === safeIndex}
                      onClick={() => setActiveSlideIndex(index)}
                    />
                  ))}
                </div>
                <button type="button" onClick={showNextSlide} aria-label="Show next slide">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
