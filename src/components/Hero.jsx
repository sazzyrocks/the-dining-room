import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import ThreeGlassCanvas from './ThreeGlassCanvas';

function Hero({ onOpenBooking, onExploreMenu }) {
  const [viewMode, setViewMode] = useState('photo'); // 'photo' | '3d'

  return (
    <section className="hero-editorial" aria-label="Hero Introduction">
      <div className="hero-grid-container">
        {/* Left Column: Typographic Narrative */}
        <div className="hero-text-col">
          <div className="hero-kicker">
            <span>{RESTAURANT_INFO.city}</span>
            <span className="kicker-sep" aria-hidden="true">/</span>
            <span>Hearth &amp; Cellar</span>
            <span className="kicker-sep" aria-hidden="true">/</span>
            <span>Est. 2024</span>
          </div>

          <h1 className="hero-headline">
            Seasonal cooking guided by local farms and open wood fire.
          </h1>

          <p className="hero-body-text">
            An evening dining room and cocktail bar on the Embarcadero.
            Menus change weekly based on Pacific coastal fisheries, Northern California growers,
            and an honest cellar of low-intervention wines.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={onOpenBooking}
            >
              Reserve a Table
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={onExploreMenu}
            >
              View Dinner Menu
            </button>
          </div>

          {/* Practical Info Strip */}
          <div className="hero-info-strip">
            <div className="info-block">
              <span className="info-label">Hours</span>
              <span className="info-val">Wed &ndash; Sun, 5:00 PM &ndash; Late</span>
            </div>
            <div className="info-block">
              <span className="info-label">Location</span>
              <span className="info-val">442 Ember Blvd, Embarcadero</span>
            </div>
            <div className="info-block">
              <span className="info-label">Accolade</span>
              <span className="info-val">Michelin Guide California</span>
            </div>
          </div>
        </div>

        {/* Right Column: Grounded Editorial Photography / Interactive 3D */}
        <div className="hero-visual-col">
          <div className="hero-frame">
            {/* View Switcher Pill */}
            <div className="hero-view-toggle-bar">
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'photo' ? 'active' : ''}`}
                onClick={() => setViewMode('photo')}
                aria-label="Show dining room photograph"
              >
                <ImageIcon size={12} aria-hidden="true" />
                <span>Dining Room</span>
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === '3d' ? 'active' : ''}`}
                onClick={() => setViewMode('3d')}
                aria-label="Show interactive 3D glassware"
              >
                <Sparkles size={12} aria-hidden="true" />
                <span>3D Glassware</span>
              </button>
            </div>

            {viewMode === 'photo' ? (
              <img
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80"
                alt="Velvet & Vine dining room and candlelit table setting"
                className="hero-main-photo"
                loading="eager"
              />
            ) : (
              <ThreeGlassCanvas />
            )}

            <div className="hero-photo-caption">
              <span>
                {viewMode === 'photo'
                  ? 'Main Dining Room • Table 14'
                  : 'Interactive 3D Coupe • Move mouse to inspect'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Press Quote Ribbon */}
      <div className="hero-quote-ribbon">
        <div className="container-site">
          <p className="quote-text">
            &ldquo;{RESTAURANT_INFO.pressQuote.quote}&rdquo;
          </p>
          <span className="quote-source">&mdash; {RESTAURANT_INFO.pressQuote.source}</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
