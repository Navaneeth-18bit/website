import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Check, Send } from 'lucide-react';
import { siteInfo } from '@/data/siteContent';

type ContactSectionProps = {
  prefilledMessage: string;
  prefillVersion: number;
};

export function ContactSection({ prefilledMessage, prefillVersion }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    if (!prefilledMessage) return;
    setMessage(prefilledMessage);
    setMessageSent(false);
  }, [prefilledMessage, prefillVersion]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessageSent(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setMessageSent(false);
  };

  return (
    <section className="contact-section content-width" id="contact">
      <div className="contact-intro">
        <p className="eyebrow">
          <span /> Say hello
        </p>
        <h2>
          Let’s make
          <br />
          <em>something good.</em>
        </h2>
        <p>
          Have a question, an idea, or simply want to be part of the circle? We would love to hear
          from you.
        </p>
        <div className="contact-details">
          <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
          <span>
            {siteInfo.addressLine1}
            <br />
            {siteInfo.addressLine2}
          </span>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        {messageSent ? (
          <div className="success-state">
            <span>
              <Check size={20} />
            </span>
            <h3>Thank you for reaching out.</h3>
            <p>We’ll get back to you soon.</p>
            <button type="button" className="text-link" onClick={handleReset}>
              Send another message <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <label>
              Your name
              <input
                required
                type="text"
                placeholder="How should we call you?"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label>
              Email address
              <input
                required
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label>
              What’s on your mind?
              <textarea
                required
                placeholder="Tell us a little about it..."
                rows={3}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </label>
            <button className="submit-button" type="submit">
              Send message <Send size={16} />
            </button>
          </>
        )}
      </form>
    </section>
  );
}
