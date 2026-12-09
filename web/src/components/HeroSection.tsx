import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '@/data/siteContent';

type HeroSectionProps = {
  onDonateClick: () => void;
};

export function HeroSection({ onDonateClick }: HeroSectionProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [slideshowPaused, setSlideshowPaused] = useState(false);

  useEffect(() => {
    if (slideshowPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveSlideIndex((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [slideshowPaused]);

  const activeSlide = heroSlides[activeSlideIndex];

  const showPreviousSlide = () => {
    setActiveSlideIndex((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  };

  const showNextSlide = () => {
    setActiveSlideIndex((current) => (current + 1) % heroSlides.length);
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
          {activeSlide.video ? (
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
          ) : (
            <img
              key={activeSlide.id}
              className="hero-slide-media"
              src={activeSlide.image}
              alt={activeSlide.alt}
            />
          )}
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
              {activeSlide.description} We are a student collective at Model Engineering College
              turning everyday giving into steady support since 2011.
            </p>
            <button type="button" className="hero-cta-pill" onClick={onDonateClick}>
              Join the Movement
            </button>
          </div>

          <div className="hero-controls-group">
            <div className="hero-slide-controls">
              <button type="button" onClick={showPreviousSlide} aria-label="Show previous image">
                <ChevronLeft size={18} />
              </button>
              <div className="hero-slide-indicators" role="tablist" aria-label="Choose slide">
                {heroSlides.map((slide, index) => (
                  <button
                    type="button"
                    role="tab"
                    key={slide.id}
                    className={index === activeSlideIndex ? 'active' : ''}
                    aria-label={`Show slide ${index + 1}: ${slide.alt}`}
                    aria-selected={index === activeSlideIndex}
                    onClick={() => setActiveSlideIndex(index)}
                  />
                ))}
              </div>
              <button type="button" onClick={showNextSlide} aria-label="Show next image">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
