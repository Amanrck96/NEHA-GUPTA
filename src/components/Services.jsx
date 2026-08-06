import React, { useState } from 'react';
import { Sparkles, Clock, CheckCircle2, Plus, ArrowRight, ShieldCheck } from 'lucide-react';

export const Services = ({ services, onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'bridal', name: '👰 Bridal & Sagan' },
    { id: 'makeup', name: '💄 Party Makeup' },
    { id: 'hair', name: '💇‍♀️ Hair Artistry' },
    { id: 'skin', name: '✨ Skin Radiance' },
    { id: 'nails', name: '💅 Luxury Nails' }
  ];

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-[#0B090F] relative">
      
      {/* Background Lighting Halos */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E6C687]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#E2B4B2]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6C687]/10 border border-[#E6C687]/30 text-[#E6C687] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-[#E6C687]" /> Haute Couture Beauty Menu
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100 tracking-tight">
            A-to-Z Salon & Bridal Services
          </h2>
          <p className="text-stone-300 text-sm sm:text-base font-sans font-light max-w-2xl mx-auto">
            Transparent pricing, customized luxury packages, and certified Lakme perfection for your special occasion.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto gap-3 pb-4 mb-12 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-2xl text-xs font-extrabold uppercase tracking-widest transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-gold-gradient text-stone-950 shadow-xl shadow-[#E6C687]/20 scale-105'
                  : 'bg-stone-900/90 text-stone-300 border border-stone-800 hover:border-[#E6C687]/40 hover:text-[#E6C687]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="relative rounded-3xl glass-card glass-card-hover p-7 sm:p-8 flex flex-col justify-between"
            >
              {/* Popular Badge */}
              {service.popular && (
                <span className="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-gold-gradient text-stone-950 text-[10px] font-black uppercase tracking-widest shadow-lg">
                  ★ Most Requested
                </span>
              )}

              <div className="space-y-5">
                {/* Title & Duration */}
                <div>
                  <h3 className="font-serif text-2xl font-bold text-gold-gradient">
                    {service.title}
                  </h3>
                  <div className="flex items-center gap-4 text-xs text-stone-400 mt-2 font-sans">
                    <span className="flex items-center gap-1.5 text-stone-300">
                      <Clock className="w-3.5 h-3.5 text-[#E6C687]" /> {service.duration}
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" /> Lakme Certified
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans font-light">
                  {service.description}
                </p>

                {/* Inclusions List */}
                <div className="space-y-2.5 pt-3 border-t border-stone-800/80">
                  <span className="text-[11px] font-extrabold text-[#E6C687] uppercase tracking-widest block">
                    What's Included:
                  </span>
                  <ul className="space-y-2 text-xs text-stone-300 font-sans">
                    {service.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#E6C687] shrink-0 mt-0.5" />
                        <span className="leading-tight">{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Add-ons Available tag */}
                {service.addons && service.addons.length > 0 && (
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#E2B4B2] bg-[#E2B4B2]/10 border border-[#E2B4B2]/30 px-3 py-1 rounded-lg uppercase tracking-wider">
                      <Plus className="w-3.5 h-3.5 text-[#E2B4B2]" /> {service.addons.length} Add-on Enhancements
                    </span>
                  </div>
                )}
              </div>

              {/* Price & Book Trigger */}
              <div className="pt-6 mt-8 border-t border-stone-800/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-sans font-semibold">Starting Rate</span>
                  <span className="font-serif text-3xl font-extrabold text-gold-gradient">
                    ₹{service.price.toLocaleString('en-IN')}
                  </span>
                </div>

                <button
                  onClick={() => onSelectService(service)}
                  className="px-6 py-3.5 rounded-xl font-extrabold text-xs uppercase tracking-widest text-stone-950 bg-gold-gradient shadow-lg hover:shadow-[#E6C687]/30 transition-all flex items-center gap-2 active:scale-95"
                >
                  <span>Book Look</span>
                  <ArrowRight className="w-4 h-4 text-stone-950" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
