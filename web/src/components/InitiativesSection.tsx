import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { initiatives } from '@/data/siteContent';
import type { Initiative } from '@/data/siteContent';

type InitiativesSectionProps = {
  onSelectInitiative: (title: string) => void;
};

export function InitiativesSection({ onSelectInitiative }: InitiativesSectionProps) {
  const [pendingInitiative, setPendingInitiative] = useState<Initiative | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselOverflow, setCarouselOverflow] = useState(false);
  const [carouselPosition, setCarouselPosition] = useState<'start' | 'middle' | 'end'>('start');

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const updateCarouselState = () => {
      const overflows = carousel.scrollWidth > carousel.clientWidth + 1;
      setCarouselOverflow(overflows);

      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (!overflows || carousel.scrollLeft <= 2) {
        setCarouselPosition('start');
      } else if (carousel.scrollLeft >= maxScroll - 2) {
        setCarouselPosition('end');
      } else {
        setCarouselPosition('middle');
      }
    };

    updateCarouselState();
    carousel.addEventListener('scroll', updateCarouselState, { passive: true });

    const resizeObserver = new ResizeObserver(updateCarouselState);
    resizeObserver.observe(carousel);

    return () => {
      carousel.removeEventListener('scroll', updateCarouselState);
      resizeObserver.disconnect();
    };
  }, [initiatives.length]);

  const scrollCarousel = (direction: 'previous' | 'next') => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.querySelector<HTMLElement>('.initiative-card');
    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap || '0');
    const distance = (firstCard?.getBoundingClientRect().width ?? carousel.clientWidth) + gap;

    carousel.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (!pendingInitiative) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPendingInitiative(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pendingInitiative]);

  const handleCardClick = (event: MouseEvent<HTMLAnchorElement>, initiative: Initiative) => {
    if (initiative.externalUrl) {
      return;
    }

    event.preventDefault();
    setPendingInitiative(initiative);
  };

  const handleContactFallback = () => {
    if (!pendingInitiative) return;
    onSelectInitiative(`I would like to learn more about ${pendingInitiative.title}.`);
    setPendingInitiative(null);
  };

  return (
    <section className="initiatives-section" id="initiatives">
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

        <div className="initiative-grid" ref={carouselRef}>
          {initiatives.map((initiative) => (
            <a
              className={`initiative-card ${initiative.accent}`}
              key={initiative.number}
              href={initiative.externalUrl ?? '#contact'}
              target={initiative.externalUrl ? '_blank' : undefined}
              rel={initiative.externalUrl ? 'noopener noreferrer' : undefined}
              onClick={(event) => handleCardClick(event, initiative)}
            >
              <div className="card-image">
                <img src={initiative.image} alt={initiative.title} />
                <span>{initiative.number}</span>
              </div>
              <div className="card-body">
                <h3>{initiative.title}</h3>
                <p>{initiative.description}</p>
                <span className="card-cta">
                  Learn more <ArrowRight size={15} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {pendingInitiative ? (
        <div className="modal-backdrop" onClick={() => setPendingInitiative(null)}>
          <div
            className="donation-modal initiative-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="initiative-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setPendingInitiative(null)}
              aria-label="Close initiative window"
            >
              <X size={20} />
            </button>
            <p className="eyebrow">
              <span /> Dedicated initiative site
            </p>
            <h2 id="initiative-modal-title">{pendingInitiative.title}</h2>
            <p className="modal-text">
              The standalone website for <strong>{pendingInitiative.title}</strong> is currently
              being built and will launch here soon.
            </p>
            <div className="initiative-modal-actions">
              <a
                href="#contact"
                className="button button-dark full-width"
                onClick={handleContactFallback}
              >
                Ask us about this initiative <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
