import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Expand, Film, X } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { RevealSection } from '@/components/RevealSection';
import { parseVideoUrl } from '@/lib/formatters';
import { getImageUrl } from '@/lib/sanity';
import type { SlideshowItem } from '@/types/sanity';

type Slide = {
  key: string;
  kind: 'photo' | 'mp4' | 'iframe';
  src: string;
  fullSrc: string;
  thumbSrc?: string;
  caption?: string;
  aspectRatio?: number;
};

type OriginRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

const LAYOUT_SPRING = { stiffness: 200, damping: 24, mass: 0.8 };
const TILT_SPRING = { stiffness: 260, damping: 24 };
const LIGHTBOX_OPEN_SPRING = { type: 'spring' as const, stiffness: 250, damping: 26, mass: 0.85 };
const HOVER_SCALE = 1.25;
const NEIGHBOR_PUSH_PX = 42;

function resolveSlide(item: SlideshowItem): Slide[] {
  if (item.mediaType === 'video') {
    const media = parseVideoUrl(item.videoUrl);
    if (!media?.src) return [];
    let src = media.src;
    if (media.kind === 'iframe') {
      const url = new URL(src);
      url.searchParams.delete('background');
      url.searchParams.set('controls', '1');
      url.searchParams.delete('autoplay');
      src = url.href;
    }
    return [
      {
        key: item._key,
        kind: media.kind,
        src,
        fullSrc: src,
        caption: item.caption?.trim(),
        aspectRatio: media.kind === 'iframe' ? 16 / 9 : undefined,
      },
    ];
  }

  const src = getImageUrl(item.image, { width: 1200 });
  if (!src) return [];
  const fullSrc = getImageUrl(item.image, { width: 1920 }) ?? src;
  const thumbSrc = getImageUrl(item.image, { width: 180, height: 180, fit: 'crop' }) ?? src;
  const aspectRatio = item.image?.asset?.metadata?.dimensions?.aspectRatio;
  return [
    {
      key: item._key,
      kind: 'photo',
      src,
      fullSrc,
      thumbSrc,
      caption: item.caption?.trim(),
      aspectRatio,
    },
  ];
}

type GalleryCardProps = {
  slide: Slide;
  index: number;
  hoveredIndex: number | null;
  onHoverStart: (index: number) => void;
  onHoverEnd: (index: number) => void;
  onOpenLightbox: (index: number, origin: OriginRect) => void;
};

