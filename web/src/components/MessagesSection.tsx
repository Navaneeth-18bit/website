import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { RevealSection } from '@/components/RevealSection';
import GlareHover from '@/components/GlareHover';
import treeImage from '@/assets/messages-tree.png';
import { getImageUrl } from '@/lib/sanity';
import type { OpinionCard } from '@/types/sanity';

const branches = [[29, 35], [65, 25], [76, 49], [22, 62], [45, 18], [68, 69]];

export function MessagesSection({ opinions }: { opinions?: OpinionCard[] | null }) {
  return opinions?.length ? <ReviewTree opinions={opinions} /> : null;
}

function ReviewTree({ opinions }: { opinions: OpinionCard[] }) {
  const [page, setPage] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const tree = useRef<HTMLDivElement>(null);
  const inView = useInView(tree, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [imageReady, setImageReady] = useState(false);
  const [growthStarted, setGrowthStarted] = useState(false);
  const [grown, setGrown] = useState(false);
  const badgesReady = Boolean(reduced || grown);
  useEffect(() => {
    if (inView && imageReady) setGrowthStarted(true);
  }, [inView, imageReady]);
  const introHandled = useRef(false);
  const firstId = opinions[0]._id;
  const visibleCount = Math.min(opinions.length, branches.length);
  useEffect(() => {
    if (!inView || !badgesReady) return;
    if (introHandled.current) return;
    const timer = window.setTimeout(() => {
      if (!introHandled.current) {
        introHandled.current = true;
        setActive(firstId);
      }
    }, reduced ? 0 : 460 + (visibleCount - 1) * 65);
    return () => window.clearTimeout(timer);
  }, [badgesReady, firstId, inView, reduced, visibleCount]);
  const closeTimer = useRef<number>();
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!active) return;
    const dismissOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !tree.current?.contains(event.target.closest('.branch-review'))) {
        setActive(null);
      }
    };
    const dismissEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
    };
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('keydown', dismissEscape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('keydown', dismissEscape);
    };
  }, [active]);

  const pages = Math.ceil(opinions.length / branches.length);
  const current = Math.min(page, pages - 1);
  const start = current * branches.length;

  function changePage(next: number) {
    introHandled.current = true;
    setActive(null);
    setPage(next);
  }

  return (
    <RevealSection className="messages-section" id="messages" aria-labelledby="messages-section-heading">
      <div className="content-width">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow"><span /> Voices &amp; reflections</p>
            <h2 id="messages-section-heading">Messages that <em>stay with us.</em></h2>
          </div>
          <p>Hover over or tap a badge to read a message from our community.</p>
        </div>
      </div>
      <div className="review-tree" ref={tree} data-entered={badgesReady}>
        <motion.img src={treeImage} alt="" width={1536} height={1024} loading="lazy"
          style={{ transformOrigin: '50% 96%' }}
          initial={reduced ? false : 'seedling'}
          animate={growthStarted || reduced ? 'grown' : 'seedling'}
          variants={{ seedling: { scale: 0.25, opacity: 0 }, grown: { scale: 1, opacity: 1 } }}
          transition={{ duration: reduced ? 0 : 0.9, ease: [0.22, 0.7, 0.3, 1] }}
          onLoad={() => setImageReady(true)}
          onError={() => setGrown(true)}
          onAnimationComplete={(state) => { if (state === 'grown') setGrown(true); }}
        />
        {badgesReady && opinions.slice(start, start + branches.length).map((item, index) => {
          const [x, y] = branches[index];
          const expanded = active === item._id;
          const photo = getImageUrl(item.photo, { width: 96, height: 96, fit: 'crop' });
          return (
            <div className="branch-review" key={item._id} data-open={expanded}
              style={{ left: x + '%', top: y + '%', '--branch-x': x + 'cqw', '--badge-delay': index * 65 + 'ms' } as CSSProperties}
              onPointerEnter={(e) => {
                window.clearTimeout(closeTimer.current);
                if (e.pointerType === 'mouse') {
                  introHandled.current = true;
                  setActive(item._id);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'mouse') return;
                window.clearTimeout(closeTimer.current);
                closeTimer.current = window.setTimeout(() => {
                  setActive((id) => id === item._id ? null : id);
                }, 160);
              }}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(null); }}>
              <button type="button" className="branch-badge" aria-expanded={expanded}
                aria-controls={'review-' + item._id} aria-label={'Read message from ' + item.name}
                onClick={(e) => {
                  introHandled.current = true;
                  window.clearTimeout(closeTimer.current);
                  if (e.detail && window.matchMedia('(hover: hover)').matches) setActive(expanded ? null : item._id);
                  else setActive(expanded ? null : item._id);
                }}>
                <span className="branch-badge-avatar">
                  {photo ? <img src={photo} alt="" /> : item.name.trim().slice(0, 1)}
                </span>
                <span className="branch-badge-name">
                  <span>{item.name}</span>
                </span>
              </button>
              <div className="branch-message" id={'review-' + item._id} role="region" aria-label={'Message from ' + item.name} aria-hidden={!expanded} tabIndex={expanded ? 0 : -1}>
                {expanded && <GlareHover className="review-sheen" width="100%" height="100%"
                  glareColor="#e4cb8d" glareOpacity={0.13} blendMode="multiply" rimGlint={false}
                  mode="click" intro transitionDuration={850} />}
                <div className="branch-message-copy">
                  <blockquote>{item.content}</blockquote>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {pages > 1 && (
        <div className="review-pages">
          <button type="button" disabled={current === 0} aria-label="Previous reviews" onClick={() => changePage(current - 1)}><ChevronLeft /></button>
          <span aria-live="polite">{current + 1} / {pages}</span>
          <button type="button" disabled={current === pages - 1} aria-label="Next reviews" onClick={() => changePage(current + 1)}><ChevronRight /></button>
        </div>
      )}
    </RevealSection>
  );
}
