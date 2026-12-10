import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { AnimatedCard } from '@/components/AnimatedCard';
import { CardLink } from '@/components/CardLink';
import { RevealSection } from '@/components/RevealSection';
import { formatEventDate } from '@/lib/formatters';
import { INITIATIVES_QUERY } from '@/lib/queries';
import { getImageUrl } from '@/lib/sanity';
import { useSanityQuery } from '@/lib/useSanityData';
import type { InitiativesData } from '@/types/sanity';

const CARD_ACCENTS = ['amber', 'sage', 'forest'] as const;

function buildExcerpt(text?: string, eventDate?: string): string {
  const cleaned = text?.replace(/\s+/g, ' ').trim();
  if (cleaned) {
    return cleaned.length > 130 ? `${cleaned.slice(0, 127).trimEnd()}…` : cleaned;
  }
  if (eventDate) {
    return `Organized on ${formatEventDate(eventDate)}. Read the complete event report and outcomes.`;
  }
  return 'Read the full story, event heads, and financial summary from this initiative.';
}

export function InitiativesSection() {
  const { data, loading, error } = useSanityQuery<InitiativesData | null>(INITIATIVES_QUERY);
  const items = useMemo(
    () => (data?.featuredEvents ?? []).filter((item) => Boolean(item?._id && item?.slug)),
    [data],
  );

  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselOverflow, setCarouselOverflow] = useState(false);
  const [carouselPosition, setCarouselPosition] = useState<'start' | 'middle' | 'end'>('start');

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const updateCarouselState = () => {
      const overflows = carousel.scrollWidth > carousel.clientWidth + 2;
      setCarouselOverflow(overflows);

      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (!overflows || carousel.scrollLeft <= 2) setCarouselPosition('start');
      else if (carousel.scrollLeft >= maxScroll - 2) setCarouselPosition('end');
      else setCarouselPosition('middle');
    };

    updateCarouselState();
    carousel.addEventListener('scroll', updateCarouselState, { passive: true });
    const resizeObserver = new ResizeObserver(updateCarouselState);
    resizeObserver.observe(carousel);

    return () => {
      carousel.removeEventListener('scroll', updateCarouselState);
      resizeObserver.disconnect();
    };
  }, [items.length]);

  const scrollCarousel = (direction: 'previous' | 'next') => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.querySelector<HTMLElement>('.initiative-card');
    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap || '0');
    const distance = (firstCard?.getBoundingClientRect().width ?? carousel.clientWidth) + gap;
    carousel.scrollBy({ left: direction === 'next' ? distance : -distance, behavior: 'smooth' });
  };

  return (
    <RevealSection className="initiatives-section" id="initiatives">
      <div className="content-width">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">
              <span /> Initiatives · Where care becomes action
            </p>
            <h2>
              Ways to <em>show up.</em>
            </h2>
          </div>
          <div className="initiative-heading-side">
            <p>There is no single way to make a difference. Find the one that feels like yours.</p>
            {carouselOverflow ? (
              <div className="initiative-carousel-controls" aria-label="Initiative carousel controls">
                <button
                  type="button"
                  onClick={() => scrollCarousel('previous')}
                  disabled={carouselPosition === 'start'}
                  aria-label="Previous initiatives"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel('next')}
                  disabled={carouselPosition === 'end'}
                  aria-label="Next initiatives"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {loading ? (
          <div className="page-state-card" role="status">
            Loading initiatives…
          </div>
        ) : error ? (
          <div className="page-state-card" role="status">
            Could not load initiatives right now. Please try again shortly.
          </div>
        ) : items.length === 0 ? (
          <div className="page-state-card">
            <Sparkles size={26} strokeWidth={1.5} aria-hidden="true" />
            <h3>No initiatives selected yet</h3>
            <p>Choose featured event reports under Initiatives in Sanity Studio to display them here.</p>
          </div>
        ) : (
          <div className="initiative-grid" ref={carouselRef}>
            {items.map((initiative, index) => {
              const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
              const numberLabel = String(index + 1).padStart(2, '0');
              const coverUrl = getImageUrl(initiative.coverImage, {
                width: 900,
                height: 600,
                fit: 'crop',
              });
              const excerpt = buildExcerpt(initiative.excerpt, initiative.eventDate);

              return (
                <AnimatedCard className={`initiative-card ${accent}`} key={initiative._id}>
                  <CardLink
                    title={initiative.title}
                    to={`/events/${initiative.slug}`}
                    className="initiative-card-link"
                  >
                    <div className={coverUrl ? 'card-image card-image-photo' : 'card-image'}>
                      {coverUrl ? (
                        <img src={coverUrl} alt={initiative.title} loading="lazy" />
                      ) : null}
                      <span>{numberLabel}</span>
                    </div>
                    <div className="card-body">
                      <h3>{initiative.title}</h3>
                      <p>{excerpt}</p>
                      <span className="card-cta">
                        Read more <ArrowRight size={15} />
                      </span>
                    </div>
                  </CardLink>
                </AnimatedCard>
              );
            })}
          </div>
        )}
      </div>
    </RevealSection>
  );
}
