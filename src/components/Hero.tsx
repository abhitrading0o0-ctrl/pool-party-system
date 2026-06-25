import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('/images/resortpool.JPG')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-luxury-black"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="mb-6 flex justify-center">
          <img src="/images/logoresort.png" alt="The Grand Heritage Resort" className="h-24 md:h-32 object-contain filter drop-shadow-lg" />
        </div>
        
        <h3 className="text-luxury-gold uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-4">
          The Grand Heritage Resort, Agra
        </h3>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 drop-shadow-2xl">
          POOL PARTY
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
          Experience the ultimate luxury. Live DJ, Exquisite Food, Premium Pool Access, and Unlimited Fun.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <button 
            onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary w-full sm:w-auto text-lg"
          >
            Book Now
          </button>
          <button 
            onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto text-lg text-luxury-white border border-luxury-gold/50 py-3 px-8 rounded font-semibold hover:bg-luxury-gold/10 transition-colors backdrop-blur-sm"
          >
            View Packages
          </button>
        </div>
        
        <p className="mt-8 text-sm text-luxury-white/60 tracking-wider">
          Event Managed By Mayur Events
        </p>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center">
        <span className="text-luxury-gold text-xs uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-luxury-gold to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;
