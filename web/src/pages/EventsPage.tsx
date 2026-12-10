import { CardLink } from '@/components/CardLink';
import { AnimatedCard } from '@/components/AnimatedCard';
import { ArrowRight, Calendar } from 'lucide-react';
import { formatEventDate, formatINR } from '@/lib/formatters';
import { EVENT_REPORTS_LIST_QUERY } from '@/lib/queries';
import { getImageUrl } from '@/lib/sanity';
import { useSanityQuery } from '@/lib/useSanityData';
import type { EventReportSummary } from '@/types/sanity';

export function EventsPage() {
  const { data: events, loading, error } = useSanityQuery<EventReportSummary[]>(
    EVENT_REPORTS_LIST_QUERY,
  );

  return (
    <main className="inner-page" id="top">
      <section className="page-hero content-width">
        <p className="eyebrow">
          <span /> Action &amp; accountability
        </p>
        <h1>
          Event <em>Reports.</em>
        </h1>
        <p className="page-intro">
          Stories, event heads, and complete financial transparency for every drive and campus
          event organized by Thanal MEC.
        </p>
      </section>

      <section className="page-body content-width">
        {loading ? (
          <div className="page-state-card">Loading event reports…</div>
        ) : error ? (
          <div className="page-state-card">
            Could not load event reports right now. Please try again shortly.
          </div>
        ) : !events || events.length === 0 ? (
          <div className="page-state-card">
            <Calendar size={28} strokeWidth={1.5} aria-hidden="true" />
            <h3>No event reports published yet</h3>
            <p>Publish Event Reports in Sanity Studio to see them listed here.</p>
          </div>
        ) : (
          <div className="events-grid">
            {events.map((event) => {
              const coverUrl = getImageUrl(event.coverImage, {
                width: 900,
                height: 600,
                fit: 'crop',
              });
              const heads = event.eventHeads?.map((h) => h.name).filter(Boolean) ?? [];

              return (
                <AnimatedCard className="event-card" key={event._id}>
                  <CardLink title={event.title} to={`/events/${event.slug}`} className="event-card-link">
                    <div className="event-card-image">
                      {coverUrl ? (
                        <img src={coverUrl} alt={event.title} loading="lazy" />
                      ) : (
                        <div className="event-card-image-fallback" />
                      )}
                      {event.eventDate ? (
                        <time className="event-date-badge">{formatEventDate(event.eventDate)}</time>
                      ) : null}
                    </div>

                    <div className="event-card-body">
                      <h3>{event.title}</h3>

                      {heads.length > 0 ? (
                        <p className="event-heads-line">
                          <span>Event Heads:</span> {heads.join(', ')}
                        </p>
                      ) : null}

                      <dl className="event-finance-mini">
                        {typeof event.amountSpent === 'number' ? (
                          <div>
                            <dt>Spent</dt>
                            <dd>{formatINR(event.amountSpent)}</dd>
                          </div>
                        ) : null}
                        {typeof event.revenue === 'number' ? (
                          <div>
                            <dt>Revenue</dt>
                            <dd>{formatINR(event.revenue)}</dd>
                          </div>
                        ) : null}
                        <div>
                          <dt>Profit</dt>
                          <dd className={event.profit < 0 ? 'amount-negative' : 'amount-positive'}>
                            {formatINR(event.profit)}
                          </dd>
                        </div>
                      </dl>

                      <span className="card-cta">
                        Read full report <ArrowRight size={15} />
                      </span>
                    </div>
                  </CardLink>
                </AnimatedCard>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
