import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { REVIEWS } from '../data/restaurantData';

function ReviewsSection() {
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [publication, setPublication] = useState('Dinner Guest');
  const [reviewContent, setReviewContent] = useState('');

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!authorName || !reviewContent) return;

    const newReview = {
      id: Date.now(),
      author: authorName,
      publication: publication || 'Guest Note',
      date: 'Recent Visit',
      quote: reviewContent,
      verified: true
    };

    setReviewsList([newReview, ...reviewsList]);
    setShowReviewForm(false);
    setAuthorName('');
    setPublication('Dinner Guest');
    setReviewContent('');
  };

  return (
    <section id="reviews" className="reviews-section-editorial" aria-labelledby="reviews-title">
      <div className="container-site">
        <div className="section-head">
          <span className="section-kicker">Press &amp; Guestbook</span>
          <h2 id="reviews-title" className="section-title">Critical Praise &amp; Notes</h2>
          <p className="section-intro">
            Thoughts from dining critics, culinary publications, and long-standing patrons.
          </p>

          <div className="review-action-toggle">
            <button
              type="button"
              className="btn-outline-sm"
              onClick={() => setShowReviewForm(!showReviewForm)}
              aria-expanded={showReviewForm}
              aria-controls="guestbook-form"
            >
              <MessageSquare size={14} aria-hidden="true" />
              <span>{showReviewForm ? 'Close Form' : 'Leave a Guest Note'}</span>
            </button>
          </div>
        </div>

        {/* Clean Guest Note Submission Form */}
        {showReviewForm && (
          <form id="guestbook-form" className="guestbook-form" onSubmit={handleReviewSubmit}>
            <h3 className="guestbook-title">Submit a Guestbook Note</h3>
            <div className="form-row-duo">
              <div className="form-field-group">
                <label htmlFor="review-author" className="field-label">Your Name *</label>
                <input
                  id="review-author"
                  type="text"
                  className="clean-input"
                  placeholder="Eleanor Vance"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  required
                />
              </div>

              <div className="form-field-group">
                <label htmlFor="review-publication" className="field-label">Occasion or City</label>
                <input
                  id="review-publication"
                  type="text"
                  className="clean-input"
                  placeholder="e.g. San Francisco local, Birthday Dinner"
                  value={publication}
                  onChange={(e) => setPublication(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field-group">
              <label htmlFor="review-content" className="field-label">Your Experience *</label>
              <textarea
                id="review-content"
                className="clean-input clean-textarea"
                rows="3"
                placeholder="Share thoughts on your meal, service, or cellar pairings..."
                value={reviewContent}
                onChange={(e) => setReviewContent(e.target.value)}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-primary">
              Publish Note
            </button>
          </form>
        )}

        {/* Editorial Quotes Grid */}
        <div className="press-quotes-grid">
          {reviewsList.map((rev) => (
            <blockquote key={rev.id} className="press-quote-card">
              <p className="press-quote-body">&ldquo;{rev.quote}&rdquo;</p>
              <footer className="press-quote-footer">
                <cite className="press-author">{rev.author}</cite>
                <span className="press-publication">{rev.publication} &bull; {rev.date}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReviewsSection;
