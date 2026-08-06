import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, CheckCircle2, Star, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { InstagramIcon as Instagram } from '../components/Icons';

export const AboutPage = ({ business, siteVisuals }) => {
  const navigate = useNavigate();
  const artistPic = siteVisuals?.artistPortraitImage || "https://scontent.cdninstagram.com/v/t51.82787-19/584590300_17845122009613612_7101167480561945281_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=104&ccb=7-5&_nc_sid=f7ccc5&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy44NjIuQzIifQ%3D%3D&_nc_ohc=TTlcJZH7NF8Q7kNvwEkkB0L&_nc_oc=AdrBh0PNcPhKwBnfR_rxBgvpAzpXRDjrOQebEb_h2Hu9zhYgstL6LPGxgb3YQbp7l86cP28lvk8gnpANog-I0MBQ&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=knkEuOduAGvNrjU92jZh7Q&_nc_ss=7b689&oh=00_AQG7hZrnL5WzihFJI564mHq3rJjKSZSyirfIVkW-Pa6SFQ&oe=6A7A9F0A";

  return (
    <div className="min-h-screen py-16 bg-[#0F0D13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Hero */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <Award className="w-4 h-4 text-amber-400" /> Lakme Certified Master Makeup Artist
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100 leading-tight">
              Crafting Timeless <br />
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-rose-300 bg-clip-text text-transparent italic">
                Bridal Perfection
              </span>
            </h1>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-sans">
              Welcome to the official studio of <strong className="text-amber-200">{business.name}</strong>. Certified by the prestigious <strong className="text-amber-300">Lakme Academy</strong>, Neha Gupta brings over 8+ years of high-fashion and bridal artistry experience.
            </p>

            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed font-sans">
              Specializing in 3D Airbrush Makeup, HD Photo-Finish Base, Haute Coiffure Hair Styling, Radiance Hydra-Facial Treatments, and Handcrafted Acrylic Nail Extensions.
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-800">
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 text-center">
                <span className="font-serif text-2xl font-bold text-amber-300">460+</span>
                <span className="text-[11px] text-stone-400 block mt-0.5">Real Brides</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 text-center">
                <span className="font-serif text-2xl font-bold text-amber-300 flex items-center justify-center gap-1">
                  4.9 <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </span>
                <span className="text-[11px] text-stone-400 block mt-0.5">Rating</span>
              </div>
              <div className="p-3 rounded-xl bg-stone-900 border border-stone-800 text-center">
                <span className="font-serif text-2xl font-bold text-amber-300">100%</span>
                <span className="text-[11px] text-stone-400 block mt-0.5">Sanitized & Safe</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => navigate('/book')}
                className="px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-stone-950 bg-gradient-to-r from-amber-300 to-rose-300 hover:from-amber-200 hover:to-rose-200 shadow-lg"
              >
                Book Your Bridal Consultation
              </button>

              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-xl text-xs font-semibold text-rose-300 bg-stone-900 border border-stone-800 hover:border-amber-500/40 flex items-center gap-2"
              >
                <Instagram className="w-4 h-4" /> @{business.instagram}
              </a>
            </div>

          </div>

          {/* Portrait Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl bg-stone-900">
              <img
                src={artistPic}
                alt="Neha Gupta Portrait"
                className="w-full h-[500px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-stone-950/85 backdrop-blur-md border border-amber-500/30 text-xs space-y-1">
                <h4 className="font-bold text-amber-200 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Premium International Products Only
                </h4>
                <p className="text-stone-300 text-[11px]">
                  MAC, Huda Beauty, NARS, Charlotte Tilbury, Bobbi Brown, Dior & Lakme Absolute.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Philosophy & Hygiene Standards */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-7 rounded-3xl bg-stone-900/80 border border-amber-500/20 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-amber-100">Tailored HD Aesthetics</h3>
            <p className="text-xs text-stone-300 leading-relaxed font-sans">
              No mask-like heavy layers! Neha Gupta analyzes your skin tone, outfit colors, and lighting to craft a glowing HD finish that enhances your natural beauty.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-stone-900/80 border border-amber-500/20 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-amber-100">100% Medical Hygiene</h3>
            <p className="text-xs text-stone-300 leading-relaxed font-sans">
              All brushes, beauty sponges, and hair tools are UV-sanitized before every client session. Fresh disposable applicators are used for every bride.
            </p>
          </div>

          <div className="p-7 rounded-3xl bg-stone-900/80 border border-amber-500/20 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-amber-100">Studio & Destination Venue</h3>
            <p className="text-xs text-stone-300 leading-relaxed font-sans">
              Visit our luxury studio in Model Town Arcade or request Neha and her senior team at your wedding venue or hotel resort anywhere in India.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
