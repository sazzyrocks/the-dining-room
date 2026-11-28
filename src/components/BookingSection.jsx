import { useState } from 'react';
import { SEATING_ZONES, RESTAURANT_INFO } from '../data/restaurantData';

function BookingSection({ onBookingSuccess }) {
  const [guests, setGuests] = useState(2);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('7:15 PM');
  const [selectedZone, setSelectedZone] = useState('dining');
  const [specialNotes, setSpecialNotes] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [reservationCode, setReservationCode] = useState('');
  const [formError, setFormError] = useState('');

  const timeSlots = [
    '5:15 PM', '5:45 PM', '6:30 PM', '7:15 PM', '8:00 PM', '8:45 PM', '9:30 PM'
  ];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !phone) {
      setFormError('Please add your name and phone number so we can confirm the table.');
      return;
    }

    setFormError('');

    const code = 'VV-' + Math.floor(1000 + Math.random() * 9000);
    setReservationCode(code);
    setIsConfirmed(true);

    if (onBookingSuccess) {
      onBookingSuccess({
        code,
        fullName,
        guests,
        date: selectedDate,
        time: selectedTime,
        zone: SEATING_ZONES.find(z => z.id === selectedZone)?.name || 'Main Dining Room'
      });
    }
  };

  const handleReset = () => {
    setIsConfirmed(false);
    setFullName('');
    setPhone('');
    setEmail('');
    setSpecialNotes('');
    setFormError('');
  };

  const formattedDate = new Date(`${selectedDate}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const activeZoneObj = SEATING_ZONES.find(z => z.id === selectedZone);

  return (
    <section id="booking" className="booking-section-editorial">
      <div className="container-site">
        {/* Header */}
        <div className="section-head">
          <span className="section-kicker">Table Reservations</span>
          <h2 className="section-title">Join Us for Dinner</h2>
          <p className="section-intro">
            Reservations are released daily at 9:00 AM PST for dates up to 14 days in advance.
            A credit card is required to hold all reservations; cancellations within 12 hours may be subject to a fee.
          </p>
        </div>

        {isConfirmed ? (
          /* Clean Confirmation Voucher */
          <div className="confirmation-card">
            <div className="confirmation-header">
              <span className="confirm-kicker">Reservation Confirmed</span>
              <h3 className="confirm-title">We look forward to hosting you, {fullName}.</h3>
              <p className="confirm-subtitle">
                A confirmation has been recorded under reference <strong className="text-brass">{reservationCode}</strong>.
                A confirmation text has been dispatched to {phone}.
              </p>
            </div>

            <div className="confirmation-details-table">
              <div className="detail-row">
                <span className="detail-label">Date &amp; Time</span>
                <span className="detail-value">{formattedDate} &bull; {selectedTime}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Party Size</span>
                <span className="detail-value">{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Seating Area</span>
                <span className="detail-value">{activeZoneObj?.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Address</span>
                <span className="detail-value">{RESTAURANT_INFO.address}</span>
              </div>
            </div>

            <div className="confirmation-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={handleReset}
              >
                Make Another Reservation
              </button>
            </div>
          </div>
        ) : (
          /* Form & Live Summary Layout */
          <div className="booking-grid">
            <form className="booking-form-clean" onSubmit={handleBookingSubmit}>
              {/* Party Size */}
              <div className="form-field-group">
                <label className="field-label">Party Size</label>
                <div className="guest-counter-bar">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`guest-pill-btn ${guests === num ? 'selected' : ''}`}
                      onClick={() => setGuests(num)}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Time */}
              <div className="form-row-duo">
                <div className="form-field-group">
                  <label htmlFor="res-date" className="field-label">Date</label>
                  <input
                    id="res-date"
                    type="date"
                    className="clean-input"
                    value={selectedDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field-group">
                  <label className="field-label">Seating Time</label>
                  <div className="time-chips-grid">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        className={`time-chip-btn ${selectedTime === time ? 'selected' : ''}`}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Seating Area Selection */}
              <div className="form-field-group">
                <label className="field-label">Seating Area</label>
                <div className="zones-list-grid">
                  {SEATING_ZONES.map((zone) => (
                    <button
                      key={zone.id}
                      type="button"
                      className={`zone-item ${selectedZone === zone.id ? 'active' : ''}`}
                      onClick={() => setSelectedZone(zone.id)}
                      aria-pressed={selectedZone === zone.id}
                    >
                      <div className="zone-item-head">
                        <h4>{zone.name}</h4>
                        <span className="zone-capacity">{zone.capacity}</span>
                      </div>
                      <p className="zone-item-desc">{zone.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Information */}
              <div className="form-row-duo">
                <div className="form-field-group">
                  <label htmlFor="guest-name" className="field-label">Full Name *</label>
                  <input
                    id="guest-name"
                    type="text"
                    className="clean-input"
                    placeholder="Jane Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field-group">
                  <label htmlFor="guest-phone" className="field-label">Phone Number *</label>
                  <input
                    id="guest-phone"
                    type="tel"
                    className="clean-input"
                    placeholder="(415) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-field-group">
                <label htmlFor="guest-email" className="field-label">Email Address (Optional)</label>
                <input
                  id="guest-email"
                  type="email"
                  className="clean-input"
                  placeholder="jane@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field-group">
                <label htmlFor="guest-notes" className="field-label">Dietary Notes or Occasion</label>
                <textarea
                  id="guest-notes"
                  className="clean-input clean-textarea"
                  rows="2"
                  placeholder="Severe allergies, anniversary, booth preference..."
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                ></textarea>
              </div>

              {formError && (
                <p className="form-error" role="alert">{formError}</p>
              )}

              <button type="submit" className="btn-primary-block">
                Complete Reservation
              </button>
            </form>

            {/* Sidebar Summary */}
            <aside className="booking-sidebar">
              <div className="sidebar-card">
                <h3 className="sidebar-title">Reservation Summary</h3>
                <div className="sidebar-item">
                  <span className="sidebar-label">Party</span>
                  <span className="sidebar-val">{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
                </div>
                <div className="sidebar-item">
                  <span className="sidebar-label">Date</span>
                  <span className="sidebar-val">{formattedDate}</span>
                </div>
                <div className="sidebar-item">
                  <span className="sidebar-label">Time</span>
                  <span className="sidebar-val">{selectedTime}</span>
                </div>
                <div className="sidebar-item">
                  <span className="sidebar-label">Seating</span>
                  <span className="sidebar-val">{activeZoneObj?.name}</span>
                </div>

                <div className="sidebar-note">
                  <h4>Dining Policies</h4>
                  <p>
                    Tables are reserved for 2 hours for parties of 1&ndash;4, and 2.5 hours for parties of 5+.
                    Corkage is $45 per 750ml bottle (limit two bottles).
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

export default BookingSection;
