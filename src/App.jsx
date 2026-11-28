import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FoodMenu from './components/FoodMenu';
import DrinksBar from './components/DrinksBar';
import ExperienceSection from './components/ExperienceSection';
import BookingSection from './components/BookingSection';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import ItemModal from './components/ItemModal';
import Toast from './components/Toast';
import './App.css';

function App() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingConfirmed = (data) => {
    setToastMessage(`Table reserved for ${data.fullName} (${data.guests} Guests on ${data.date} at ${data.time})! Code: ${data.code}`);
  };

  return (
    <div className="app-container">
      {/* Sticky Navigation Header with Search Box */}
      <Navbar
        onOpenBooking={scrollToBooking}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Sections */}
      <main>
        {/* Split Rustic Food-Flatlay Hero with Floating 3D Plaque */}
        <Hero
          onOpenBooking={scrollToBooking}
          onExploreMenu={scrollToMenu}
        />

        {/* Food Culinary Showcase */}
        <FoodMenu
          onSelectItem={(item) => setSelectedItem(item)}
          globalSearch={searchQuery}
        />

        {/* Cocktail & Mixology Bar Showcase */}
        <DrinksBar
          onSelectItem={(drink) => setSelectedItem(drink)}
          globalSearch={searchQuery}
        />

        {/* The Velvet Sensory Experience */}
        <ExperienceSection onBookTable={scrollToBooking} />

        {/* Table Booking System */}
        <BookingSection onBookingSuccess={handleBookingConfirmed} />

        {/* Reviews & Social Proof */}
        <ReviewsSection />
      </main>

      {/* Site Footer */}
      <Footer onNotify={(msg) => setToastMessage(msg)} />

      {/* Interactive Detail Modal */}
      {selectedItem && (
        <ItemModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onReserveForDish={scrollToBooking}
        />
      )}

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage('')}
      />
    </div>
  );
}

export default App;
