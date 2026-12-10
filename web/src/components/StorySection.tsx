import { RevealSection } from '@/components/RevealSection';
import GlareHover from '@/components/GlareHover';
import { useRef } from 'react';
import { useInView } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { SiteLogo } from '@/components/SiteLogo';
import { storyContent } from '@/data/siteContent';

export function StorySection() {
  const logoRef = useRef<HTMLDivElement>(null);
  const logoVisible = useInView(logoRef, { once: true, amount: 0.25 });
  return (
    <RevealSection
      className="story-section content-width"
      id="what-thanal-means"
      aria-labelledby="what-thanal-means-heading"
    >
      <div className="story-media story-art">
        <div ref={logoRef} className="story-logo-wrap" data-visible={logoVisible}>
          <SiteLogo variant="story" />
          <GlareHover className="story-logo-reflection" width="100%" height="100%"
            borderRadius="50%" glareColor="#fff6d8" glareOpacity={0.55}
            transitionDuration={950} mode="click" rimGlint={false} intro />
        </div>
      </div>

      <div className="story-copy">
        <p className="eyebrow">
          <span /> {storyContent.eyebrow}
        </p>
        <h2 id="what-thanal-means-heading">
          {storyContent.titlePrefix} <em>{storyContent.titleAccent}</em>
        </h2>
        <p className="story-lead">{storyContent.lead}</p>
        <p className="story-body">{storyContent.body}</p>

        <dl className="story-pillars">
          {storyContent.pillars.map((pillar) => (
            <div className="story-pillar" key={pillar.label}>
              <dt>{pillar.label}</dt>
              <dd>{pillar.detail}</dd>
            </div>
          ))}
        </dl>

        <a className="story-action-link" href="#initiatives">
          <span>Explore our initiatives</span>
          <span className="round-link" aria-hidden="true">
            <ArrowDownRight size={18} />
          </span>
        </a>
      </div>
    </RevealSection>
  );
}
