import { useState, useEffect } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

function Navbar({ onOpenBooking, searchQuery, onSearchChange }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Dinner Menu', href: '#menu' },
    { label: 'Cocktails & Wine', href: '#drinks' },
    { label: 'Reservations', href: '#booking' },
    { label: 'Praise', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        {/* Brand Wordmark */}
        <a href="#" className="nav-brand" onClick={(e) => handleLinkClick(e, '#')}>
          <span className="brand-title">{RESTAURANT_INFO.name}</span>
          <span className="brand-location">{RESTAURANT_INFO.neighborhood} &bull; {RESTAURANT_INFO.city}</span>
        </a>

        {/* Center Desktop Navigation */}
        <nav className="nav-menu" aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="nav-anchor"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Actions: Search + Direct Reservation */}
        <div className="nav-actions">
          <form className="nav-search-bar" onSubmit={handleSearchSubmit}>
            <Search size={14} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              placeholder="Search dishes or wines..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search menu"
            />
          </form>

          <button
            type="button"
            className="btn-reserve-nav"
            onClick={onOpenBooking}
          >
            <span>Book a Table</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="mobile-nav-panel" id="mobile-navigation">
          <form className="mobile-search-bar" onSubmit={handleSearchSubmit}>
            <Search size={15} />
            <input
              type="search"
              placeholder="Search dinner, drinks, wines..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </form>

          <ul className="mobile-list">
            {navLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="mobile-anchor"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-reserve-wrap">
            <button
              type="button"
              className="btn-primary-block"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
            >
              Reserve a Table
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
