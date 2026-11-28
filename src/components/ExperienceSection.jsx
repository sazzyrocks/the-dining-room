import React from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';

function ExperienceSection({ onBookTable }) {
  const pillars = [
    {
      label: "The Hearth",
      title: "Wood, Smoke & Time",
      desc: "Our kitchen is anchored by an open hearth fired daily with seasoned white oak and almond wood. We believe fire is an ingredient, imparting gentle caramelization and depth to meats, vegetables, and broths."
    },
    {
      label: "Sourcing",
      title: "Northern California Growers",
      desc: "We work directly with sustainable family growers across Sonoma, Marin, and the Central Valley. Produce is delivered each morning, and our menus adapt continuously to what is harvested that week."
    },
    {
      label: "The Cellar",
      title: "Honest, Living Wines",
      desc: "Curated by Beverage Director Marcus Cole, our cellar champions low-intervention vignerons, small-estate producers, and balanced natural acidity that elevates hearth cooking without overwhelming it."
    }
  ];

  return (
    <section id="philosophy" className="philosophy-section">
      <div className="container-site">
        <div className="philosophy-grid">
          {/* Left Text Block */}
          <div className="philosophy-intro">
            <span className="section-kicker">Our Approach</span>
            <h2 className="philosophy-headline">
              Rooted in the quiet craft of hospitality.
            </h2>
            <p className="philosophy-lead">
              Dining at Velvet &amp; Vine is designed to feel unhurried, genuine, and centered around good food and company.
              No pretense, no performance &mdash; simply honest cooking and thoughtful wine.
            </p>
          </div>

          {/* Right Visual Image */}
          <div className="philosophy-visual">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
              alt="Culinary preparation in kitchen"
              className="philosophy-image"
              loading="lazy"
            />
          </div>
        </div>

        {/* 3 Pillars Row */}
        <div className="pillars-row">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="pillar-column">
              <span className="pillar-num">0{idx + 1} &mdash; {pillar.label}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Private Dining Inquiries Box */}
        <div className="private-events-strip">
          <div className="private-info">
            <h3 className="private-title">Private Dinners &amp; Cellar Gatherings</h3>
            <p className="private-desc">
              The Garden Terrace and Cellar Room are available for private parties of 12 to 50 guests.
              Custom multi-course menus and dedicated sommelier pairings provided.
            </p>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={onBookTable}
          >
            Inquire About Private Events
          </button>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
