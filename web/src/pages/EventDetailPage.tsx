import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Users } from 'lucide-react';
import { RichTextContent } from '@/components/RichTextContent';
import { formatEventDate, formatINR } from '@/lib/formatters';
import { EVENT_REPORT_DETAIL_QUERY } from '@/lib/queries';
import { getImageUrl } from '@/lib/sanity';
import { useSanityQuery } from '@/lib/useSanityData';
import type { EventReportDetail } from '@/types/sanity';

export function EventDetailPage() {
  const previewTitle = useLocation().state?.previewTitle;
  const { slug } = useParams<{ slug: string }>();
  const { data: event, loading, error } = useSanityQuery<EventReportDetail | null>(
    EVENT_REPORT_DETAIL_QUERY,
    { slug: slug ?? '' },
    Boolean(slug),
  );

  const coverUrl = getImageUrl(event?.coverImage, { width: 1500 });

  return (
    <main className="inner-page report-view" id="top">
      <div className="content-width detail-container">
        <Link to="/events" className="back-link">
          <ArrowLeft size={16} /> Back to Event Reports
        </Link>

        {loading ? (
          <div className="page-state-card" role="status">
            {typeof previewTitle === 'string' && <h1>{previewTitle}</h1>}
            Loading event report…
          </div>
        ) : error || !event ? (
          <div className="page-state-card">
            <h3>Event report not found</h3>
            <p>This event report may have been moved or is still a draft in Sanity Studio.</p>
          </div>
        ) : (
          <article className="detail-article">
            <header className="detail-header">
              <p className="eyebrow">
                <span /> <Calendar size={12} aria-hidden="true" />{' '}
                {formatEventDate(event.eventDate)}
              </p>
              <h1>{event.title}</h1>
            </header>

            {coverUrl ? (
              <div className="detail-cover">
                <img src={coverUrl} alt={event.title} />
              </div>
            ) : null}

            <section className="detail-stats-strip" aria-label="Event financials">
              {typeof event.amountSpent === 'number' ? (
                <div className="detail-stat-box">
                  <span>Amount Spent</span>
                  <strong>{formatINR(event.amountSpent)}</strong>
                </div>
              ) : null}
              {typeof event.revenue === 'number' ? (
                <div className="detail-stat-box">
                  <span>Revenue</span>
                  <strong>{formatINR(event.revenue)}</strong>
                </div>
              ) : null}
              <div className="detail-stat-box">
                <span>Profit / Surplus</span>
                <strong className={event.profit < 0 ? 'amount-negative' : 'amount-positive'}>
                  {formatINR(event.profit)}
                </strong>
              </div>
            </section>

            {event.eventHeads && event.eventHeads.length > 0 ? (
              <section className="event-heads-section" aria-label="Event heads">
                <h2>
                  <Users size={18} aria-hidden="true" /> Event Heads
                </h2>
                <div className="event-heads-grid">
                  {event.eventHeads.map((head) => {
                    const photoUrl = getImageUrl(head.photo, {
                      width: 160,
                      height: 160,
                      fit: 'crop',
                    });
                    return (
                      <div className="event-head-chip" key={head._key}>
                        {photoUrl ? (
                          <img src={photoUrl} alt={head.name} />
                        ) : (
                          <span className="event-head-fallback" aria-hidden="true">
                            {head.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                        <div>
                          <strong>{head.name}</strong>
                          {head.role ? <small>{head.role}</small> : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ) : null}

            <div className="detail-prose">
              <RichTextContent value={event.content} />
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
