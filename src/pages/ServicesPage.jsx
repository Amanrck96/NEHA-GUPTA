import React from 'react';
import { Services } from '../components/Services';
import { useNavigate } from 'react-router-dom';
import { Award, Sparkles } from 'lucide-react';

export const ServicesPage = ({ services }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-10">
      {/* Page Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 mb-8">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Certified Beauty Menu
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100">
          Services & Transparent Pricing
        </h1>
        <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto">
          Choose from Lakme Certified HD & 3D Airbrush Bridal Looks, Hair Coiffure, Skin Hydra-Facials, and Custom 3D Acrylic Nails.
        </p>
      </div>

      <Services 
        services={services}
        onSelectService={(srv) => navigate('/book', { state: { initialService: srv } })}
      />
    </div>
  );
};
