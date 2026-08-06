import React from 'react';
import { Star, Heart, Quote, ShieldCheck } from 'lucide-react';

export const Testimonials = ({ business }) => {
  const reviews = [
    {
      id: 1,
      name: "Shivani Malhotra",
      event: "Bridal HD Makeup",
      rating: 5,
      comment: "Neha Gupta transformed me into a dream bride! The airbrush base lasted through the entire wedding night and tears without creasing. Everyone complimented my HD glow!",
      date: "August 2026",
      verified: true
    },
    {
      id: 2,
      name: "Ananya Deshmukh",
      event: "3D Airbrush & Hair Coiffure",
      rating: 5,
      comment: "I booked Neha for my Sangeet and Reception. Her hair braid detailing with fresh jasmine was stunning! Highly recommended Lakme artist in Delhi.",
      date: "July 2026",
      verified: true
    },
    {
      id: 3,
      name: "Radhika Mehra",
      event: "Gold Hydra-Facial & Nails",
      rating: 5,
      comment: "Pre-bridal skin radiance facial and 3D rose gold nail extensions were top notch. Super professional studio vibes!",
      date: "July 2026",
      verified: true
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-[#120F18]/90 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> Bride Stories
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-100">
            Loved by 460+ Happy Brides
          </h2>
          <p className="text-stone-400 text-sm">
            Read verified feedback from brides and clients styled by Neha Gupta (`@{business.instagram}`).
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="p-7 rounded-3xl bg-stone-900/80 border border-amber-500/20 hover:border-amber-500/40 relative flex flex-col justify-between shadow-xl transition-all hover:-translate-y-1"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-amber-500/10" />

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-stone-300 italic leading-relaxed font-sans">
                  "{r.comment}"
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-stone-800 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base font-bold text-amber-100">{r.name}</h4>
                  <p className="text-[11px] text-rose-200/70">{r.event} • {r.date}</p>
                </div>
                {r.verified && (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold bg-emerald-950/40 px-2 py-1 rounded-md border border-emerald-500/20">
                    <ShieldCheck className="w-3 h-3" /> Verified Bride
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
