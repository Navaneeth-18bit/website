import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteInfo } from '@/data/siteContent';

type HeaderProps = {
  onDonateClick: () => void;
};

export function Header({ onDonateClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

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

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleDonateClick = () => {
    setMenuOpen(false);
    onDonateClick();
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#top" aria-label="Thanal MEC home">
          <span className="brand-mark">
            <img src="/image.png" alt="Thanal MEC logo" />
          </span>
          <span className="brand-text">
            <strong>{siteInfo.name}</strong>
            <small>{siteInfo.subname}</small>
          </span>
        </a>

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
          <a href="#what-thanal-means" onClick={handleNavClick}>
            What Thanal Means
          </a>
          <a href="#messages" onClick={handleNavClick}>
            Messages
          </a>
          <a href="#initiatives" onClick={handleNavClick}>
            Initiatives
          </a>
          <a href="#contact" onClick={handleNavClick}>
            Contact
          </a>
          <button type="button" className="nav-donate" onClick={handleDonateClick}>
            Donate
          </button>
        </nav>
      </div>
    </header>
  );
}
