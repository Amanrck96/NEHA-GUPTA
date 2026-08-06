import React from 'react';
import { Testimonials } from '../components/Testimonials';
import { Heart } from 'lucide-react';

export const ReviewsPage = ({ business }) => {
  return (
    <div className="min-h-screen py-10">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3 mb-8">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider">
          <Heart className="w-3.5 h-3.5 fill-rose-400" /> Bride Testimonials
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100">
          Client Reviews & Transformations
        </h1>
        <p className="text-stone-300 text-sm max-w-xl mx-auto">
          Read verified feedback from brides and clients styled by Neha Gupta (`@{business.instagram}`).
        </p>
      </div>

      <Testimonials business={business} />
    </div>
  );
};
