import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteInfo } from '@/data/siteContent';
import { useSiteData } from '@/lib/useSanityData';

type HeaderProps = {
  onDonateClick: () => void;
};

export function Header({ onDonateClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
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
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleContactClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMenuOpen(false);

    if (isHome) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    navigate('/#contact');
  };

  const handleDonateClick = () => {
    setMenuOpen(false);
    onDonateClick();
  };

  return (
    <header className={isHome ? 'topbar' : 'topbar topbar-solid'}>
      {announcement ? (
        <div className="announcement-bar" role="status">
          <div className="content-width">{announcement}</div>
        </div>
      ) : null}

      <div className="topbar-inner">
        <Link className="brand" to="/" aria-label={`${siteTitle} home`}>
          <span className="brand-mark">
            <img src="/image.png" alt="Thanal MEC logo" />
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
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-active' : undefined)}>
            Home
          </NavLink>
          <NavLink
            to="/core-team"
            className={({ isActive }) => (isActive ? 'nav-active' : undefined)}
          >
            Core Team
          </NavLink>
          <NavLink to="/events" className={({ isActive }) => (isActive ? 'nav-active' : undefined)}>
            Events
          </NavLink>
          <NavLink
            to="/reports"
            className={({ isActive }) => (isActive ? 'nav-active' : undefined)}
          >
            Reports
          </NavLink>
          <a href="/#contact" onClick={handleContactClick}>
            Contact
          </a>
          {donationsEnabled ? (
            <button type="button" className="nav-donate" onClick={handleDonateClick}>
              Donate
            </button>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
