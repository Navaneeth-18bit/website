import { DonateButton } from '@/components/DonateButton';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteInfo } from '@/data/siteContent';
import { SiteLogo } from '@/components/SiteLogo';
import { useSiteData } from '@/lib/useSanityData';

type HeaderProps = {
  onDonateClick: () => void;
};

export function Header({ onDonateClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const { siteSettings } = useSiteData();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const donationsEnabled = siteSettings?.donationsEnabled !== false;
  const siteTitle = siteSettings?.siteTitle?.trim() || 'Thanal MEC';
  const announcement = siteSettings?.announcementText?.trim();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    setNavHidden(false);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      setNavHidden(false);
      return;
    }

    let previousScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - previousScrollY;

      if (currentScrollY <= 80 || scrollDifference < -5) {
        setNavHidden(false);
      } else if (scrollDifference > 5) {
        setNavHidden(true);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleSectionClick = (sectionId: string) => (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    event.preventDefault();
    setMenuOpen(false);

    if (isHome) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `/#${sectionId}`);
      return;
    }

    navigate(`/#${sectionId}`);
  };

  const handleDonateClick = () => {
    setMenuOpen(false);
    onDonateClick();
  };

  return (
    <header
      className={`topbar${isHome ? '' : ' topbar-solid'}${navHidden ? ' topbar-hidden' : ''}`}
    >
      {announcement ? (
        <div className="announcement-bar" role="status">
          <div className="content-width">{announcement}</div>
        </div>
      ) : null}

      <div className="topbar-inner">
        <Link className="brand" to="/" aria-label={`${siteTitle} home`}>
          <span className="brand-mark">
            <SiteLogo variant="header" />
          </span>
          <span className="brand-text">
            <strong>{siteTitle}</strong>
            <small>{siteInfo.subname}</small>
          </span>
        </Link>

        <button
          type="button"
          className={menuOpen ? 'menu-toggle menu-toggle-open' : 'menu-toggle'}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav id="primary-navigation" className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          <a
            href="/#what-thanal-means"
            onClick={handleSectionClick('what-thanal-means')}
          >
            What Thanal Means
          </a>
          <a
            href="/#initiatives"
            onClick={handleSectionClick('initiatives')}
          >
            Initiatives
          </a>
          <a href="/#gallery" onClick={handleSectionClick('gallery')}>
            Gallery
          </a>
          <a href="/#events" onClick={handleSectionClick('events')}>
            Events
          </a>
          <a href="/#finances" onClick={handleSectionClick('finances')}>
            Finances
          </a>
          <a href="/#reports" onClick={handleSectionClick('reports')}>
            Reports
          </a>
          <Link to="/core-team" onClick={() => setMenuOpen(false)}>
            Core Members
          </Link>
          <a href="/#contact" onClick={handleSectionClick('contact')}>
            Contact
          </a>
          {donationsEnabled ? (
            <DonateButton className="nav-donate" onClick={handleDonateClick}>
              Donate
            </DonateButton>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
