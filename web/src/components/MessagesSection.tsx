import { Quote } from 'lucide-react';
import { careMessages } from '@/data/siteContent';

export function MessagesSection() {
  return (
    <section
      className="messages-section"
      id="messages"
      aria-labelledby="messages-section-heading"
    >
      <div className="content-width">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">
              <span /> Voices from schools &amp; palliative care
            </p>
            <h2 id="messages-section-heading">
              Messages that <em>stay with us.</em>
            </h2>
          </div>
          <p>
            Reflections and notes from partner schools and palliative care teams we work alongside.
          </p>
        </div>

        <div className="messages-grid">
          {careMessages.map((item) => (
            <article className="message-card" key={item.id}>
              <div className="message-card-top">
                <span
                  className={
                    item.category === 'Palliative Care'
                      ? 'message-badge message-badge-care'
                      : 'message-badge message-badge-school'
                  }
                >
                  {item.category}
                </span>
                <Quote className="message-quote-icon" size={20} strokeWidth={1.6} aria-hidden="true" />
              </div>

              <blockquote className="message-quote">“{item.quote}”</blockquote>

              <footer className="message-card-footer">
                <div>
                  <strong>{item.senderRole}</strong>
                  <span>{item.organization}</span>
                </div>
                <time>{item.year}</time>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
