import React from 'react';
import { Award, Sparkles, Calendar, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { InstagramIcon as Instagram } from './Icons';

export const Hero = ({ onOpenBooking, business, siteVisuals }) => {
  const heroImg = siteVisuals?.heroBridalImage || "/images/bridal_makeup_hero.jpg";
  const artistImg = siteVisuals?.artistPortraitImage || "/images/artist_neha_portrait.jpg";
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-16 lg:py-24 bg-[#08070A]">
      
      {/* Editorial Ambient Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#E6C687]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#E2B4B2]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Editorial Magazine Copy */}
        <div className="lg:col-span-7 space-y-9 text-center lg:text-left">
          
          {/* Lakme Certified Master Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#E6C687]/10 border border-[#E6C687]/30 text-[#E6C687] text-xs font-semibold uppercase tracking-widest backdrop-blur-md shadow-lg shadow-[#E6C687]/5">
            <Award className="w-4 h-4 text-[#E6C687]" />
            <span>Lakme Certified Master Makeup Artist</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-1" />
          </div>

          {/* Regal Headline */}
          <div className="space-y-4">
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-stone-100 leading-[1.08]">
              Unreveal Your <br />
              <span className="text-gold-gradient italic font-serif">
                Bridal Perfection
              </span>
            </h1>
            <p className="text-base sm:text-lg text-stone-300 max-w-2xl font-sans font-light leading-relaxed tracking-wide">
              Haute Couture HD & 3D Airbrush Bridal Glamour, Royal Coiffure Hair Artistry, Radiance Skin Therapy, and Luxury 3D Acrylic Nails by <strong className="text-gold-gradient font-bold">{business.name}</strong>.
            </p>
          </div>

          {/* Specialties Pills */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            {['HD Bridal Glam', '3D Airbrush Makeup', 'Haute Coiffure Hair', 'Skin Hydra-Glow', '3D Acrylic Nails'].map((spec, idx) => (
              <span 
                key={idx} 
                className="px-4 py-2 rounded-xl bg-stone-900/90 border border-stone-800 text-xs font-semibold tracking-wider text-[#E6C687] uppercase shadow-md hover:border-[#E6C687]/40 transition-colors"
              >
                ✨ {spec}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <button
              onClick={() => onOpenBooking()}
              className="w-full sm:w-auto px-9 py-4 rounded-xl font-extrabold text-xs uppercase tracking-widest text-stone-950 bg-gold-gradient shadow-2xl shadow-[#E6C687]/25 hover:shadow-[#E6C687]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-3"
            >
              <Calendar className="w-4 h-4 text-stone-950" />
              <span>Book Appointment A-to-Z</span>
            </button>

            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest text-[#E6C687] bg-stone-900/90 border border-[#E6C687]/30 hover:bg-stone-800 hover:border-[#E6C687]/60 transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Services & Rates</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Verified Stats Bar */}
          <div className="pt-8 border-t border-stone-800/80 grid grid-cols-3 gap-6 text-center lg:text-left">
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold font-serif text-gold-gradient">460+</div>
              <div className="text-xs text-stone-400 uppercase tracking-wider font-semibold mt-1">Real Brides Transformed</div>
            </div>
            <div>
              <div className="flex items-center justify-center lg:justify-start gap-1 text-3xl sm:text-4xl font-extrabold font-serif text-gold-gradient">
                4.9 <Star className="w-5 h-5 fill-[#E6C687] text-[#E6C687]" />
              </div>
              <div className="text-xs text-stone-400 uppercase tracking-wider font-semibold mt-1">Verified Client Rating</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold font-serif text-gold-gradient">100%</div>
              <div className="text-xs text-stone-400 uppercase tracking-wider font-semibold mt-1">Sanitized & Customized</div>
            </div>
          </div>

        </div>

        {/* Right Column: High-Fashion Portrait Frame */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            
            {/* Glowing Golden Frame Border */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-[#E6C687] via-[#E2B4B2] to-[#C49A45] rounded-3xl blur opacity-35 animate-pulse" />
            
            <div className="relative rounded-3xl overflow-hidden bg-stone-950 border border-[#E6C687]/30 shadow-2xl">
              <img 
                src={heroImg} 
                alt="Bridal HD Makeup by Neha Gupta" 
                className="w-full h-[500px] sm:h-[580px] object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08070A] via-transparent to-transparent opacity-85" />

              {/* Instagram Card Overlay */}
              <div className="absolute bottom-5 left-5 right-5 p-4.5 rounded-2xl bg-[#08070A]/90 backdrop-blur-xl border border-[#E6C687]/30 flex items-center justify-between shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#E6C687] to-[#E2B4B2] p-[2px]">
                    <img 
                      src={artistImg} 
                      alt="Neha Gupta" 
                      className="w-full h-full object-cover rounded-full" 
                    />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-[#E6C687] flex items-center gap-1.5 uppercase tracking-wider">
                      @{business.instagram} <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </h4>
                    <p className="text-[11px] text-stone-400 font-medium">{business.followers} Followers • Studio & Venue</p>
                  </div>
                </div>

                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white text-xs font-bold uppercase tracking-wider shadow-md hover:opacity-90 transition-opacity flex items-center gap-1"
                >
                  <Instagram className="w-3.5 h-3.5" /> Follow
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
