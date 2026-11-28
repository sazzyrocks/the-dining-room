import React from 'react';
import { X, Calendar } from 'lucide-react';

function ItemModal({ item, onClose, onReserveForDish }) {
  if (!item) return null;

  const isDrink = Boolean(item.alcohol);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-item-title"
      >
        <button
          type="button"
          className="modal-close-icon"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X size={18} />
        </button>

        <div className="modal-image-container">
          <img src={item.image} alt={item.name} className="modal-img" />
        </div>

        <div className="modal-details-container">
          <div className="modal-category-strip">
            <span className="modal-cat-name">
              {isDrink ? 'Bar Program' : 'Dinner Service'}
            </span>
            <span className="modal-item-price">${item.price}</span>
          </div>

          <h2 id="modal-item-title" className="modal-dish-title">{item.name}</h2>

          <p className="modal-dish-desc">
            {isDrink ? item.ingredients : item.description}
          </p>

          <div className="modal-provenance-box">
            {isDrink ? (
              <>
                <div className="provenance-line">
                  <span className="prov-label">Profile:</span>
                  <span className="prov-val">{item.profile}</span>
                </div>
                <div className="provenance-line">
                  <span className="prov-label">Glassware:</span>
                  <span className="prov-val">{item.glass}</span>
                </div>
              </>
            ) : (
              <>
                {item.origin && (
                  <div className="provenance-line">
                    <span className="prov-label">Sourcing:</span>
                    <span className="prov-val">{item.origin}</span>
                  </div>
                )}
                {item.pairing && (
                  <div className="provenance-line">
                    <span className="prov-label">Sommelier Pairing:</span>
                    <span className="prov-val">{item.pairing}</span>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="modal-footer-cta">
            <button
              type="button"
              className="btn-primary-block"
              onClick={() => {
                onClose();
                onReserveForDish();
              }}
            >
              <Calendar size={15} />
              <span>Reserve a Table to Taste This</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemModal;
