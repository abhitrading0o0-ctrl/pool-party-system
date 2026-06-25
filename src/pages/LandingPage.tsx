import React from 'react';
import Hero from '../components/Hero';
import Highlights from '../components/Highlights';
import Packages from '../components/Packages';
import BookingForm from '../components/BookingForm';

const LandingPage: React.FC = () => {
  return (
    <div className="w-full">
      <Hero />
      <Highlights />
      <div className="bg-gradient-to-b from-luxury-black to-luxury-dark py-20 relative">
        {/* Abstract luxury decorative element */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-luxury-gold/20 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 items-start justify-between max-w-6xl mx-auto">
            <div className="w-full lg:w-1/2">
              <Packages />
            </div>
            <div className="w-full lg:w-1/2 lg:sticky lg:top-8">
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