// Combines React Bits Dock-style neighbor displacement, Tilted Card, and Spotlight Card with motion/react springs.
function GalleryCard({
  slide,
  index,
  hoveredIndex,
  onHoverStart,
  onHoverEnd,
  onOpenLightbox,
}: GalleryCardProps) {
  const reduced = useReducedMotion();
  const isHovered = hoveredIndex === index;
  const mediaRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const rawX = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);
  const scale = useSpring(rawScale, LAYOUT_SPRING);
  const x = useSpring(rawX, LAYOUT_SPRING);

  useEffect(() => {
    if (reduced || hoveredIndex === null) {
      rawScale.set(1);
      rawX.set(0);
      if (reduced || hoveredIndex === null) {
        rawRotateX.set(0);
        rawRotateY.set(0);
      }
      return;
    }

    if (hoveredIndex === index) {
      rawScale.set(HOVER_SCALE);
      rawX.set(index === 0 ? 22 : 0);
      return;
    }

    rawScale.set(1);
    rawRotateX.set(0);
    rawRotateY.set(0);

    if (hoveredIndex === 0) {
      rawX.set(NEIGHBOR_PUSH_PX + 22);
    } else if (index < hoveredIndex) {
      rawX.set(-NEIGHBOR_PUSH_PX);
    } else {
      rawX.set(NEIGHBOR_PUSH_PX);
    }
  }, [hoveredIndex, index, reduced, rawRotateX, rawRotateY, rawScale, rawX]);

  const handlePointerEnter = (event: React.PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    onHoverStart(index);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    rawRotateX.set((0.5 - relY) * 6);
    rawRotateY.set((relX - 0.5) * 6);
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    rawRotateX.set(0);
    rawRotateY.set(0);
    onHoverEnd(index);
  };

  const triggerOpen = () => {
    const rect = mediaRef.current?.getBoundingClientRect();
    onOpenLightbox(
      index,
      rect
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : {
            left: window.innerWidth / 2 - 120,
            top: window.innerHeight / 2 - 120,
            width: 240,
            height: 240,
          },
    );
  };

  return (
    <motion.figure
      className="gallery-card animated-card"
      style={{
        zIndex: isHovered ? 10 : 1,
        x: reduced ? 0 : x,
        scale: reduced ? 1 : scale,
        rotateX: reduced ? 0 : rotateX,
        rotateY: reduced ? 0 : rotateY,
        transformPerspective: 950,
      }}
      initial={reduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduced ? 0 : 0.45, ease: 'easeOut' }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        ref={mediaRef}
        className="gallery-card-media"
        style={slide.aspectRatio ? { aspectRatio: String(slide.aspectRatio) } : undefined}
      >
        {slide.kind === 'photo' ? (
          <button
            type="button"
            className="gallery-card-trigger"
            onClick={triggerOpen}
            aria-label={
              slide.caption ? `View ${slide.caption} in gallery` : `View photo ${index + 1} in gallery`
            }
          >
            <img
              src={slide.src}
              alt={slide.caption || 'Thanal MEC event photo'}
              loading="lazy"
            />
          </button>
        ) : slide.kind === 'mp4' ? (
          <>
            <video
              src={slide.src}
              muted
              controls
              playsInline
              preload="metadata"
              aria-label={slide.caption || 'Gallery video'}
            />
            <button
              type="button"
              className="gallery-expand-badge"
              onClick={triggerOpen}
              aria-label="Open video in gallery viewer"
            >
              <Expand size={14} aria-hidden="true" />
            </button>
          </>
        ) : (
          <>
            <iframe
              src={slide.src}
              title={slide.caption || 'Gallery video'}
              allow="fullscreen"
              allowFullScreen
            />
            <button
              type="button"
              className="gallery-expand-badge"
              onClick={triggerOpen}
              aria-label="Open video in gallery viewer"
            >
              <Expand size={14} aria-hidden="true" />
            </button>
          </>
        )}

        <span className="card-spotlight" aria-hidden="true" />

        {slide.caption ? (
          <figcaption className="gallery-card-caption">{slide.caption}</figcaption>
        ) : null}
      </div>
    </motion.figure>
  );
}

type GalleryLightboxProps = {
  slides: Slide[];
  activeIndex: number | null;
  originRect: OriginRect | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
};

function getOriginTransform(originRect: OriginRect | null) {
  if (!originRect || typeof window === 'undefined') {
    return { x: 0, y: 24, scale: 0.86 };
  }
  const centerX = originRect.left + originRect.width / 2;
  const centerY = originRect.top + originRect.height / 2;
  const targetWidth = Math.min(window.innerWidth * 0.86, 980);
  const scale = Math.min(0.7, Math.max(0.24, originRect.width / targetWidth));

  return {
    x: centerX - window.innerWidth / 2,
    y: centerY - window.innerHeight / 2,
    scale,
  };
}

