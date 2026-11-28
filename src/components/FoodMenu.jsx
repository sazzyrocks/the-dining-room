import React, { useState } from 'react';
import { Wine, ArrowUpRight } from 'lucide-react';
import { FOOD_MENU } from '../data/restaurantData';

function FoodMenu({ onSelectItem, globalSearch = '' }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Full Menu' },
    { id: 'starters', label: 'First Courses' },
    { id: 'mains', label: 'Mains & Hearth' },
    { id: 'desserts', label: 'Desserts' }
  ];

  const filteredItems = FOOD_MENU.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = !globalSearch ||
      item.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
      item.description.toLowerCase().includes(globalSearch.toLowerCase()) ||
      (item.tags && item.tags.some(t => t.toLowerCase().includes(globalSearch.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="menu-section-editorial" aria-labelledby="dinner-menu-title">
      <div className="container-site">
        {/* Section Header */}
        <div className="section-head">
          <span className="section-kicker">Dinner Service &bull; Autumn 2026</span>
          <h2 id="dinner-menu-title" className="section-title">The Dinner Menu</h2>
          <p className="section-intro">
            Dishes are conceived around seasonal harvests from Sonoma and Marin farms,
            fresh fish landed along the Northern California coast, and cuts roasted over almond and white oak charcoal.
          </p>

          {globalSearch && (
            <div className="search-filter-status" role="status">
              <span>Filtering by &ldquo;<strong>{globalSearch}</strong>&rdquo;</span>
            </div>
          )}

          {/* Clean Segmented Category Switcher */}
          <div className="menu-category-nav" role="tablist" aria-label="Menu Categories">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items List */}
        {filteredItems.length === 0 ? (
          <div className="empty-search-state" role="status">
            <p>No dishes matching &ldquo;{globalSearch}&rdquo; were found. Try another ingredient or category.</p>
          </div>
        ) : (
          <div className="menu-items-editorial-grid">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="menu-editorial-row"
                onClick={() => onSelectItem(item)}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${item.name}, $${item.price}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectItem(item);
                  }
                }}
              >
                <div className="row-image-thumb">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>

                <div className="row-content">
                  <div className="row-header">
                    <h3 className="dish-title">
                      <span>{item.name}</span>
                      <ArrowUpRight size={14} className="hover-arrow" aria-hidden="true" />
                    </h3>
                    <span className="dish-price">${item.price}</span>
                  </div>

                  <p className="dish-description">{item.description}</p>

                  <div className="dish-meta-footer">
                    {item.origin && (
                      <span className="dish-origin">&bull; {item.origin}</span>
                    )}
                    {item.tags && item.tags.length > 0 && (
                      <span className="dish-dietary">{item.tags.join(', ')}</span>
                    )}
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

export default FoodMenu;
