import { RevealSection } from '@/components/RevealSection';
import { AnimatedCard } from '@/components/AnimatedCard';
import {useEffect, useRef, useState} from 'react'
import {ArrowRight, ChevronLeft, ChevronRight} from 'lucide-react'
import {initiatives} from '@/data/siteContent'
import type {Initiative} from '@/data/siteContent'

type InitiativesSectionProps = {
  onSelectInitiative: (title: string) => void
}

export function InitiativesSection({onSelectInitiative}: InitiativesSectionProps) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [carouselOverflow, setCarouselOverflow] = useState(false)
  const [carouselPosition, setCarouselPosition] = useState<'start' | 'middle' | 'end'>('start')

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const updateCarouselState = () => {
      const overflows = carousel.scrollWidth > carousel.clientWidth + 1
      setCarouselOverflow(overflows)

      const maxScroll = carousel.scrollWidth - carousel.clientWidth
      if (!overflows || carousel.scrollLeft <= 2) setCarouselPosition('start')
      else if (carousel.scrollLeft >= maxScroll - 2) setCarouselPosition('end')
      else setCarouselPosition('middle')
    }

    updateCarouselState()
    carousel.addEventListener('scroll', updateCarouselState, {passive: true})
    const resizeObserver = new ResizeObserver(updateCarouselState)
    resizeObserver.observe(carousel)

    return () => {
      carousel.removeEventListener('scroll', updateCarouselState)
      resizeObserver.disconnect()
    }
  }, [])

  const scrollCarousel = (direction: 'previous' | 'next') => {
    const carousel = carouselRef.current
    if (!carousel) return

    const firstCard = carousel.querySelector<HTMLElement>('.initiative-card')
    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap || '0')
    const distance = (firstCard?.getBoundingClientRect().width ?? carousel.clientWidth) + gap
    carousel.scrollBy({left: direction === 'next' ? distance : -distance, behavior: 'smooth'})
  }

  const handleInitiativeClick = (initiative: Initiative) => {
    onSelectInitiative(`I would like to learn more about ${initiative.title}.`)
  }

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

        <div className="initiative-grid" ref={carouselRef}>
          {initiatives.map((initiative) => (
            <AnimatedCard className={`initiative-card ${initiative.accent}`} key={initiative.number}>
              <div className="card-image" aria-hidden="true">
                <span>{initiative.number}</span>
              </div>
              <div className="card-body">
                <h3>{initiative.title}</h3>
                <p>{initiative.description}</p>
                <button
                  type="button"
                  className="card-cta initiative-card-action"
                  onClick={() => handleInitiativeClick(initiative)}
                >
                  Ask us about this <ArrowRight size={15} />
                </button>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
