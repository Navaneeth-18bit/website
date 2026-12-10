import { RevealSection } from '@/components/RevealSection';
import { AnimatedCard } from '@/components/AnimatedCard';
import { Quote } from 'lucide-react';
import { getImageUrl } from '@/lib/sanity';
import type { OpinionCard } from '@/types/sanity';

type MessagesSectionProps = {
  opinions?: OpinionCard[] | null;
};

export function MessagesSection({ opinions }: MessagesSectionProps) {
  if (!opinions || opinions.length === 0) return null;

  return (
    <RevealSection
      className="messages-section"
      id="messages"
      aria-labelledby="messages-section-heading"
    >
      <div className="content-width">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">
              <span /> Voices &amp; reflections
            </p>
            <h2 id="messages-section-heading">
              Messages that <em>stay with us.</em>
            </h2>
          </div>
          <p>
            Reflections and notes from people, partners, and communities we work alongside.
          </p>
        </div>

        <div className="messages-grid">
          {opinions.map((item) => {
                const photoUrl = getImageUrl(item.photo, { width: 200, height: 200, fit: 'crop' });
                return (
                  <AnimatedCard className="message-card" key={item._id}>
                    <div className="message-card-top opinion-card-top">
                      <div className="opinion-author">
                        {photoUrl ? (
                          <img
                            className="opinion-avatar"
                            src={photoUrl}
                            alt={item.name}
                            loading="lazy"
                          />
                        ) : (
                          <span className="opinion-avatar opinion-avatar-fallback" aria-hidden="true">
                            {item.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                        <div>
                          <strong>{item.name}</strong>
                          {item.designation ? <span>{item.designation}</span> : null}
                        </div>
                      </div>
                      <Quote
                        className="message-quote-icon"
                        size={20}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <blockquote className="message-quote">“{item.content}”</blockquote>
                  </AnimatedCard>
                );
              })}
        </div>
      </div>
    </RevealSection>
  );
}
