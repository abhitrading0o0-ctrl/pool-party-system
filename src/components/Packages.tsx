import React from 'react';
import { Check } from 'lucide-react';

const Packages: React.FC = () => {
  const packages = [
    {
      name: "Female Stag",
      price: 999,
      features: ["Entry for 1 Female", "Welcome Drink", "Pool Access", "Live DJ Access"],
      popular: false
    },
    {
      name: "Male Stag",
      price: 1399,
      features: ["Entry for 1 Male", "Welcome Drink", "Pool Access", "Live DJ Access"],
      popular: false
    },
    {
      name: "Couple Entry",
      price: 2100,
      features: ["Entry for 1 Couple", "2 Welcome Drinks", "Priority Pool Access", "Photo Booth Access", "Live DJ Access"],
      popular: true
    }
  ];

  return (
    <div id="packages" className="mb-12">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-serif mb-4">Entry Packages</h2>
        <div className="w-16 h-1 bg-luxury-gold mb-6"></div>
        <p className="text-luxury-white/70 text-lg">
          Select your ideal package and secure your spot at the most exclusive pool party in town.
        </p>
      </div>

      <div className="space-y-6">
        {packages.map((pkg, index) => (
          <div 
            key={index} 
            className={`glass-card p-6 relative overflow-hidden transition-all duration-300 hover:border-luxury-gold ${pkg.popular ? 'border-luxury-gold/60 shadow-[0_0_20px_rgba(212,175,55,0.15)]' : ''}`}
          >
            {pkg.popular && (
              <div className="absolute top-0 right-0 bg-luxury-gold text-luxury-black text-xs font-bold px-4 py-1 rounded-bl-lg">
                MOST POPULAR
              </div>
            )}
            
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">{pkg.name}</h3>
              <div className="text-right">
                <span className="text-luxury-gold text-3xl font-serif">₹{pkg.price}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {pkg.features.map((feature, i) => (
                <div key={i} className="flex items-center text-sm text-luxury-white/80">
                  <Check className="w-4 h-4 text-luxury-gold mr-2 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => {
                const selectEl = document.getElementById('package-select') as HTMLSelectElement;
                if(selectEl) {
                  selectEl.value = pkg.name;
                  selectEl.dispatchEvent(new Event('change', { bubbles: true }));
                }
                document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`w-full py-3 rounded font-semibold transition-colors ${pkg.popular ? 'bg-luxury-gold text-luxury-black hover:bg-luxury-goldLight' : 'border border-luxury-gold/50 text-luxury-gold hover:bg-luxury-gold/10'}`}
            >
              Select Package
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Packages;