function GalleryLightbox({
  slides,
  activeIndex,
  originRect,
  onChangeIndex,
  onClose,
}: GalleryLightboxProps) {
  const reduced = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [slideDirection, setSlideDirection] = useState(1);

  const isOpen = activeIndex !== null && slides.length > 0;
  const safeIndex = activeIndex !== null && slides.length > 0 ? activeIndex % slides.length : 0;
  const activeSlide = isOpen ? slides[safeIndex] : null;
  const originTransform = useMemo(() => getOriginTransform(originRect), [originRect]);

  const goPrev = useCallback(() => {
    if (!slides.length) return;
    setSlideDirection(-1);
    onChangeIndex((safeIndex - 1 + slides.length) % slides.length);
  }, [safeIndex, slides.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (!slides.length) return;
    setSlideDirection(1);
    onChangeIndex((safeIndex + 1) % slides.length);
  }, [safeIndex, slides.length, onChangeIndex]);

  const handleThumbClick = (idx: number) => {
    setSlideDirection(idx >= safeIndex ? 1 : -1);
    onChangeIndex(idx);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        goPrev();
      } else if (event.key === 'ArrowRight') {
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  useEffect(() => {
    if (!isOpen || !thumbsRef.current) return;
    const activeThumb = thumbsRef.current.querySelector<HTMLElement>('.lightbox-thumb.active');
    activeThumb?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [isOpen, safeIndex]);

  return createPortal(
    <AnimatePresence>
      {isOpen && activeSlide ? (
        <motion.div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery viewer"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.26, ease: 'easeOut' }}
          onClick={onClose}
          onTouchStart={(event) => {
            touchStartX.current = event.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(diff) < 48) return;
            if (diff > 0) goPrev();
            else goNext();
          }}
        >
          <motion.div
            className="lightbox-topbar"
            initial={reduced ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0 : 0.24, delay: reduced ? 0 : 0.06, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
          >
            <span className="lightbox-counter">
              {safeIndex + 1} / {slides.length}
            </span>
            {activeSlide.caption ? (
              <p className="lightbox-caption-top">{activeSlide.caption}</p>
            ) : null}
            <button
              type="button"
              className="lightbox-close"
              onClick={onClose}
              aria-label="Close gallery"
            >
              <X size={20} />
            </button>
          </motion.div>

          <motion.div
            className="lightbox-stage"
            initial={
              reduced
                ? false
                : {
                    x: originTransform.x,
                    y: originTransform.y,
                    scale: originTransform.scale,
                    opacity: 0.35,
                  }
            }
            animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            exit={
              reduced
                ? undefined
                : {
                    x: originTransform.x * 0.5,
                    y: originTransform.y * 0.5,
                    scale: Math.max(0.75, originTransform.scale),
                    opacity: 0,
                  }
            }
            transition={reduced ? { duration: 0 } : LIGHTBOX_OPEN_SPRING}
            onClick={(event) => event.stopPropagation()}
          >
            {slides.length > 1 ? (
              <motion.button
                type="button"
                className="lightbox-nav lightbox-prev"
                onClick={goPrev}
                aria-label="Previous image"
                initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduced ? 0 : 0.22, delay: reduced ? 0 : 0.1 }}
              >
                <ChevronLeft size={24} />
              </motion.button>
            ) : null}

            <AnimatePresence mode="wait" custom={slideDirection}>
              <motion.div
                key={activeSlide.key}
                custom={slideDirection}
                className="lightbox-media-wrap"
                initial={
                  reduced ? false : { opacity: 0, x: slideDirection * 32, scale: 0.96 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  reduced
                    ? undefined
                    : { opacity: 0, x: slideDirection * -32, scale: 0.96 }
                }
                transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
              >
                {activeSlide.kind === 'photo' ? (
                  <img
                    src={activeSlide.fullSrc}
                    alt={activeSlide.caption || 'Thanal MEC event photo'}
                  />
                ) : activeSlide.kind === 'mp4' ? (
                  <video
                    src={activeSlide.fullSrc}
                    controls
                    autoPlay
                    playsInline
                    aria-label={activeSlide.caption || 'Gallery video'}
                  />
                ) : (
                  <iframe
                    src={activeSlide.fullSrc}
                    title={activeSlide.caption || 'Gallery video'}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    className="lightbox-iframe"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {slides.length > 1 ? (
              <motion.button
                type="button"
                className="lightbox-nav lightbox-next"
                onClick={goNext}
                aria-label="Next image"
                initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reduced ? 0 : 0.22, delay: reduced ? 0 : 0.1 }}
              >
                <ChevronRight size={24} />
              </motion.button>
            ) : null}
          </motion.div>

          {slides.length > 1 ? (
            <motion.div
              ref={thumbsRef}
              className="lightbox-thumbs"
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: reduced ? 0 : 0.26, delay: reduced ? 0 : 0.1, ease: 'easeOut' }}
              onClick={(event) => event.stopPropagation()}
              role="tablist"
              aria-label="Choose gallery item"
            >
              {slides.map((slide, idx) => (
                <button
                  type="button"
                  role="tab"
                  key={slide.key}
                  aria-selected={idx === safeIndex}
                  aria-label={`View item ${idx + 1}`}
                  className={idx === safeIndex ? 'lightbox-thumb active' : 'lightbox-thumb'}
                  onClick={() => handleThumbClick(idx)}
                >
                  {slide.thumbSrc ? (
                    <img src={slide.thumbSrc} alt="" loading="lazy" />
                  ) : (
                    <span className="lightbox-thumb-video">
                      <Film size={16} aria-hidden="true" />
                    </span>
                  )}
                </button>
              ))}
            </motion.div>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

export function GallerySection({ media }: { media?: SlideshowItem[] }) {
  const slides = useMemo(() => (media ?? []).flatMap(resolveSlide), [media]);
  const trackRef = useRef<HTMLDivElement>(null);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [scrollPos, setScrollPos] = useState<'start' | 'middle' | 'end'>('start');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [originRect, setOriginRect] = useState<OriginRect | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateScrollState = () => {
      const overflows = track.scrollWidth > track.clientWidth + 2;
      setHasOverflow(overflows);

      const maxScroll = track.scrollWidth - track.clientWidth;
      if (!overflows || track.scrollLeft <= 2) {
        setScrollPos('start');
      } else if (track.scrollLeft >= maxScroll - 2) {
        setScrollPos('end');
      } else {
        setScrollPos('middle');
      }
    };

    updateScrollState();
    track.addEventListener('scroll', updateScrollState, { passive: true });
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(track);

    return () => {
      track.removeEventListener('scroll', updateScrollState);
      resizeObserver.disconnect();
    };
  }, [slides.length]);

  const scrollTrack = (direction: 'previous' | 'next') => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.querySelector<HTMLElement>('.gallery-card');
    const gap = Number.parseFloat(getComputedStyle(track).columnGap || '14');
    const step = (firstCard?.getBoundingClientRect().width ?? 260) + gap;

    track.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <RevealSection id="gallery" className="gallery-section" aria-labelledby="gallery-heading">
      <div className="content-width section-heading-row gallery-heading-row">
        <div>
          <p className="eyebrow">
            <span /> Moments in motion
          </p>
          <h2 id="gallery-heading">
            Our <em>gallery.</em>
          </h2>
        </div>

        {hasOverflow ? (
          <div className="gallery-controls" aria-label="Gallery scroll controls">
            <button
              type="button"
              onClick={() => scrollTrack('previous')}
              disabled={scrollPos === 'start'}
              aria-label="Scroll gallery left"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              disabled={scrollPos === 'end'}
              aria-label="Scroll gallery right"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        ) : null}
      </div>

      {slides.length > 0 ? (
        <div
          ref={trackRef}
          className="gallery-track"
          role="region"
          aria-label="Event photo gallery"
          onPointerLeave={() => setHoveredIndex(null)}
        >
          {slides.map((slide, index) => (
            <GalleryCard
              slide={slide}
              index={index}
              hoveredIndex={hoveredIndex}
              onHoverStart={setHoveredIndex}
              onHoverEnd={(idx) => setHoveredIndex((curr) => (curr === idx ? null : curr))}
              onOpenLightbox={(idx, rect) => {
                setHoveredIndex(null);
                setOriginRect(rect);
                setLightboxIndex(idx);
              }}
              key={slide.key}
            />
          ))}
        </div>
      ) : (
        <div className="content-width">
          <p className="page-state-card">Gallery media is currently unavailable.</p>
        </div>
      )}

      <GalleryLightbox
        slides={slides}
        activeIndex={lightboxIndex}
        originRect={originRect}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </RevealSection>
  );
}
