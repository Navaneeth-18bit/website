import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail, Phone, Youtube } from 'lucide-react';
import { SiteLogo } from '@/components/SiteLogo';
import { useSiteData } from '@/lib/useSanityData';

export function Footer() {
  const { siteSettings } = useSiteData();
  const email = siteSettings?.email?.trim();
  const phone = siteSettings?.phone?.trim();
  const instagramUrl = siteSettings?.instagramUrl?.trim();
  const youtubeUrl = siteSettings?.youtubeUrl?.trim();
  const siteTitle = siteSettings?.siteTitle?.trim() || 'Thanal MEC';

  return (
    <footer className="footer">
      <div className="footer-brand">
        <SiteLogo variant="footer" />
        <span>
          To Humans,
          <br />
          <em>A Noble Acme Life.</em>
        </span>
      </div>

      <nav className="footer-nav" aria-label="Footer navigation">
        <Link to="/core-team">Core Team</Link>
        <Link to="/events">Events</Link>
        <Link to="/finances">Finances</Link>
        <Link to="/reports">Reports</Link>
        {email ? (
          <a href={`mailto:${email}`} aria-label={`Email ${email}`}>
            <Mail size={13} aria-hidden="true" />
            <span>{email}</span>
          </a>
        ) : null}
        {phone ? (
          <a href={`tel:${phone.replace(/\s+/g, '')}`} aria-label={`Call ${phone}`}>
            <Phone size={13} aria-hidden="true" />
            <span>{phone}</span>
          </a>
        ) : null}
        {instagramUrl ? (
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram size={13} aria-hidden="true" />
            <span>Instagram</span>
          </a>
        ) : null}
        {youtubeUrl ? (
          <a href={youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <Youtube size={13} aria-hidden="true" />
            <span>YouTube</span>
          </a>
        ) : null}
      </nav>

      <div className="footer-meta">
        <p>
          © {new Date().getFullYear()} {siteTitle}. Built with care.
        </p>
        <a href="#top" onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}>
          Back to top <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
