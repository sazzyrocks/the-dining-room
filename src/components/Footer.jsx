import React, { useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';

function Footer({ onNotify }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    if (onNotify) {
      onNotify('Thank you. You are subscribed to our seasonal dispatch.');
    }
  };

  return (
    <footer id="contact" className="site-footer-editorial" aria-label="Site Footer">
      <div className="container-site">
        <div className="footer-top-grid">
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <h3 className="footer-brand-title">{RESTAURANT_INFO.name}</h3>
            <p className="footer-brand-bio">
              Contemporary hearth cooking and low-intervention cellar on the Embarcadero.
              Committed to regenerative California agriculture and honest hospitality.
            </p>
            <div className="footer-social-links">
              <a href="#instagram" className="footer-link">Instagram</a>
              <span className="footer-dot" aria-hidden="true">&bull;</span>
              <a href="#press" className="footer-link">Press Kit</a>
              <span className="footer-dot" aria-hidden="true">&bull;</span>
              <a href="#careers" className="footer-link">Careers</a>
            </div>
          </div>

          {/* Service Hours */}
          <div className="footer-col">
            <h4 className="footer-col-title">Service Hours</h4>
            <ul className="footer-info-list">
              <li>
                <strong>Dinner Service</strong>
                <span>{RESTAURANT_INFO.hours.dinner}</span>
              </li>
              <li>
                <strong>Cocktail Bar</strong>
                <span>{RESTAURANT_INFO.hours.bar}</span>
              </li>
              <li>
                <strong>Weekend Brunch</strong>
                <span>{RESTAURANT_INFO.hours.brunch}</span>
              </li>
              <li className="footer-closed-note">
                <span>Closed Mondays &amp; Tuesdays</span>
              </li>
            </ul>
          </div>

          {/* Location & Inquiries */}
          <div className="footer-col">
            <h4 className="footer-col-title">Location &amp; Contact</h4>
            <ul className="footer-info-list">
              <li>{RESTAURANT_INFO.address}</li>
              <li>Valet parking available at 442 Ember Blvd entrance</li>
              <li>
                <strong>Direct:</strong> <a href={`tel:${RESTAURANT_INFO.phone}`} className="footer-link">{RESTAURANT_INFO.phone}</a>
              </li>
              <li>
                <strong>Inquiries:</strong> <a href={`mailto:${RESTAURANT_INFO.email}`} className="footer-link">{RESTAURANT_INFO.email}</a>
              </li>
            </ul>
          </div>

          {/* Seasonal Dispatch Newsletter */}
          <div className="footer-col">
            <h4 className="footer-col-title">Seasonal Dispatch</h4>
            <p className="footer-newsletter-text">
              Subscribe for notice of seasonal menu changes, special cellar releases, and winemaker dinners.
            </p>
            {subscribed ? (
              <div className="newsletter-thankyou" role="alert">
                <span>&bull; Thank you. You are on our guestlist.</span>
              </div>
            ) : (
              <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
                <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
                <input
                  id="newsletter-email"
                  type="email"
                  className="newsletter-field"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="newsletter-btn">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p>&copy; {new Date().getFullYear()} Velvet &amp; Vine Hospitality, LLC. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <span aria-hidden="true">&bull;</span>
            <a href="#accessibility">Accessibility</a>
            <span aria-hidden="true">&bull;</span>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
