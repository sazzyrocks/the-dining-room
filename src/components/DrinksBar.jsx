import React, { useState } from 'react';
import { Wine, ArrowUpRight } from 'lucide-react';
import { DRINKS_MENU } from '../data/restaurantData';

function DrinksBar({ onSelectItem, globalSearch = '' }) {
  const [drinkCategory, setDrinkCategory] = useState('all');

  const filteredDrinks = DRINKS_MENU.filter((drink) => {
    const matchesCategory = drinkCategory === 'all' || drink.category === drinkCategory;
    const matchesSearch = !globalSearch ||
      drink.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
      drink.ingredients.toLowerCase().includes(globalSearch.toLowerCase()) ||
      drink.profile.toLowerCase().includes(globalSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="drinks" className="drinks-section-editorial" aria-labelledby="cocktail-cellar-title">
      <div className="container-site">
        {/* Section Header */}
        <div className="section-head">
          <span className="section-kicker">The Bar Program &bull; Cellar Selections</span>
          <h2 id="cocktail-cellar-title" className="section-title">Cocktails &amp; Zero-Proof</h2>
          <p className="section-intro">
            Spirit-forward compositions built around vintage amaro, estate whiskeys, and seasonal citrus cordials,
            alongside non-alcoholic botanical aperitifs crafted with equal seriousness.
          </p>

          <div className="menu-category-nav" role="tablist" aria-label="Beverage Categories">
            <button
              type="button"
              role="tab"
              aria-selected={drinkCategory === 'all'}
              className={`category-tab ${drinkCategory === 'all' ? 'active' : ''}`}
              onClick={() => setDrinkCategory('all')}
            >
              All Selections
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={drinkCategory === 'cocktails'}
              className={`category-tab ${drinkCategory === 'cocktails' ? 'active' : ''}`}
              onClick={() => setDrinkCategory('cocktails')}
            >
              House Cocktails
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={drinkCategory === 'zero-proof'}
              className={`category-tab ${drinkCategory === 'zero-proof' ? 'active' : ''}`}
              onClick={() => setDrinkCategory('zero-proof')}
            >
              Zero-Proof Aperitifs
            </button>
          </div>
        </div>

        {/* Drinks List */}
        {filteredDrinks.length === 0 ? (
          <div className="empty-search-state" role="status">
            <p>No cocktail selections matching &ldquo;{globalSearch}&rdquo; were found.</p>
          </div>
        ) : (
          <div className="drinks-editorial-grid">
            {filteredDrinks.map((drink) => (
              <article
                key={drink.id}
                className="drink-editorial-item"
                onClick={() => onSelectItem(drink)}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${drink.name}, $${drink.price}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectItem(drink);
                  }
                }}
              >
                <div className="drink-thumb-wrap">
                  <img src={drink.image} alt={drink.name} loading="lazy" />
                </div>

                <div className="drink-details">
                  <div className="drink-line-top">
                    <h3 className="drink-title">
                      <span>{drink.name}</span>
                      <ArrowUpRight size={14} className="hover-arrow" aria-hidden="true" />
                    </h3>
                    <span className="drink-price">${drink.price}</span>
                  </div>

                  <p className="drink-ingredients">{drink.ingredients}</p>

                  <div className="drink-meta-row">
                    <span className="drink-profile-tag">{drink.profile}</span>
                    <span className="drink-glass-tag">&bull; {drink.glass}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default DrinksBar;
