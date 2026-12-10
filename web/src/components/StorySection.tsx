import { RevealSection } from '@/components/RevealSection';
import { ArrowDownRight } from 'lucide-react';
import { storyContent } from '@/data/siteContent';

export function StorySection() {
  return (
    <RevealSection
      className="story-section content-width"
      id="what-thanal-means"
      aria-labelledby="what-thanal-means-heading"
    >
      <div className="story-media">
        <div className="story-image-frame story-art">
          <img className="story-emblem" src="/thanal-story-logo.png" alt="Thanal MEC logo" />
          <div className="story-caption">{storyContent.caption}</div>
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
