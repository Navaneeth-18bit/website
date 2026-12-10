import { CardLink } from '@/components/CardLink';
import { RevealSection } from '@/components/RevealSection';
import { AnimatedCard } from '@/components/AnimatedCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatEventDate } from '@/lib/formatters';
import { EVENT_PREVIEW_QUERY } from '@/lib/queries';
import { getImageUrl } from '@/lib/sanity';
import { useSanityQuery } from '@/lib/useSanityData';
import type { EventReportSummary } from '@/types/sanity';

type EventPreview = Pick<EventReportSummary, '_id' | 'title' | 'slug' | 'eventDate' | 'coverImage'>;

export function EventsSection() {
  const { data: events, loading, error } = useSanityQuery<EventPreview[]>(EVENT_PREVIEW_QUERY);

  return (
    <RevealSection id="events" className="content-width events-section" aria-labelledby="events-heading">
      <div className="section-heading-row">
        <h2 id="events-heading">Recent <em>events.</em></h2>
        <Link className="text-link" to="/events">
          View more events <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
      {events?.length ? (
        <div className="events-grid">
          {events.map((event) => {
            const cover = getImageUrl(event.coverImage, { width: 900, height: 600, fit: 'crop' });
            return (
              <AnimatedCard className="event-card" key={event._id}>
                <CardLink title={event.title} className="event-card-link" to={`/events/${event.slug}`}>
                  <div className="event-card-image">
                    {cover ? <img src={cover} alt="" loading="lazy" /> : <div className="event-card-image-fallback" />}
                    {event.eventDate && (
                      <time className="event-date-badge" dateTime={event.eventDate}>
                        {formatEventDate(event.eventDate)}
                      </time>
                    )}
                  </div>
                  <div className="event-card-body"><h3>{event.title}</h3></div>
                </CardLink>
              </AnimatedCard>
            );
          })}
        </div>
      ) : (
        <p className="page-state-card" role="status">
          {loading ? 'Loading events…' : error ? 'Events could not be loaded.' : 'No events have been published yet.'}
        </p>
      )}
    </RevealSection>
  );
}
