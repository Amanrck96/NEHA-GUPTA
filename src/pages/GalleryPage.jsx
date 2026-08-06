import React from 'react';
import { MediaGallery } from '../components/MediaGallery';
import { InstagramIcon as Instagram } from '../components/Icons';

export const GalleryPage = ({ gallery, business }) => {
  return (
    <div className="min-h-screen py-10">
      {/* Page Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3 mb-8">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider">
          <Instagram className="w-3.5 h-3.5" /> @{business.instagram} Showcase
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-stone-100">
          Bridal Portfolio & Video Reels
        </h1>
        <p className="text-stone-300 text-sm max-w-xl mx-auto">
          Explore real client transformations, behind-the-scenes artistry, and video reels by Neha Gupta.
        </p>
      </div>

      <MediaGallery 
        gallery={gallery}
        business={business}
      />
    </div>
  );
};
