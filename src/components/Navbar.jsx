import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Sparkles, Lock, Menu, X, Award } from 'lucide-react';
import { InstagramIcon as Instagram } from './Icons';

export const Navbar = ({ business, siteVisuals }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const artistPic = siteVisuals?.artistPortraitImage || "https://scontent.cdninstagram.com/v/t51.82787-19/584590300_17845122009613612_7101167480561945281_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=104&ccb=7-5&_nc_sid=f7ccc5&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy44NjIuQzIifQ%3D%3D&_nc_ohc=TTlcJZH7NF8Q7kNvwEkkB0L&_nc_oc=AdrBh0PNcPhKwBnfR_rxBgvpAzpXRDjrOQebEb_h2Hu9zhYgstL6LPGxgb3YQbp7l86cP28lvk8gnpANog-I0MBQ&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=knkEuOduAGvNrjU92jZh7Q&_nc_ss=7b689&oh=00_AQG7hZrnL5WzihFJI564mHq3rJjKSZSyirfIVkW-Pa6SFQ&oe=6A7A9F0A";

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services & Pricing' },
    { path: '/gallery', label: 'Bridal Portfolio' },
    { path: '/about', label: 'About Neha' },
    { path: '/reviews', label: 'Reviews' },
    { path: '/contact', label: 'Studio Location' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#08070A]/90 backdrop-blur-xl border-b border-[#E6C687]/20 shadow-2xl transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-22 flex items-center justify-between">
        
        {/* Brand Logo & Artist Badge */}
        <Link to="/" className="flex items-center gap-3.5 group">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#E6C687] via-[#E2B4B2] to-[#C49A45] p-[2px] shadow-lg shadow-[#E6C687]/20 group-hover:scale-105 transition-transform duration-500">
            <img 
              src={artistPic} 
              alt="Neha Gupta" 
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl sm:text-2xl font-extrabold text-gold-gradient tracking-wide">
                {business.name}
              </span>
              <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-0.5 rounded-full bg-[#E6C687]/15 text-[#E6C687] border border-[#E6C687]/30 shadow-inner">
                <Award className="w-3 h-3 text-[#E6C687]" /> Lakme Certified
              </span>
            </div>
            <p className="text-[11px] text-[#E2B4B2]/80 font-sans tracking-widest uppercase font-medium">
              Haute Couture Bridal Studio
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-widest">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `transition-all py-1.5 border-b-2 font-sans ${
                  isActive 
                    ? 'border-[#E6C687] text-[#E6C687] font-bold' 
                    : 'border-transparent text-stone-300 hover:text-[#E6C687]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3.5">
          {/* Instagram Direct Link */}
          <a 
            href={business.instagramUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-stone-900/90 border border-stone-800 text-[#E2B4B2] hover:text-[#E6C687] hover:border-[#E6C687]/40 hover:scale-105 transition-all"
            title="Follow @makeup_unrevealed01"
          >
            <Instagram className="w-4 h-4" />
          </a>

          {/* Admin Dashboard Page Link */}
          <Link
            to="/admin"
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#E6C687] bg-[#E6C687]/10 hover:bg-[#E6C687]/20 border border-[#E6C687]/30 rounded-xl transition-all"
            title="Artist CMS Portal"
          >
            <Lock className="w-3.5 h-3.5 text-[#E6C687]" />
            <span>Portal</span>
          </Link>

          {/* Main Booking Trigger -> Navigates to /book */}
          <button
            onClick={() => navigate('/book')}
            className="relative group px-6 py-3 rounded-xl font-extrabold text-xs uppercase tracking-widest text-stone-950 bg-gold-gradient shadow-lg shadow-[#E6C687]/20 hover:shadow-[#E6C687]/40 transition-all duration-300 active:scale-95 flex items-center gap-2 overflow-hidden"
          >
            <Sparkles className="w-4 h-4 text-stone-950 animate-pulse" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => navigate('/book')}
            className="px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider text-stone-950 bg-gold-gradient shadow-md"
          >
            Book
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#E6C687]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#08070A]/98 border-b border-[#E6C687]/20 px-6 py-6 space-y-4">
          {navItems.map(item => (
            <NavLink 
              key={item.path}
              to={item.path} 
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) => 
                `block font-sans text-xs uppercase tracking-widest py-2 ${
                  isActive ? 'text-[#E6C687] font-bold border-l-2 border-[#E6C687] pl-3' : 'text-stone-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-xs text-[#E6C687] font-semibold"
            >
              <Lock className="w-4 h-4" /> Neha's Admin Portal
            </Link>
            <a 
              href={business.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#E2B4B2] font-semibold"
            >
              <Instagram className="w-4 h-4" /> @{business.instagram}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
