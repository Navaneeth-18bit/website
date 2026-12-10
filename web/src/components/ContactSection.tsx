import { RevealSection } from '@/components/RevealSection';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Check, Instagram, Mail, Phone, Send, Youtube } from 'lucide-react';
import { siteInfo } from '@/data/siteContent';
import { useSiteData } from '@/lib/useSanityData';

type ContactSectionProps = {
  prefilledMessage?: string;
  prefillVersion?: number;
};

export function ContactSection({ prefilledMessage = '', prefillVersion = 0 }: ContactSectionProps) {
  const { siteSettings, loading, error } = useSiteData();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  const contactEmail = siteSettings?.email?.trim();
  const contactPhone = siteSettings?.phone?.trim();
  const instagramUrl = siteSettings?.instagramUrl?.trim();
  const youtubeUrl = siteSettings?.youtubeUrl?.trim();

  useEffect(() => {
    if (!prefilledMessage) return;
    setMessage(prefilledMessage);
    setMessageSent(false);
  }, [prefilledMessage, prefillVersion]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contactEmail) return;

    const subject = encodeURIComponent(`Website message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setMessageSent(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setMessageSent(false);
  };

  return (
    <RevealSection className="contact-section content-width" id="contact">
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
          {contactEmail ? (
            <a className="contact-detail-item" href={`mailto:${contactEmail}`}>
              <Mail size={15} aria-hidden="true" />
              <span>{contactEmail}</span>
            </a>
          ) : null}

          {contactPhone ? (
            <a className="contact-detail-item" href={`tel:${contactPhone.replace(/\s+/g, '')}`}>
              <Phone size={15} aria-hidden="true" />
              <span>{contactPhone}</span>
            </a>
          ) : null}

          <span className="contact-address">
            {siteInfo.addressLine1}
            <br />
            {siteInfo.addressLine2}
          </span>

          {instagramUrl || youtubeUrl ? (
            <div className="contact-socials" aria-label="Social links">
              {instagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <Instagram size={14} aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              ) : null}
              {youtubeUrl ? (
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <Youtube size={14} aria-hidden="true" />
                  <span>YouTube</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        {!contactEmail && !loading ? (
          <p className="contact-form-note" role="status">
            {error
              ? 'Contact details could not be loaded. Reconnect and refresh this page to send a message.'
              : 'Contact details have not been added to Site & Contact Settings yet.'}
          </p>
        ) : null}
        {messageSent ? (
          <div className="success-state">
            <span>
              <Check size={20} />
            </span>
            <h3>Thank you for reaching out.</h3>
            <p>
              Your email app should open with this message addressed to Thanal. Review it and press
              send to complete your message.
            </p>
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
            <button className="submit-button" type="submit" disabled={!contactEmail || loading}>
              Send message <Send size={16} />
            </button>
          </>
        )}
      </form>
    </RevealSection>
  );
}
