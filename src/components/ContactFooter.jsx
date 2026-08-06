import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Award, Sparkles, MessageCircle } from 'lucide-react';
import { InstagramIcon as Instagram } from './Icons';

export const ContactFooter = ({ business, siteVisuals }) => {
  const navigate = useNavigate();
  const artistPic = siteVisuals?.artistPortraitImage || "https://scontent.cdninstagram.com/v/t51.82787-19/584590300_17845122009613612_7101167480561945281_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=104&ccb=7-5&_nc_sid=f7ccc5&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy44NjIuQzIifQ%3D%3D&_nc_ohc=TTlcJZH7NF8Q7kNvwEkkB0L&_nc_oc=AdrBh0PNcPhKwBnfR_rxBgvpAzpXRDjrOQebEb_h2Hu9zhYgstL6LPGxgb3YQbp7l86cP28lvk8gnpANog-I0MBQ&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=knkEuOduAGvNrjU92jZh7Q&_nc_ss=7b689&oh=00_AQG7hZrnL5WzihFJI564mHq3rJjKSZSyirfIVkW-Pa6SFQ&oe=6A7A9F0A";

  return (
    <footer className="bg-[#0A080E] border-t border-amber-500/20 pt-16 pb-12 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-12 gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 to-rose-400 p-[2px]">
                <img src={artistPic} alt="Neha Gupta" className="w-full h-full object-cover rounded-full" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-amber-100">{business.name}</h3>
                <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/30">
                  <Award className="w-3 h-3 text-amber-400" /> {business.title}
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed font-sans max-w-md">
              {business.bio}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-rose-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
              >
                <Instagram className="w-4 h-4" /> @{business.instagram}
              </a>

              <a
                href={`https://wa.me/${business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold text-xs flex items-center gap-1.5 hover:bg-emerald-500/30"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" /> WhatsApp Studio
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif text-lg font-bold text-amber-200 uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-stone-400 font-sans">
              <li><Link to="/services" className="hover:text-amber-300 transition-colors">Services & Rates</Link></li>
              <li><Link to="/gallery" className="hover:text-amber-300 transition-colors">Bridal & Reels Gallery</Link></li>
              <li><Link to="/about" className="hover:text-amber-300 transition-colors">About Neha</Link></li>
              <li><Link to="/reviews" className="hover:text-amber-300 transition-colors">Client Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-amber-300 transition-colors">Studio Location</Link></li>
              <li>
                <button onClick={() => navigate('/book')} className="text-amber-300 font-bold hover:underline">
                  Book Appointment A-to-Z →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Studio Details & Hours */}
          <div className="md:col-span-4 space-y-3 text-xs">
            <h4 className="font-serif text-lg font-bold text-amber-200 uppercase tracking-wider">
              Studio Location & Contact
            </h4>
            <ul className="space-y-2.5 text-stone-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{business.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{business.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{business.email}</span>
              </li>
              <li className="flex items-center gap-2.5 text-amber-300 font-semibold">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{business.openingHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Neha Gupta Salon (`@{business.instagram}`). All Rights Reserved.</p>
          <p className="flex items-center gap-1 text-amber-300/80">
            <Sparkles className="w-3.5 h-3.5" /> Crafted with Lakme Certified Elegance
          </p>
        </div>

      </div>
    </footer>
  );
};
