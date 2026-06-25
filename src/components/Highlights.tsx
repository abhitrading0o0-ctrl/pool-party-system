import React from 'react';
import { Music, Utensils, Waves, Camera, Sparkles, GlassWater } from 'lucide-react';

const Highlights: React.FC = () => {
  const features = [
    { icon: <Music className="w-8 h-8 text-luxury-gold" />, title: "Live DJ", desc: "Experience the best beats and sound." },
    { icon: <Utensils className="w-8 h-8 text-luxury-gold" />, title: "Food Included", desc: "Premium culinary delights." },
    { icon: <Waves className="w-8 h-8 text-luxury-gold" />, title: "Pool Access", desc: "Dive into the grand luxury pool." },
    { icon: <Camera className="w-8 h-8 text-luxury-gold" />, title: "Photo Booth", desc: "Capture unforgettable memories." },
    { icon: <Sparkles className="w-8 h-8 text-luxury-gold" />, title: "Unlimited Fun", desc: "Non-stop entertainment and games." },
    { icon: <GlassWater className="w-8 h-8 text-luxury-gold" />, title: "Premium Drinks", desc: "Refreshing beverages by the pool." },
  ];

  return (
    <div className="bg-luxury-black py-24 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif mb-4">Event Highlights</h2>
          <div className="w-24 h-1 bg-luxury-gold mx-auto mb-6"></div>
          <p className="text-luxury-white/70 max-w-2xl mx-auto text-lg">
            Immerse yourself in a world of luxury and entertainment at The Grand Heritage Resort.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-card p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="bg-luxury-gold/10 p-4 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-luxury-white">{feature.title}</h3>
              <p className="text-luxury-white/60">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Highlights;
